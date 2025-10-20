import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/database';
import { 
  validateUpdateOrderRequest, 
  validateStoreId, 
  validateOrderId,
  OrderValidationError 
} from '@/lib/validation/orders';
import { 
  OrderResponse, 
  ApiError,
  OrderWithDetails,
  OrderItem 
} from '@/types/orders';

// GET /api/stores/[id]/orders/[orderId] - Get a specific order
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; orderId: string }> }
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
    const { id, orderId } = resolvedParams;
    
    let storeId: number;
    let orderIdNum: number;
    try {
      storeId = validateStoreId(id);
      orderIdNum = validateOrderId(orderId);
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid ID parameter', details: error instanceof Error ? error.message : 'Unknown error' } as ApiError,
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

    // Get order with customer and items
    const orderSql = `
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
        ba.address_line_1 as billing_address_line_1,
        ba.address_line_2 as billing_address_line_2,
        ba.city as billing_city,
        ba.state_province as billing_state,
        ba.postal_code as billing_postal_code,
        ba.country as billing_country,
        sa.address_line_1 as shipping_address_line_1,
        sa.address_line_2 as shipping_address_line_2,
        sa.city as shipping_city,
        sa.state_province as shipping_state,
        sa.postal_code as shipping_postal_code,
        sa.country as shipping_country
      FROM orders o
      LEFT JOIN customers c ON o.customer_id = c.id
      LEFT JOIN customer_addresses ba ON o.billing_address_id = ba.id
      LEFT JOIN customer_addresses sa ON o.shipping_address_id = sa.id
      WHERE o.id = ? AND o.store_id = ?
    `;

    const orderResult = await query(orderSql, [orderIdNum, storeId]) as any[];

    if (orderResult.length === 0) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      );
    }

    const order = orderResult[0];

    // Get order items
    const itemsSql = `
      SELECT 
        oi.id,
        oi.product_id,
        oi.product_name,
        oi.product_sku,
        oi.quantity,
        oi.unit_price,
        oi.total_price
      FROM order_items oi
      WHERE oi.order_id = ?
      ORDER BY oi.id
    `;

    const items = await query(itemsSql, [orderIdNum]) as any[];

    // Format the response with proper numeric types
    const formattedOrder = {
      ...order,
      subtotal: Number(order.subtotal) || 0,
      tax_amount: Number(order.tax_amount) || 0,
      shipping_amount: Number(order.shipping_amount) || 0,
      discount_amount: Number(order.discount_amount) || 0,
      total_amount: Number(order.total_amount) || 0,
      items: items.map(item => ({
        ...item,
        quantity: Number(item.quantity) || 0,
        unit_price: Number(item.unit_price) || 0,
        total_price: Number(item.total_price) || 0
      }))
    };

    return NextResponse.json({
      success: true,
      order: formattedOrder
    }, { status: 200 });
  } catch (error) {
    console.error('Get order error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT /api/stores/[id]/orders/[orderId] - Update order status
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; orderId: string }> }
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
    const { id, orderId } = resolvedParams;
    const storeId = Number(id);
    const orderIdNum = Number(orderId);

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

    const body = await request.json();
    const { order_status, payment_status, notes } = body;

    // Validate order exists
    const orderCheck = await query(
      'SELECT id, order_status FROM orders WHERE id = ? AND store_id = ?',
      [orderIdNum, storeId]
    ) as any[];

    if (orderCheck.length === 0) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      );
    }

    // Build update query
    let updateFields: string[] = [];
    let updateValues: any[] = [];

    if (order_status) {
      updateFields.push('order_status = ?');
      updateValues.push(order_status);
    }

    if (payment_status) {
      updateFields.push('payment_status = ?');
      updateValues.push(payment_status);
    }

    if (notes !== undefined) {
      updateFields.push('notes = ?');
      updateValues.push(notes);
    }

    if (updateFields.length === 0) {
      return NextResponse.json(
        { error: 'No fields to update' },
        { status: 400 }
      );
    }

    updateFields.push('updated_at = CURRENT_TIMESTAMP');
    updateValues.push(orderIdNum, storeId);

    const updateSql = `
      UPDATE orders 
      SET ${updateFields.join(', ')}
      WHERE id = ? AND store_id = ?
    `;

    await query(updateSql, updateValues);

    return NextResponse.json({
      success: true,
      message: 'Order updated successfully'
    }, { status: 200 });
  } catch (error) {
    console.error('Update order error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE /api/stores/[id]/orders/[orderId] - Delete an order
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; orderId: string }> }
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
    const { id, orderId } = resolvedParams;
    const storeId = Number(id);
    const orderIdNum = Number(orderId);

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

    // Check if order exists
    const orderCheck = await query(
      'SELECT id FROM orders WHERE id = ? AND store_id = ?',
      [orderIdNum, storeId]
    ) as any[];

    if (orderCheck.length === 0) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      );
    }

    // Delete order items first (foreign key constraint)
    await query('DELETE FROM order_items WHERE order_id = ?', [orderIdNum]);

    // Delete the order
    await query('DELETE FROM orders WHERE id = ? AND store_id = ?', [orderIdNum, storeId]);

    return NextResponse.json({
      success: true,
      message: 'Order deleted successfully'
    }, { status: 200 });
  } catch (error) {
    console.error('Delete order error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}