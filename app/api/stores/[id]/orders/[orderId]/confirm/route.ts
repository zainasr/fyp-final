import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/database';
import { sendOrderConfirmationEmail } from '@/lib/email';
import { validateStoreId, validateOrderId } from '@/lib/validation/orders';
import { ConfirmOrderResponse, ApiError } from '@/types/orders';

// POST /api/stores/[id]/orders/[orderId]/confirm - Confirm an order and send email
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; orderId: string }> }
) {
  try {
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' } as ApiError,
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
      'SELECT id, name FROM stores WHERE id = ? AND user_id = ?',
      [storeId, user.id]
    ) as any[];

    if (storeResult.length === 0) {
      return NextResponse.json(
        { error: 'Store not found or access denied' } as ApiError,
        { status: 404 }
      );
    }

    const store = storeResult[0];

    // Get order details with customer information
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
        o.created_at,
        c.id as customer_id,
        c.first_name,
        c.last_name,
        c.email,
        c.phone_number
      FROM orders o
      LEFT JOIN customers c ON o.customer_id = c.id
      WHERE o.id = ? AND o.store_id = ?
    `;

    const orderResult = await query(orderSql, [orderIdNum, storeId]) as any[];

    if (orderResult.length === 0) {
      return NextResponse.json(
        { error: 'Order not found' } as ApiError,
        { status: 404 }
      );
    }

    const order = orderResult[0];

    // Check if order is already confirmed
    if (order.order_status === 'confirmed') {
      return NextResponse.json(
        { error: 'Order is already confirmed' } as ApiError,
        { status: 400 }
      );
    }

    // Validate order can be confirmed (not cancelled, etc.)
    if (order.order_status === 'cancelled' || order.order_status === 'refunded') {
      return NextResponse.json(
        { error: `Cannot confirm order with status: ${order.order_status}` } as ApiError,
        { status: 400 }
      );
    }

    // Get order items for email
    const itemsSql = `
      SELECT 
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

    if (items.length === 0) {
      return NextResponse.json(
        { error: 'Order has no items' } as ApiError,
        { status: 400 }
      );
    }

    // Update order status to confirmed
    const updateResult = await query(
      'UPDATE orders SET order_status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND store_id = ?',
      ['confirmed', orderIdNum, storeId]
    ) as any;

    if (updateResult.affectedRows === 0) {
      throw new Error('Failed to update order status');
    }

    // Prepare customer information
    const customerName = `${order.first_name || ''} ${order.last_name || ''}`.trim() || 'Customer';
    
    if (!order.email) {
      return NextResponse.json(
        { error: 'Customer email not found' } as ApiError,
        { status: 400 }
      );
    }

    // Send confirmation email
    let emailSent = false;
    try {
      emailSent = await sendOrderConfirmationEmail(
        order.email,
        customerName,
        order.order_number,
        order,
        items,
        store.name
      );
    } catch (emailError) {
      console.error('Failed to send confirmation email:', emailError);
      // Don't fail the entire operation if email fails
    }

    const response: ConfirmOrderResponse = {
      success: true,
      message: 'Order confirmed successfully',
      order: {
        id: order.id,
        order_number: order.order_number,
        order_status: 'confirmed',
        email_sent: emailSent
      }
    };

    return NextResponse.json(response, { status: 200 });

  } catch (error) {
    console.error('Error confirming order:', error);
    const apiError: ApiError = {
      error: 'Failed to confirm order',
      details: error instanceof Error ? error.message : 'Unknown error'
    };
    return NextResponse.json(apiError, { status: 500 });
  }
}