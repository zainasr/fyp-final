import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '../../../../lib/auth';
import { query } from '../../../../lib/database';

// GET /api/admin/products - Get all products for a store
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    
    if (!user) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const storeIdParam = searchParams.get('storeId');
    const search = searchParams.get('search') || '';
    const categoryIdParam = searchParams.get('categoryId');
    const page = Math.max(1, parseInt(searchParams.get('page') || '1') || 1);
    const limit = Math.max(1, Math.min(100, parseInt(searchParams.get('limit') || '10') || 10));
    const offset = (page - 1) * limit;

    if (!storeIdParam) {
      return NextResponse.json({ error: 'Store ID is required' }, { status: 400 });
    }

    const storeId = parseInt(storeIdParam);
    if (isNaN(storeId)) {
      return NextResponse.json({ error: 'Invalid store ID' }, { status: 400 });
    }

    // Verify user owns the store
    const storeCheck = await query(
      'SELECT id FROM stores WHERE id = ? AND user_id = ?',
      [storeId, user.id]
    ) as any[];

    if (!Array.isArray(storeCheck) || storeCheck.length === 0) {
      return NextResponse.json({ error: 'Store not found or access denied' }, { status: 403 });
    }

    // Build the query
    let whereClause = 'WHERE p.store_id = ? AND p.is_active = TRUE';
    const baseParams: any[] = [storeId];

    if (search) {
      whereClause += ' AND (p.name LIKE ? OR p.description LIKE ? OR p.sku LIKE ?)';
      const searchTerm = `%${search}%`;
      baseParams.push(searchTerm, searchTerm, searchTerm);
    }

    if (categoryIdParam) {
      const categoryId = parseInt(categoryIdParam);
      if (!isNaN(categoryId)) {
        whereClause += ' AND p.category_id = ?';
        baseParams.push(categoryId);
      }
    }

    // Get total count
    const countQuery = `
      SELECT COUNT(*) as total
      FROM products p
      ${whereClause}
    `;
    const countResult = await query(countQuery, baseParams);
    const total = Array.isArray(countResult) ? (countResult[0] as any)?.total || 0 : 0;

    // Get products with category information
    const productsQuery = `
      SELECT 
        p.id,
        p.product_id,
        p.name,
        p.description,
        p.price,
        p.image,
        p.category_id,
        p.in_stock,
        p.stock_quantity,
        p.sku,
        p.weight,
        p.dimensions,
        p.created_at,
        p.updated_at,
        c.name as category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      ${whereClause}
      ORDER BY p.created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;
    
    const productsParams = baseParams;
    const products = await query(productsQuery, productsParams);

    return NextResponse.json({
      success: true,
      products: Array.isArray(products) ? products : [],
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

// POST /api/admin/products - Create a new product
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
    const {
      storeId,
      productId,
      name,
      description,
      price,
      image,
      categoryId,
      inStock = true,
      stockQuantity = 0,
      sku,
      weight,
      dimensions
    } = body;

    // Validate required fields
    if (!storeId || !productId || !name || !price) {
      return NextResponse.json(
        { error: 'Store ID, Product ID, name, and price are required' },
        { status: 400 }
      );
    }

    // Verify user owns the store
    const storeCheck = await query(
      'SELECT id FROM stores WHERE id = ? AND user_id = ?',
      [storeId, user.id]
    ) as any[];

    if (!Array.isArray(storeCheck) || storeCheck.length === 0) {
      return NextResponse.json({ error: 'Store not found or access denied' }, { status: 403 });
    }

    // Check if product ID already exists for this store
    const existingProduct = await query(
      'SELECT id FROM products WHERE store_id = ? AND product_id = ?',
      [storeId, productId]
    );

    if (Array.isArray(existingProduct) && existingProduct.length > 0) {
      return NextResponse.json(
        { error: 'Product ID already exists for this store' },
        { status: 409 }
      );
    }

    // Insert the new product
    const insertQuery = `
      INSERT INTO products (
        store_id, product_id, name, description, price, image, 
        category_id, in_stock, stock_quantity, sku, weight, dimensions
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const result = await query(insertQuery, [
      storeId,
      productId,
      name,
      description || null,
      price,
      image || null,
      categoryId || null,
      inStock,
      stockQuantity,
      sku || null,
      weight || null,
      dimensions || null
    ]);

    if (!result || typeof result !== 'object' || !('insertId' in result)) {
      throw new Error('Failed to create product');
    }

    // Fetch the created product with category information
    const createdProduct = await query(`
      SELECT 
        p.id,
        p.product_id,
        p.name,
        p.description,
        p.price,
        p.image,
        p.category_id,
        p.in_stock,
        p.stock_quantity,
        p.sku,
        p.weight,
        p.dimensions,
        p.created_at,
        p.updated_at,
        c.name as category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = ?
    `, [result.insertId]);

    return NextResponse.json({
      success: true,
      message: 'Product created successfully',
      product: Array.isArray(createdProduct) ? createdProduct[0] : null
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}