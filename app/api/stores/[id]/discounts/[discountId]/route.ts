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

// GET /api/stores/[id]/discounts/[discountId] - Get a specific discount
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string; discountId: string }> }) {
  try {
    const { id, discountId: discountIdParam } = await params;
    const storeId = parseInt(id);
    const discountId = parseInt(discountIdParam);
    
    if (isNaN(storeId) || isNaN(discountId)) {
      return NextResponse.json({ error: 'Invalid store ID or discount ID' }, { status: 400 });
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

    // Verify store ownership and get discount
    const discountRows = await query(
      `SELECT dc.* FROM discount_coupons dc 
       JOIN stores s ON dc.store_id = s.id 
       WHERE dc.id = ? AND dc.store_id = ? AND s.user_id = ?`,
      [discountId, storeId, userId]
    ) as DiscountCoupon[];

    if (!Array.isArray(discountRows) || discountRows.length === 0) {
      return NextResponse.json({ error: 'Discount not found or access denied' }, { status: 404 });
    }

    const discount = discountRows[0] as DiscountCoupon;
    return NextResponse.json({ discount });

  } catch (error) {
    console.error('Error fetching discount:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PUT /api/stores/[id]/discounts/[discountId] - Update a discount
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string; discountId: string }> }) {
  try {
    const { id, discountId: discountIdParam } = await params;
    const storeId = parseInt(id);
    const discountId = parseInt(discountIdParam);
    
    if (isNaN(storeId) || isNaN(discountId)) {
      return NextResponse.json({ error: 'Invalid store ID or discount ID' }, { status: 400 });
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
      minimum_order_amount,
      maximum_discount_amount,
      usage_limit,
      usage_limit_per_customer,
      valid_from,
      valid_until,
      is_active
    } = body;

    // Validate required fields
    if (!coupon_code || !coupon_name || !discount_type || discount_value === undefined || !valid_from || !valid_until) {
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

    // Verify store ownership and discount exists
    const existingRows = await query(
      `SELECT dc.* FROM discount_coupons dc 
       JOIN stores s ON dc.store_id = s.id 
       WHERE dc.id = ? AND dc.store_id = ? AND s.user_id = ?`,
      [discountId, storeId, userId]
    ) as DiscountCoupon[];

    if (!Array.isArray(existingRows) || existingRows.length === 0) {
      return NextResponse.json({ error: 'Discount not found or access denied' }, { status: 404 });
    }

    // Check if coupon code already exists for this store (excluding current discount)
    const duplicateRows = await query(
      'SELECT id FROM discount_coupons WHERE store_id = ? AND coupon_code = ? AND id != ?',
      [storeId, coupon_code, discountId]
    ) as any[];

    if (Array.isArray(duplicateRows) && duplicateRows.length > 0) {
      return NextResponse.json({ error: 'Coupon code already exists' }, { status: 409 });
    }

    // Update discount
    await query(
      `UPDATE discount_coupons SET 
       coupon_code = ?, coupon_name = ?, description = ?, discount_type = ?, discount_value = ?,
       minimum_order_amount = ?, maximum_discount_amount = ?, usage_limit = ?, usage_limit_per_customer = ?,
       valid_from = ?, valid_until = ?, is_active = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [
        coupon_code, coupon_name, description, discount_type, discount_value,
        minimum_order_amount, maximum_discount_amount, usage_limit, usage_limit_per_customer,
        valid_from, valid_until, is_active, discountId
      ]
    );

    // Fetch the updated discount
    const updatedRows = await query(
      'SELECT * FROM discount_coupons WHERE id = ?',
      [discountId]
    ) as DiscountCoupon[];

    const updatedDiscount = updatedRows[0];

    return NextResponse.json({ discount: updatedDiscount });

  } catch (error) {
    console.error('Error updating discount:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE /api/stores/[id]/discounts/[discountId] - Delete a discount
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string; discountId: string }> }) {
  try {
    const { id, discountId: discountIdParam } = await params;
    const storeId = parseInt(id);
    const discountId = parseInt(discountIdParam);
    
    if (isNaN(storeId) || isNaN(discountId)) {
      return NextResponse.json({ error: 'Invalid store ID or discount ID' }, { status: 400 });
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

    // Verify store ownership and discount exists
    const existingRows = await query(
      `SELECT dc.* FROM discount_coupons dc 
       JOIN stores s ON dc.store_id = s.id 
       WHERE dc.id = ? AND dc.store_id = ? AND s.user_id = ?`,
      [discountId, storeId, userId]
    ) as DiscountCoupon[];

    if (!Array.isArray(existingRows) || existingRows.length === 0) {
      return NextResponse.json({ error: 'Discount not found or access denied' }, { status: 404 });
    }

    // Check if discount is being used in any orders
    const orderRows = await query(
      'SELECT COUNT(*) as count FROM orders WHERE coupon_id = ?',
      [discountId]
    ) as any[];

    const orderCount = orderRows[0].count;

    if (orderCount > 0) {
      // Soft delete - just deactivate the discount
      await query(
        'UPDATE discount_coupons SET is_active = 0, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [discountId]
      );
      
      return NextResponse.json({ 
        message: 'Discount deactivated successfully (cannot be deleted as it has been used in orders)' 
      });
    } else {
      // Hard delete - completely remove the discount
      await query(
        'DELETE FROM discount_coupons WHERE id = ?',
        [discountId]
      );
      
      return NextResponse.json({ message: 'Discount deleted successfully' });
    }

  } catch (error) {
    console.error('Error deleting discount:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}