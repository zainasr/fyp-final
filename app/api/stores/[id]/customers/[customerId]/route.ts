import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/database';

// GET /api/stores/[id]/customers/[customerId] - Get a specific customer
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; customerId: string }> }
) {
  try {
    const user = await getCurrentUser(request);
    
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const resolvedParams = await params;
    const storeId = parseInt(resolvedParams.id);
    const customerId = parseInt(resolvedParams.customerId);
    
    if (isNaN(storeId) || isNaN(customerId)) {
      return NextResponse.json(
        { error: 'Invalid store ID or customer ID' },
        { status: 400 }
      );
    }

    // Verify store belongs to user
    const storeCheck = await query(
      'SELECT id FROM stores WHERE id = ? AND user_id = ?',
      [storeId, user.id]
    ) as any[];

    if (storeCheck.length === 0) {
      return NextResponse.json(
        { error: 'Store not found or access denied' },
        { status: 404 }
      );
    }

    // Get customer with order statistics
    const customerResult = await query(
      `SELECT 
        c.*,
        COUNT(o.id) as total_orders,
        COALESCE(SUM(o.total_amount), 0) as total_spent,
        MAX(o.created_at) as last_order_date
      FROM customers c
      LEFT JOIN orders o ON c.id = o.customer_id AND o.order_status != 'cancelled'
      WHERE c.id = ? AND c.store_id = ? AND c.is_active = TRUE
      GROUP BY c.id`,
      [customerId, storeId]
    ) as any[];

    if (customerResult.length === 0) {
      return NextResponse.json(
        { error: 'Customer not found' },
        { status: 404 }
      );
    }

    // Get customer addresses
    const addresses = await query(
      'SELECT * FROM customer_addresses WHERE customer_id = ? AND is_active = TRUE ORDER BY is_default DESC, created_at DESC',
      [customerId]
    ) as any[];

    const customer = {
      ...customerResult[0],
      total_orders: Number(customerResult[0].total_orders) || 0,
      total_spent: Number(customerResult[0].total_spent) || 0,
      addresses
    };

    return NextResponse.json({
      success: true,
      customer
    }, { status: 200 });
  } catch (error) {
    console.error('Get customer error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT /api/stores/[id]/customers/[customerId] - Update a customer
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; customerId: string }> }
) {
  try {
    const user = await getCurrentUser(request);
    
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const resolvedParams = await params;
    const storeId = parseInt(resolvedParams.id);
    const customerId = parseInt(resolvedParams.customerId);
    
    if (isNaN(storeId) || isNaN(customerId)) {
      return NextResponse.json(
        { error: 'Invalid store ID or customer ID' },
        { status: 400 }
      );
    }

    // Verify store belongs to user
    const storeCheck = await query(
      'SELECT id FROM stores WHERE id = ? AND user_id = ?',
      [storeId, user.id]
    ) as any[];

    if (storeCheck.length === 0) {
      return NextResponse.json(
        { error: 'Store not found or access denied' },
        { status: 404 }
      );
    }

    // Verify customer exists and belongs to store
    const customerCheck = await query(
      'SELECT id FROM customers WHERE id = ? AND store_id = ? AND is_active = TRUE',
      [customerId, storeId]
    ) as any[];

    if (customerCheck.length === 0) {
      return NextResponse.json(
        { error: 'Customer not found' },
        { status: 404 }
      );
    }

    const body = await request.json();
    const {
      customer_id,
      first_name,
      last_name,
      email,
      phone_number,
      alternative_phone,
      date_of_birth,
      gender
    } = body;

    // Validate required fields
    if (!customer_id || !first_name || !last_name || !email) {
      return NextResponse.json(
        { error: 'Customer ID, first name, last name, and email are required' },
        { status: 400 }
      );
    }

    // Check if customer_id or email already exists for this store (excluding current customer)
    const existingCustomer = await query(
      'SELECT id FROM customers WHERE store_id = ? AND (customer_id = ? OR email = ?) AND id != ?',
      [storeId, customer_id, email, customerId]
    ) as any[];

    if (existingCustomer.length > 0) {
      return NextResponse.json(
        { error: 'Customer ID or email already exists for this store' },
        { status: 409 }
      );
    }

    // Update customer
    await query(
      `UPDATE customers SET 
        customer_id = ?, first_name = ?, last_name = ?, email = ?,
        phone_number = ?, alternative_phone = ?, date_of_birth = ?, gender = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND store_id = ?`,
      [
        customer_id, first_name, last_name, email,
        phone_number || null, alternative_phone || null,
        date_of_birth || null, gender || null,
        customerId, storeId
      ]
    );

    // Get updated customer
    const updatedCustomer = await query(
      'SELECT * FROM customers WHERE id = ? AND store_id = ?',
      [customerId, storeId]
    ) as any[];

    return NextResponse.json({
      success: true,
      customer: updatedCustomer[0]
    }, { status: 200 });
  } catch (error) {
    console.error('Update customer error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE /api/stores/[id]/customers/[customerId] - Delete (deactivate) a customer
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; customerId: string }> }
) {
  try {
    const user = await getCurrentUser(request);
    
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const resolvedParams = await params;
    const storeId = parseInt(resolvedParams.id);
    const customerId = parseInt(resolvedParams.customerId);
    
    if (isNaN(storeId) || isNaN(customerId)) {
      return NextResponse.json(
        { error: 'Invalid store ID or customer ID' },
        { status: 400 }
      );
    }

    // Verify store belongs to user
    const storeCheck = await query(
      'SELECT id FROM stores WHERE id = ? AND user_id = ?',
      [storeId, user.id]
    ) as any[];

    if (storeCheck.length === 0) {
      return NextResponse.json(
        { error: 'Store not found or access denied' },
        { status: 404 }
      );
    }

    // Verify customer exists and belongs to store
    const customerCheck = await query(
      'SELECT id FROM customers WHERE id = ? AND store_id = ? AND is_active = TRUE',
      [customerId, storeId]
    ) as any[];

    if (customerCheck.length === 0) {
      return NextResponse.json(
        { error: 'Customer not found' },
        { status: 404 }
      );
    }

    // Check if customer has active orders
    const activeOrders = await query(
      'SELECT COUNT(*) as count FROM orders WHERE customer_id = ? AND order_status IN ("pending", "confirmed", "processing", "shipped")',
      [customerId]
    ) as any[];

    if (activeOrders[0]?.count > 0) {
      return NextResponse.json(
        { error: 'Cannot delete customer with active orders' },
        { status: 400 }
      );
    }

    // Soft delete customer (set is_active to false)
    await query(
      'UPDATE customers SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND store_id = ?',
      [customerId, storeId]
    );

    // Also deactivate customer addresses
    await query(
      'UPDATE customer_addresses SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP WHERE customer_id = ?',
      [customerId]
    );

    return NextResponse.json({
      success: true,
      message: 'Customer deleted successfully'
    }, { status: 200 });
  } catch (error) {
    console.error('Delete customer error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}