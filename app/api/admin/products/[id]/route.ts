import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '../../../../../lib/auth';
import { query } from '../../../../../lib/database';

// GET /api/admin/products/[id] - Get a specific product
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const token = request.cookies.get('auth-token')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const resolvedParams = await params;
    const productId = resolvedParams.id;
    const { searchParams } = new URL(request.url);
    const storeId = searchParams.get('storeId');

    if (!storeId) {
      return NextResponse.json({ error: 'Store ID is required' }, { status: 400 });
    }

    // Verify user owns the store
    const storeCheck = await query(
      'SELECT id FROM stores WHERE id = ? AND user_id = ?',
      [storeId, decoded.userId]
    );

    if (!Array.isArray(storeCheck) || storeCheck.length === 0) {
      return NextResponse.json({ error: 'Store not found or access denied' }, { status: 403 });
    }

    // Get the product with category information
    const productQuery = `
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
      WHERE p.id = ? AND p.store_id = ? AND p.is_active = TRUE
    `;
    
    const product = await query(productQuery, [productId, storeId]);

    if (!Array.isArray(product) || product.length === 0) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      product: product[0]
    });

  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    );
  }
}

// PUT /api/admin/products/[id] - Update a product
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const token = request.cookies.get('auth-token')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const resolvedParams = await params;
    const productId = resolvedParams.id;
    const body = await request.json();
    const {
      storeId,
      name,
      description,
      price,
      image,
      categoryId,
      inStock,
      stockQuantity,
      sku,
      weight,
      dimensions
    } = body;

    if (!storeId) {
      return NextResponse.json({ error: 'Store ID is required' }, { status: 400 });
    }

    // Verify user owns the store
    const storeCheck = await query(
      'SELECT id FROM stores WHERE id = ? AND user_id = ?',
      [storeId, decoded.userId]
    );

    if (!Array.isArray(storeCheck) || storeCheck.length === 0) {
      return NextResponse.json({ error: 'Store not found or access denied' }, { status: 403 });
    }

    // Check if product exists and belongs to the store
    const existingProduct = await query(
      'SELECT id FROM products WHERE id = ? AND store_id = ? AND is_active = TRUE',
      [productId, storeId]
    );

    if (!Array.isArray(existingProduct) || existingProduct.length === 0) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    // Build update query dynamically
    const updateFields: string[] = [];
    const updateValues: any[] = [];

    if (name !== undefined) {
      updateFields.push('name = ?');
      updateValues.push(name);
    }
    if (description !== undefined) {
      updateFields.push('description = ?');
      updateValues.push(description);
    }
    if (price !== undefined) {
      updateFields.push('price = ?');
      updateValues.push(price);
    }
    if (image !== undefined) {
      updateFields.push('image = ?');
      updateValues.push(image);
    }
    if (categoryId !== undefined) {
      updateFields.push('category_id = ?');
      updateValues.push(categoryId);
    }
    if (inStock !== undefined) {
      updateFields.push('in_stock = ?');
      updateValues.push(inStock);
    }
    if (stockQuantity !== undefined) {
      updateFields.push('stock_quantity = ?');
      updateValues.push(stockQuantity);
    }
    if (sku !== undefined) {
      updateFields.push('sku = ?');
      updateValues.push(sku);
    }
    if (weight !== undefined) {
      updateFields.push('weight = ?');
      updateValues.push(weight);
    }
    if (dimensions !== undefined) {
      updateFields.push('dimensions = ?');
      updateValues.push(dimensions);
    }

    if (updateFields.length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
    }

    // Add updated_at field
    updateFields.push('updated_at = CURRENT_TIMESTAMP');
    updateValues.push(productId);

    const updateQuery = `
      UPDATE products 
      SET ${updateFields.join(', ')}
      WHERE id = ?
    `;

    await query(updateQuery, updateValues);

    // Fetch the updated product with category information
    const updatedProduct = await query(`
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
    `, [productId]);

    return NextResponse.json({
      success: true,
      message: 'Product updated successfully',
      product: Array.isArray(updatedProduct) ? updatedProduct[0] : null
    });

  } catch (error) {
    console.error('Error updating product:', error);
    return NextResponse.json(
      { error: 'Failed to update product' },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/products/[id] - Delete a product (soft delete)
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const token = request.cookies.get('auth-token')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const resolvedParams = await params;
    const productId = resolvedParams.id;
    const { searchParams } = new URL(request.url);
    const storeId = searchParams.get('storeId');

    if (!storeId) {
      return NextResponse.json({ error: 'Store ID is required' }, { status: 400 });
    }

    // Verify user owns the store
    const storeCheck = await query(
      'SELECT id FROM stores WHERE id = ? AND user_id = ?',
      [storeId, decoded.userId]
    );

    if (!Array.isArray(storeCheck) || storeCheck.length === 0) {
      return NextResponse.json({ error: 'Store not found or access denied' }, { status: 403 });
    }

    // Check if product exists and belongs to the store
    const existingProduct = await query(
      'SELECT id FROM products WHERE id = ? AND store_id = ? AND is_active = TRUE',
      [productId, storeId]
    );

    if (!Array.isArray(existingProduct) || existingProduct.length === 0) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    // Soft delete the product
    await query(
      'UPDATE products SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [productId]
    );

    return NextResponse.json({
      success: true,
      message: 'Product deleted successfully'
    });

  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    );
  }
}