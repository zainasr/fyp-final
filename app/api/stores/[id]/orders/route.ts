import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/database';
import { 
  validateCreateOrderRequest, 
  validateStoreId, 
  validatePaginationParams,
  OrderValidationError 
} from '@/lib/validation/orders';
import { 
  OrdersListResponse, 
  CreateOrderResponse, 
  ApiError,
  OrderWithDetails 
} from '@/types/orders';

// GET /api/stores/[id]/orders - Get all orders for a store
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const resolvedParams = await params;
    const { id } = resolvedParams;
    
    let storeId: number;
    try {
      storeId = validateStoreId(id);
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid store ID', details: error instanceof Error ? error.message : 'Unknown error' } as ApiError,
        { status: 400 }
      );
    }

    // Verify store ownership
    const storeResult = await query(
      'SELECT id FROM stores WHERE id = ? AND user_id = ?',
      [storeId, user.id]
    ) as any[];

    if (storeResult.length === 0) {
      return NextResponse.json(
        { error: 'Store not found or access denied' },
        { status: 404 }
      );
    }

    // Get and validate query parameters
    const { searchParams } = new URL(request.url);
    const { page, limit, offset } = validatePaginationParams(searchParams);
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';

    // Build query with search and filter functionality
    let whereClause = 'WHERE o.store_id = ?';
    let queryParams: (string | number)[] = [storeId];

    if (search) {
      whereClause += ' AND (o.order_number LIKE ? OR c.first_name LIKE ? OR c.last_name LIKE ? OR c.email LIKE ?)';
      const searchPattern = `%${String(search)}%`;
      queryParams.push(searchPattern, searchPattern, searchPattern, searchPattern);
    }

    if (status) {
      whereClause += ' AND o.order_status = ?';
      queryParams.push(status);
    }

    // Get total count for pagination
    const countSql = `
      SELECT COUNT(*) as total 
      FROM orders o 
      LEFT JOIN customers c ON o.customer_id = c.id 
      ${whereClause}
    `;
    const countResult = await query(countSql, queryParams) as any[];
    const total = countResult[0]?.total || 0;

    // Get orders with customer information and order items
    const selectSql = `
      SELECT 
        o.id,
        o.order_number,
        o.order_status,
        o.payment_status,
        o.subtotal,
        o.tax_amount,
        o.shipping_amount,
        o.discount_amount,
        o.total_amount,
        o.currency,
        o.notes,
        o.created_at,
        o.updated_at,
        c.id as customer_id,
        c.first_name,
        c.last_name,
        c.email,
        c.phone_number,
        COUNT(oi.id) as item_count
      FROM orders o
      LEFT JOIN customers c ON o.customer_id = c.id
      LEFT JOIN order_items oi ON o.id = oi.order_id
      ${whereClause}
      GROUP BY o.id
      ORDER BY o.created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;

    const orders = await query(selectSql, queryParams) as any[];

    // Ensure numeric fields are properly typed and format response
    const formattedOrders: OrderWithDetails[] = orders.map(order => ({
      id: Number(order.id),
      order_number: order.order_number,
      store_id: storeId,
      customer_id: Number(order.customer_id),
      order_status: order.order_status,
      payment_status: order.payment_status,
      subtotal: Number(order.subtotal) || 0,
      tax_amount: Number(order.tax_amount) || 0,
      shipping_amount: Number(order.shipping_amount) || 0,
      discount_amount: Number(order.discount_amount) || 0,
      total_amount: Number(order.total_amount) || 0,
      currency: order.currency || 'USD',
      notes: order.notes || '',
      billing_address_id: order.billing_address_id ? Number(order.billing_address_id) : undefined,
      shipping_address_id: order.shipping_address_id ? Number(order.shipping_address_id) : undefined,
      created_at: order.created_at,
      updated_at: order.updated_at,
      customer_name: `${order.first_name || ''} ${order.last_name || ''}`.trim(),
      email: order.email || '',
      phone_number: order.phone_number,
      items: [], // Will be populated separately if needed
      item_count: Number(order.item_count) || 0
    }));

    const response: OrdersListResponse = {
      success: true,
      orders: formattedOrders,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error('Get orders error:', error);
    const apiError: ApiError = {
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    };
    return NextResponse.json(apiError, { status: 500 });
  }
}

// POST /api/stores/[id]/orders - Create a new order (admin)
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const resolvedParams = await params;
    const { id } = resolvedParams;
    
    let storeId: number;
    try {
      storeId = validateStoreId(id);
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid store ID', details: error instanceof Error ? error.message : 'Unknown error' } as ApiError,
        { status: 400 }
      );
    }

    // Verify store ownership
    const storeResult = await query(
      'SELECT id FROM stores WHERE id = ? AND user_id = ?',
      [storeId, user.id]
    ) as any[];

    if (storeResult.length === 0) {
      return NextResponse.json(
        { error: 'Store not found or access denied' },
        { status: 404 }
      );
    }

    let body: any;
    try {
      body = await request.json();
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' } as ApiError,
        { status: 400 }
      );
    }

    // Validate request data
    let validatedData;
    try {
      validatedData = validateCreateOrderRequest(body);
    } catch (error) {
      if (error instanceof OrderValidationError) {
        return NextResponse.json(
          { 
            error: 'Validation failed', 
            validation_errors: error.validationErrors 
          } as ApiError,
          { status: 400 }
        );
      }
      return NextResponse.json(
        { error: 'Invalid request data', details: error instanceof Error ? error.message : 'Unknown error' } as ApiError,
        { status: 400 }
      );
    }

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Insert order
    const orderResult = await query(
      `INSERT INTO orders (
        store_id, order_number, customer_id, order_status, payment_status,
        subtotal, tax_amount, shipping_amount, discount_amount, total_amount,
        currency, notes, billing_address_id, shipping_address_id
      ) VALUES (?, ?, ?, 'pending', 'pending', ?, ?, ?, ?, ?, 'USD', ?, ?, ?)`,
      [
        storeId, orderNumber, validatedData.customer_id, validatedData.subtotal, validatedData.tax_amount,
        validatedData.shipping_amount, validatedData.discount_amount, validatedData.total_amount,
        validatedData.notes, validatedData.billing_address_id, validatedData.shipping_address_id
      ]
    ) as any;

    const orderId = orderResult.insertId;
    if (!orderId) {
      throw new Error('Failed to create order');
    }

    // Insert order items
    for (const item of validatedData.order_items) {
      const itemResult = await query(
        `INSERT INTO order_items (
          order_id, product_id, product_name, product_sku,
          quantity, unit_price, total_price
        ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          orderId, item.product_id, item.product_name, item.product_sku || '',
          item.quantity, item.unit_price, item.total_price
        ]
      );
      
      if (!itemResult) {
        throw new Error(`Failed to create order item for product ${item.product_name}`);
      }
    }

    const response: CreateOrderResponse = {
      success: true,
      message: 'Order created successfully',
      order: {
        id: orderId,
        order_number: orderNumber,
        order_status: 'pending',
        payment_status: 'pending'
      }
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error('Create order error:', error);
    const apiError: ApiError = {
      error: 'Failed to create order',
      details: error instanceof Error ? error.message : 'Unknown error'
    };
    return NextResponse.json(apiError, { status: 500 });
  }
}