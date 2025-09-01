import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/database';

// GET /api/stores/by-name/[name]/products - Get all products for a store by store name (public endpoint)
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

    // Get query parameters for filtering
    const url = new URL(request.url);
    const categoryId = url.searchParams.get('categoryId');
    const categoryName = url.searchParams.get('category');
    const inStock = url.searchParams.get('inStock');
    const limit = url.searchParams.get('limit');
    const featured = url.searchParams.get('featured');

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

    // Build query with optional filters and join with categories
    let queryStr = `SELECT p.product_id, p.name, p.description, p.price, p.image, p.in_stock, c.name as category_name, c.category_id as category_external_id 
                    FROM products p 
                    LEFT JOIN categories c ON p.category_id = c.id 
                    WHERE p.store_id = ? AND p.is_active = TRUE`;
    const queryParams: any[] = [storeId];

    if (categoryId) {
      queryStr += ' AND p.category_id = ?';
      queryParams.push(parseInt(categoryId));
    }

    if (categoryName) {
      queryStr += ' AND c.name = ?';
      queryParams.push(categoryName);
    }

    if (inStock !== null) {
      queryStr += ' AND p.in_stock = ?';
      queryParams.push(inStock === 'true');
    }

    queryStr += ' ORDER BY p.name';

    // Add limit for featured products
    if (limit) {
      const limitNum = parseInt(limit);
      if (!isNaN(limitNum) && limitNum > 0) {
        queryStr += ' LIMIT ' + limitNum;
      }
    }

    // Get products for the store
    const productsResult = await query(queryStr, queryParams) as any[];
    
    // Map database fields to frontend expected format
    const products = productsResult.map(product => ({
      id: product.product_id,
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      inStock: Boolean(product.in_stock), // Convert to boolean and map to camelCase
      category: product.category_name || 'Uncategorized',
      category_id: product.category_external_id,
      category_name: product.category_name
    }));

    return NextResponse.json(
      { success: true, products },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get products by store name error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}