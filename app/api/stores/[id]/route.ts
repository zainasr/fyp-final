import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/database';

// GET /api/stores/[id] - Get a specific store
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

    const store = await query(
      `SELECT s.*, st.theme_data
       FROM stores s
       LEFT JOIN store_themes st ON s.id = st.store_id AND st.is_active = TRUE
       WHERE s.id = ? AND s.user_id = ?`,
      [storeId, user.id]
    ) as any[];

    if (store.length === 0) {
      return NextResponse.json(
        { error: 'Store not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, store: store[0] },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get store error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT /api/stores/[id] - Update a store
export async function PUT(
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
    const { name, description, theme } = body;

    // Check if store exists and belongs to user
    const existingStore = await query(
      'SELECT id FROM stores WHERE id = ? AND user_id = ?',
      [storeId, user.id]
    ) as any[];

    if (existingStore.length === 0) {
      return NextResponse.json(
        { error: 'Store not found' },
        { status: 404 }
      );
    }

    // Check if new name conflicts with existing stores (excluding current store)
    if (name) {
      const nameConflict = await query(
        'SELECT id FROM stores WHERE user_id = ? AND store_name = ? AND id != ?',
        [user.id, name, storeId]
      ) as any[];

      if (nameConflict.length > 0) {
        return NextResponse.json(
          { error: 'Store name already exists' },
          { status: 409 }
        );
      }
    }

    // Update store basic info
    if (name || description !== undefined) {
      const updateFields = [];
      const updateValues = [];
      
      if (name) {
        updateFields.push('store_name = ?', 'display_name = ?');
        updateValues.push(name, name);
      }
      
      if (description !== undefined) {
        updateFields.push('description = ?');
        updateValues.push(description);
      }
      
      updateValues.push(storeId, user.id);
      
      await query(
        `UPDATE stores SET ${updateFields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?`,
        updateValues
      );
    }

    // Update theme if provided
    if (theme) {
      // Check if theme exists
      const existingTheme = await query(
        'SELECT id FROM store_themes WHERE store_id = ? AND is_active = TRUE',
        [storeId]
      ) as any[];

      if (existingTheme.length > 0) {
        // Update existing theme
        await query(
          'UPDATE store_themes SET theme_data = ?, updated_at = CURRENT_TIMESTAMP WHERE store_id = ? AND is_active = TRUE',
          [JSON.stringify(theme), storeId]
        );
      } else {
        // Create new theme
        await query(
          'INSERT INTO store_themes (store_id, theme_data) VALUES (?, ?)',
          [storeId, JSON.stringify(theme)]
        );
      }
    }

    // Get updated store
    const updatedStore = await query(
      `SELECT s.*, st.theme_data
       FROM stores s
       LEFT JOIN store_themes st ON s.id = st.store_id AND st.is_active = TRUE
       WHERE s.id = ?`,
      [storeId]
    ) as any[];

    return NextResponse.json(
      { success: true, store: updatedStore[0] },
      { status: 200 }
    );
  } catch (error) {
    console.error('Update store error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE /api/stores/[id] - Delete a store
export async function DELETE(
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

    // Check if store exists and belongs to user
    const existingStore = await query(
      'SELECT id FROM stores WHERE id = ? AND user_id = ?',
      [storeId, user.id]
    ) as any[];

    if (existingStore.length === 0) {
      return NextResponse.json(
        { error: 'Store not found' },
        { status: 404 }
      );
    }

    // Delete store (themes will be deleted automatically due to CASCADE)
    await query(
      'DELETE FROM stores WHERE id = ? AND user_id = ?',
      [storeId, user.id]
    );

    return NextResponse.json(
      { success: true, message: 'Store deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Delete store error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}