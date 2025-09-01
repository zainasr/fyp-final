import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/database';

// GET /api/stores/[id]/products - Get all products for a store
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

    // Get query parameters for filtering
    const url = new URL(request.url);
    const categoryId = url.searchParams.get('categoryId');
    const categoryName = url.searchParams.get('category');
    const inStock = url.searchParams.get('inStock');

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

    // Build query with optional filters and join with categories
    let queryStr = `SELECT p.*, c.name as category_name, c.category_id as category_external_id 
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

    // Get products for the store
    const products = await query(queryStr, queryParams) as any[];

    return NextResponse.json(
      { success: true, products },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get products error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/stores/[id]/products - Create a new product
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
    const { product_id, name, description, price, image, category_id, in_stock } = body;

    if (!product_id || !name || price === undefined) {
      return NextResponse.json(
        { error: 'Product ID, name, and price are required' },
        { status: 400 }
      );
    }

    // Validate price
    const numPrice = parseFloat(price);
    if (isNaN(numPrice) || numPrice < 0) {
      return NextResponse.json(
        { error: 'Price must be a valid positive number' },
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

    // Verify category exists if provided
    if (category_id) {
      const categoryCheck = await query(
        'SELECT id FROM categories WHERE id = ? AND store_id = ?',
        [category_id, storeId]
      ) as any[];

      if (categoryCheck.length === 0) {
        return NextResponse.json(
          { error: 'Category not found in this store' },
          { status: 400 }
        );
      }
    }

    // Check if product_id already exists for this store
    const existingProduct = await query(
      'SELECT id FROM products WHERE store_id = ? AND product_id = ?',
      [storeId, product_id]
    ) as any[];

    if (existingProduct.length > 0) {
      return NextResponse.json(
        { error: 'Product ID already exists for this store' },
        { status: 409 }
      );
    }

    // Create the product
    const result = await query(
      'INSERT INTO products (store_id, product_id, name, description, price, image, category_id, in_stock) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [storeId, product_id, name, description || '', numPrice, image || '', category_id || null, in_stock !== false]
    );

    const productDbId = (result as any).insertId;

    // Get the created product
    const createdProduct = await query(
      'SELECT * FROM products WHERE id = ?',
      [productDbId]
    ) as any[];

    return NextResponse.json(
      { success: true, product: createdProduct[0] },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create product error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}