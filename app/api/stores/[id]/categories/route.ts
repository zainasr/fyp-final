import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/database';

// GET /api/stores/[id]/categories - Get all categories for a store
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

    // Get categories for the store
    const categories = await query(
      'SELECT * FROM categories WHERE store_id = ? AND is_active = TRUE ORDER BY name',
      [storeId]
    ) as any[];

    return NextResponse.json(
      { success: true, categories },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get categories error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/stores/[id]/categories - Create a new category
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

    const body = await request.json();
    const { category_id, name, description, image } = body;

    if (!category_id || !name) {
      return NextResponse.json(
        { error: 'Category ID and name are required' },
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

    // Check if category_id already exists for this store
    const existingCategory = await query(
      'SELECT id FROM categories WHERE store_id = ? AND category_id = ?',
      [storeId, category_id]
    ) as any[];

    if (existingCategory.length > 0) {
      return NextResponse.json(
        { error: 'Category ID already exists for this store' },
        { status: 409 }
      );
    }

    // Create the category
    const result = await query(
      'INSERT INTO categories (store_id, category_id, name, description, image) VALUES (?, ?, ?, ?, ?)',
      [storeId, category_id, name, description || '', image || '']
    );

    const categoryDbId = (result as any).insertId;

    // Get the created category
    const createdCategory = await query(
      'SELECT * FROM categories WHERE id = ?',
      [categoryDbId]
    ) as any[];

    return NextResponse.json(
      { success: true, category: createdCategory[0] },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create category error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}