import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/database';

// GET /api/stores - Get all stores for the authenticated user
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const stores = await query(
      'SELECT * FROM stores WHERE user_id = ? ORDER BY created_at DESC',
      [user.id]
    ) as any[];

    return NextResponse.json(
      { success: true, stores },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get stores error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/stores - Create a new store
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { name, description, theme } = body;

    if (!name || !theme) {
      return NextResponse.json(
        { error: 'Name and theme are required' },
        { status: 400 }
      );
    }

    // Check if store name already exists for this user
    const existingStore = await query(
      'SELECT id FROM stores WHERE user_id = ? AND store_name = ?',
      [user.id, name]
    ) as any[];

    if (existingStore.length > 0) {
      return NextResponse.json(
        { error: 'Store name already exists' },
        { status: 409 }
      );
    }

    // Create the store
    const result = await query(
      'INSERT INTO stores (user_id, store_name, display_name, description) VALUES (?, ?, ?, ?)',
      [user.id, name, name, description || '']
    );

    const storeId = (result as any).insertId;

    // Create the store theme - ensure theme is properly serialized
    let themeData;
    try {
      // Ensure theme is properly stringified
      if (typeof theme === 'object') {
        themeData = JSON.stringify(theme);
      } else if (typeof theme === 'string') {
        // Validate it's valid JSON
        JSON.parse(theme);
        themeData = theme;
      } else {
        throw new Error('Invalid theme data type');
      }
    } catch (error) {
      console.error('Error processing theme data:', error);
      return NextResponse.json(
        { error: 'Invalid theme data format' },
        { status: 400 }
      );
    }

    await query(
      'INSERT INTO store_themes (store_id, theme_data) VALUES (?, ?)',
      [storeId, themeData]
    );

    // Get the created store with theme
    const createdStore = await query(
      `SELECT s.*, st.theme_data
       FROM stores s
       LEFT JOIN store_themes st ON s.id = st.store_id
       WHERE s.id = ?`,
      [storeId]
    ) as any[];

    return NextResponse.json(
      { success: true, store: createdStore[0] },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create store error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}