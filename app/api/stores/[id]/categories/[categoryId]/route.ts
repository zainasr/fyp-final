import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/database';

// GET /api/stores/[id]/categories/[categoryId] - Get a specific category
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; categoryId: string }> }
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
    const categoryId = parseInt(resolvedParams.categoryId);
    
    if (isNaN(storeId) || isNaN(categoryId)) {
      return NextResponse.json(
        { error: 'Invalid store ID or category ID' },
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

    // Get the specific category
    const category = await query(
      'SELECT * FROM categories WHERE id = ? AND store_id = ? AND is_active = TRUE',
      [categoryId, storeId]
    ) as any[];

    if (category.length === 0) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, category: category[0] },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get category error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT /api/stores/[id]/categories/[categoryId] - Update a category
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; categoryId: string }> }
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
    const categoryId = parseInt(resolvedParams.categoryId);
    
    if (isNaN(storeId) || isNaN(categoryId)) {
      return NextResponse.json(
        { error: 'Invalid store ID or category ID' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { category_id, name, description, image } = body;

    if (!name) {
      return NextResponse.json(
        { error: 'Category name is required' },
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

    // Check if category exists
    const existingCategory = await query(
      'SELECT * FROM categories WHERE id = ? AND store_id = ? AND is_active = TRUE',
      [categoryId, storeId]
    ) as any[];

    if (existingCategory.length === 0) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      );
    }

    // Check if category_id conflicts with other categories (if provided and different)
    if (category_id && category_id !== existingCategory[0].category_id) {
      const conflictCheck = await query(
        'SELECT id FROM categories WHERE store_id = ? AND category_id = ? AND id != ?',
        [storeId, category_id, categoryId]
      ) as any[];

      if (conflictCheck.length > 0) {
        return NextResponse.json(
          { error: 'Category ID already exists for this store' },
          { status: 409 }
        );
      }
    }

    // Build update query dynamically
    const updateFields = [];
    const updateValues = [];

    if (category_id !== undefined) {
      updateFields.push('category_id = ?');
      updateValues.push(category_id);
    }

    if (name !== undefined) {
      updateFields.push('name = ?');
      updateValues.push(name);
    }

    if (description !== undefined) {
      updateFields.push('description = ?');
      updateValues.push(description);
    }

    if (image !== undefined) {
      updateFields.push('image = ?');
      updateValues.push(image);
    }

    updateFields.push('updated_at = CURRENT_TIMESTAMP');
    updateValues.push(categoryId);

    // Update the category
    await query(
      `UPDATE categories SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    );

    // Get the updated category
    const updatedCategory = await query(
      'SELECT * FROM categories WHERE id = ?',
      [categoryId]
    ) as any[];

    return NextResponse.json(
      { success: true, category: updatedCategory[0] },
      { status: 200 }
    );
  } catch (error) {
    console.error('Update category error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE /api/stores/[id]/categories/[categoryId] - Delete a category (soft delete)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; categoryId: string }> }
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
    const categoryId = parseInt(resolvedParams.categoryId);
    
    if (isNaN(storeId) || isNaN(categoryId)) {
      return NextResponse.json(
        { error: 'Invalid store ID or category ID' },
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

    // Check if category exists
    const existingCategory = await query(
      'SELECT id FROM categories WHERE id = ? AND store_id = ? AND is_active = TRUE',
      [categoryId, storeId]
    ) as any[];

    if (existingCategory.length === 0) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      );
    }

    // Check if category has products assigned to it
    const productsInCategory = await query(
      'SELECT COUNT(*) as count FROM products WHERE category_id = ? AND is_active = TRUE',
      [categoryId]
    ) as any[];

    if (productsInCategory[0].count > 0) {
      return NextResponse.json(
        { error: 'Cannot delete category with assigned products. Please reassign or delete products first.' },
        { status: 400 }
      );
    }

    // Soft delete the category
    await query(
      'UPDATE categories SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [categoryId]
    );

    return NextResponse.json(
      { success: true, message: 'Category deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Delete category error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}