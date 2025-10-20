import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import { query } from '@/lib/database';

interface JWTPayload {
  userId: number;
  email: string;
}

interface DiscountCoupon {
  id: number;
  store_id: number;
  coupon_code: string;
  coupon_name: string;
  description?: string;
  discount_type: 'percentage' | 'fixed_amount' | 'free_shipping';
  discount_value: number;
  minimum_order_amount: number;
  maximum_discount_amount?: number;
  usage_limit?: number;
  usage_count: number;
  usage_limit_per_customer: number;
  valid_from: string;
  valid_until: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// GET /api/stores/[id]/discounts - Get all discounts for a store
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const storeId = parseInt(id);
    if (isNaN(storeId)) {
      return NextResponse.json({ error: 'Invalid store ID' }, { status: 400 });
    }

    // Get authentication token
    const cookieStore = await cookies();
    const token = cookieStore.get('auth-token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret') as JWTPayload;
    const userId = decoded.userId;

    // Verify store ownership
    const storeRows = await query(
      'SELECT id FROM stores WHERE id = ? AND user_id = ?',
      [storeId, userId]
    ) as any[];

    if (storeRows.length === 0) {
      return NextResponse.json({ error: 'Store not found or access denied' }, { status: 404 });
    }

    // Get search and filter parameters
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = (page - 1) * limit;
    const status = searchParams.get('status'); // 'active', 'inactive', 'expired'
    const type = searchParams.get('type'); // 'percentage', 'fixed_amount', 'free_shipping'

    // Build base query
    let countSql = 'SELECT COUNT(*) as total FROM discount_coupons WHERE store_id = ?';
    let selectSql = 'SELECT * FROM discount_coupons WHERE store_id = ?';
    let queryParams: any[] = [storeId];

    if (search) {
      const searchCondition = ' AND (coupon_code LIKE ? OR coupon_name LIKE ? OR description LIKE ?)';
      countSql += searchCondition;
      selectSql += searchCondition;
      const searchPattern = `%${search}%`;
      queryParams.push(searchPattern, searchPattern, searchPattern);
    }

    if (status === 'active') {
      const activeCondition = ' AND is_active = 1 AND valid_until > CURRENT_TIMESTAMP';
      countSql += activeCondition;
      selectSql += activeCondition;
    } else if (status === 'inactive') {
      const inactiveCondition = ' AND is_active = 0';
      countSql += inactiveCondition;
      selectSql += inactiveCondition;
    } else if (status === 'expired') {
      const expiredCondition = ' AND valid_until <= CURRENT_TIMESTAMP';
      countSql += expiredCondition;
      selectSql += expiredCondition;
    }

    if (type) {
      const typeCondition = ' AND discount_type = ?';
      countSql += typeCondition;
      selectSql += typeCondition;
      queryParams.push(type);
    }

    // Get total count
    const countRows = await query(countSql, queryParams) as any[];
    const total = countRows[0].total;

    // Get discounts with pagination
    selectSql += ` ORDER BY created_at DESC LIMIT ${limit} OFFSET ${offset}`;
    const discountRows = await query(selectSql, queryParams) as DiscountCoupon[];

    return NextResponse.json({
      discounts: discountRows,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Error fetching discounts:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/stores/[id]/discounts - Create a new discount
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const storeId = parseInt(id);
    if (isNaN(storeId)) {
      return NextResponse.json({ error: 'Invalid store ID' }, { status: 400 });
    }

    // Get authentication token
    const cookieStore = await cookies();
    const token = cookieStore.get('auth-token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret') as JWTPayload;
    const userId = decoded.userId;

    // Parse request body
    const body = await request.json();
    const {
      coupon_code,
      coupon_name,
      description,
      discount_type,
      discount_value,
      minimum_order_amount = 0,
      maximum_discount_amount,
      usage_limit,
      usage_limit_per_customer = 1,
      valid_from,
      valid_until,
      is_active = true
    } = body;

    // Validate required fields
    if (!coupon_code || !coupon_name || !discount_type || !discount_value || !valid_from || !valid_until) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Validate discount type and value
    if (!['percentage', 'fixed_amount', 'free_shipping'].includes(discount_type)) {
      return NextResponse.json({ error: 'Invalid discount type' }, { status: 400 });
    }

    if (discount_type === 'percentage' && (discount_value <= 0 || discount_value > 100)) {
      return NextResponse.json({ error: 'Percentage discount must be between 1 and 100' }, { status: 400 });
    }

    if (discount_type === 'fixed_amount' && discount_value <= 0) {
      return NextResponse.json({ error: 'Fixed amount discount must be greater than 0' }, { status: 400 });
    }

    // Validate dates
    const validFromDate = new Date(valid_from);
    const validUntilDate = new Date(valid_until);
    
    if (validFromDate >= validUntilDate) {
      return NextResponse.json({ error: 'Valid until date must be after valid from date' }, { status: 400 });
    }

    // Verify store ownership
    const storeRows = await query(
      'SELECT id FROM stores WHERE id = ? AND user_id = ?',
      [storeId, userId]
    ) as any[];

    if (storeRows.length === 0) {
      return NextResponse.json({ error: 'Store not found or access denied' }, { status: 404 });
    }

    // Check if coupon code already exists for this store
    const existingRows = await query(
      'SELECT id FROM discount_coupons WHERE store_id = ? AND coupon_code = ?',
      [storeId, coupon_code]
    ) as any[];

    if (existingRows.length > 0) {
      return NextResponse.json({ error: 'Coupon code already exists' }, { status: 409 });
    }

    // Insert new discount
    const result = await query(
      `INSERT INTO discount_coupons (
        store_id, coupon_code, coupon_name, description, discount_type, discount_value,
        minimum_order_amount, maximum_discount_amount, usage_limit, usage_limit_per_customer,
        valid_from, valid_until, is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        storeId, coupon_code, coupon_name, description, discount_type, discount_value,
        minimum_order_amount, maximum_discount_amount, usage_limit, usage_limit_per_customer,
        valid_from, valid_until, is_active
      ]
    ) as any;

    const insertId = result.insertId;

    // Fetch the created discount
    const newDiscountRows = await query(
      'SELECT * FROM discount_coupons WHERE id = ?',
      [insertId]
    ) as DiscountCoupon[];

    const newDiscount = newDiscountRows[0];

    return NextResponse.json({ discount: newDiscount }, { status: 201 });

  } catch (error) {
    console.error('Error creating discount:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}