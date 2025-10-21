import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/database';

// GET /api/stores/by-name/[name] - Get a store by name (public endpoint for preview)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    const { name: storeName } = await params;

    if (!storeName) {
      return NextResponse.json(
        { error: 'Store name is required' },
        { status: 400 }
      );
    }

    // Get store with theme data
    const store = await query(
      `SELECT s.id, s.store_name, s.display_name, s.description, s.is_active, 
              s.theme_version, s.created_at, s.updated_at, st.theme_data, st.theme_version as store_theme_version
       FROM stores s
       LEFT JOIN store_themes st ON s.id = st.store_id AND st.is_active = TRUE
       WHERE s.store_name = ? AND s.is_active = TRUE`,
      [storeName]
    ) as any[];

    if (store.length === 0) {
      return NextResponse.json(
        { error: 'Store not found' },
        { status: 404 }
      );
    }

    const storeData = store[0];
    
    // Parse theme data if it exists
    if (storeData.theme_data) {
      try {
        // Check if theme_data is already an object or a valid JSON string
        if (typeof storeData.theme_data === 'object') {
          storeData.theme = storeData.theme_data;
        } else if (typeof storeData.theme_data === 'string') {
          // Check if it's the problematic "[object Object]" string
          if (storeData.theme_data === '[object Object]') {
            console.warn('Found corrupted theme data: [object Object]. Using default theme.');
            storeData.theme = null;
          } else {
            storeData.theme = JSON.parse(storeData.theme_data);
          }
        } else {
          storeData.theme = null;
        }
      } catch (error) {
        console.error('Error parsing theme data:', error, 'Raw data:', storeData.theme_data);
        storeData.theme = null;
      }
    }
    
    // Remove theme_data from response as we now have parsed theme
    delete storeData.theme_data;

    return NextResponse.json(
      { success: true, store: storeData },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get store by name error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PATCH /api/stores/by-name/[name] - Update store theme
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ name: string }> }
) {
  try {
    const { name: storeName } = await params;
    const body = await request.json();
    const { theme } = body;

    if (!storeName) {
      return NextResponse.json(
        { error: 'Store name is required' },
        { status: 400 }
      );
    }

    if (!theme) {
      return NextResponse.json(
        { error: 'Theme data is required' },
        { status: 400 }
      );
    }

    // First, get the store ID
    const storeResult = await query(
      'SELECT id FROM stores WHERE store_name = ? AND is_active = TRUE',
      [storeName]
    ) as any[];

    if (storeResult.length === 0) {
      return NextResponse.json(
        { error: 'Store not found' },
        { status: 404 }
      );
    }

    const storeId = storeResult[0].id;

    // Check if theme already exists
    const existingTheme = await query(
      'SELECT id FROM store_themes WHERE store_id = ? AND is_active = TRUE',
      [storeId]
    ) as any[];

    const themeDataString = JSON.stringify(theme);

    if (existingTheme.length > 0) {
      // Update existing theme
      await query(
        'UPDATE store_themes SET theme_data = ?, updated_at = CURRENT_TIMESTAMP WHERE store_id = ? AND is_active = TRUE',
        [themeDataString, storeId]
      );
    } else {
      // Create new theme
      await query(
        'INSERT INTO store_themes (store_id, theme_data, is_active, created_at, updated_at) VALUES (?, ?, TRUE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)',
        [storeId, themeDataString]
      );
    }

    return NextResponse.json(
      { success: true, message: 'Theme updated successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Update theme error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}