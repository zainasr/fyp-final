import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/database';

// GET /api/stores/[id]/customers - Get all customers for a store
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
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
    if (isNaN(storeId)) {
      return NextResponse.json(
        { error: 'Invalid store ID' },
        { status: 400 }
      );
    }

    // Get query parameters for filtering and pagination
    const url = new URL(request.url);
    const search = url.searchParams.get('search') || '';
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '10');
    const offset = (page - 1) * limit;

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

    // Build query with search functionality
    let whereClause = 'WHERE c.store_id = ? AND c.is_active = TRUE';
    let queryParams: (string | number)[] = [Number(storeId)];

    if (search) {
      whereClause += ' AND (c.first_name LIKE ? OR c.last_name LIKE ? OR c.email LIKE ? OR c.customer_id LIKE ?)';
      const searchPattern = `%${String(search)}%`;
      queryParams.push(searchPattern, searchPattern, searchPattern, searchPattern);
    }

    // Get total count for pagination
    const countSql = `SELECT COUNT(*) as total FROM customers c ${whereClause}`;
    const countResult = await query(countSql, queryParams) as any[];
    const total = countResult[0]?.total || 0;

    // Get customers with pagination
    const selectSql = `
      SELECT 
        c.id,
        c.customer_id,
        c.first_name,
        c.last_name,
        c.email,
        c.phone_number,
        c.alternative_phone,
        c.date_of_birth,
        c.gender,
        c.is_active,
        c.created_at,
        c.updated_at,
        COUNT(o.id) as total_orders,
        COALESCE(SUM(o.total_amount), 0) as total_spent
      FROM customers c
      LEFT JOIN orders o ON c.id = o.customer_id AND o.order_status != 'cancelled'
      ${whereClause}
      GROUP BY c.id
      ORDER BY c.created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;

    const customers = await query(selectSql, queryParams) as any[];

    // Ensure numeric fields are properly typed
    const formattedCustomers = customers.map(customer => ({
      ...customer,
      total_orders: Number(customer.total_orders) || 0,
      total_spent: Number(customer.total_spent) || 0
    }));

    return NextResponse.json({
      success: true,
      customers: formattedCustomers,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    }, { status: 200 });
  } catch (error) {
    console.error('Get customers error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/stores/[id]/customers - Create a new customer
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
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
    if (isNaN(storeId)) {
      return NextResponse.json(
        { error: 'Invalid store ID' },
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

    // Check if customer_id or email already exists for this store
    const existingCustomer = await query(
      'SELECT id FROM customers WHERE store_id = ? AND (customer_id = ? OR email = ?)',
      [storeId, customer_id, email]
    ) as any[];

    if (existingCustomer.length > 0) {
      return NextResponse.json(
        { error: 'Customer ID or email already exists for this store' },
        { status: 409 }
      );
    }

    // Create customer
    const result = await query(
      `INSERT INTO customers (
        store_id, customer_id, first_name, last_name, email, 
        phone_number, alternative_phone, date_of_birth, gender
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        storeId, customer_id, first_name, last_name, email,
        phone_number || null, alternative_phone || null, 
        date_of_birth || null, gender || null
      ]
    ) as any;

    // Get the created customer
    const newCustomer = await query(
      'SELECT * FROM customers WHERE id = ?',
      [result.insertId]
    ) as any[];

    return NextResponse.json({
      success: true,
      customer: newCustomer[0]
    }, { status: 201 });
  } catch (error) {
    console.error('Create customer error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}