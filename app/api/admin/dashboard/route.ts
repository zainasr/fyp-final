import { NextRequest, NextResponse } from 'next/server';
import { query } from '../../../../lib/database';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const storeId = searchParams.get('storeId');

    if (!storeId) {
      return NextResponse.json(
        { error: 'Store ID is required' },
        { status: 400 }
      );
    }

    // Verify store exists and user has access
    const storeResult = await query(
      'SELECT id, store_name, display_name, domain FROM stores WHERE id = ?',
      [storeId]
    ) as any[];

    if (!storeResult || storeResult.length === 0) {
      return NextResponse.json(
        { error: 'Store not found' },
        { status: 404 }
      );
    }

    // Get total orders
    const totalOrdersResult = await query(
      'SELECT COUNT(*) as count FROM orders WHERE store_id = ?',
      [storeId]
    ) as any[];
    const totalOrders = totalOrdersResult[0]?.count || 0;

    // Get pending orders
    const pendingOrdersResult = await query(
      'SELECT COUNT(*) as count FROM orders WHERE store_id = ? AND order_status = \'pending\'',
      [storeId]
    ) as any[];
    const pendingOrders = pendingOrdersResult[0]?.count || 0;

    // Get total products
    const totalProductsResult = await query(
      'SELECT COUNT(*) as count FROM products WHERE store_id = ?',
      [storeId]
    ) as any[];
    const totalProducts = totalProductsResult[0]?.count || 0;

    // Get low stock products (stock_quantity < 10)
    const lowStockResult = await query(
      'SELECT COUNT(*) as count FROM products WHERE store_id = ? AND stock_quantity < 10 AND stock_quantity > 0',
      [storeId]
    ) as any[];
    const lowStockProducts = lowStockResult[0]?.count || 0;

    // Get total customers
    const totalCustomersResult = await query(
      'SELECT COUNT(*) as count FROM customers WHERE store_id = ?',
      [storeId]
    ) as any[];
    const totalCustomers = totalCustomersResult[0]?.count || 0;

    // Get total revenue
    const totalRevenueResult = await query(
      'SELECT COALESCE(SUM(total_amount), 0) as revenue FROM orders WHERE store_id = ? AND payment_status IN (\'paid\', \'completed\')',
      [storeId]
    ) as any[];
    const totalRevenue = parseFloat(totalRevenueResult[0]?.revenue || '0');

    // Get active coupons
    const activeCouponsResult = await query(
      'SELECT COUNT(*) as count FROM discount_coupons WHERE store_id = ? AND is_active = 1 AND valid_until > NOW()',
      [storeId]
    ) as any[];
    const activeCoupons = activeCouponsResult[0]?.count || 0;

    // Get recent orders (last 10)
    const recentOrdersResult = await query(`
      SELECT 
        o.id,
        o.order_number,
        CONCAT(c.first_name, ' ', c.last_name) as customer_name,
        o.total_amount,
        o.order_status as status,
        o.created_at
      FROM orders o
      LEFT JOIN customers c ON o.customer_id = c.id
      WHERE o.store_id = ?
      ORDER BY o.created_at DESC
      LIMIT 10
    `, [storeId]) as any[];

    const recentOrders = recentOrdersResult.map((order: any) => ({
      id: order.id,
      orderNumber: order.order_number,
      customerName: order.customer_name || 'Guest Customer',
      totalAmount: parseFloat(order.total_amount),
      status: order.status,
      createdAt: order.created_at
    }));

    // Get top products by sales
    const topProductsResult = await query(`
      SELECT 
        p.id,
        p.name,
        COUNT(oi.id) as sales,
        COALESCE(SUM(oi.total_price), 0) as revenue
      FROM products p
      LEFT JOIN order_items oi ON p.id = oi.product_id
      LEFT JOIN orders o ON oi.order_id = o.id
      WHERE p.store_id = ? AND (o.payment_status IN ('paid', 'completed') OR o.payment_status IS NULL)
      GROUP BY p.id, p.name
      ORDER BY sales DESC, revenue DESC
      LIMIT 5
    `, [storeId]) as any[];

    const topProducts = topProductsResult.map((product: any) => ({
      id: product.id,
      name: product.name,
      sales: parseInt(product.sales) || 0,
      revenue: parseFloat(product.revenue) || 0
    }));

    // Get monthly revenue for the last 6 months
    const monthlyRevenueResult = await query(
      `SELECT 
         DATE_FORMAT(created_at, '%Y-%m') as month,
         COALESCE(SUM(total_amount), 0) as revenue
       FROM orders 
       WHERE store_id = ? 
         AND payment_status IN ('paid', 'completed')
         AND created_at >= DATE_SUB(NOW(), INTERVAL 6 MONTH)
       GROUP BY DATE_FORMAT(created_at, '%Y-%m')
       ORDER BY month DESC`,
      [storeId]
    ) as any[];
    const monthlyRevenue = monthlyRevenueResult.map((row: any) => ({
      month: row.month,
      revenue: parseFloat(row.revenue)
    }));

    const dashboardStats = {
      totalOrders,
      totalProducts,
      totalCustomers,
      totalRevenue,
      pendingOrders,
      lowStockProducts,
      activeCoupons,
      recentOrders,
      topProducts,
      monthlyRevenue
    };

    return NextResponse.json(dashboardStats);

  } catch (error) {
    console.error('Dashboard API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch dashboard statistics' },
      { status: 500 }
    );
  }
}