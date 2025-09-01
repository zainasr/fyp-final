import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/database';

// GET /api/stores/by-name/[name]/categories - Get all categories for a store by store name (public endpoint)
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

    // Get store ID by name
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

    // Get categories for the store
    const categories = await query(
      'SELECT category_id, name, description, image FROM categories WHERE store_id = ? AND is_active = TRUE ORDER BY name',
      [storeId]
    ) as any[];

    return NextResponse.json(
      { success: true, categories },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get categories by store name error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}