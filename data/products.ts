import { Product } from '../types/styles';
import { categories } from './categories';

// Create a mapping from category name to category ID
const categoryNameToId: { [key: string]: string } = {};
categories.forEach(cat => {
  categoryNameToId[cat.name] = cat.id;
});

// Sample product data for the e-commerce website
export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    category: 'Electronics',
    category_id: parseInt(categoryNameToId['Electronics']),
    inStock: true
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    description: 'Advanced fitness tracking with heart rate monitor, GPS, and waterproof design.',
    category: 'Electronics',
    category_id: parseInt(categoryNameToId['Electronics']),
    inStock: true
  },
  {
    id: '3',
    name: 'Organic Cotton T-Shirt',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    description: 'Comfortable and sustainable organic cotton t-shirt in various colors.',
    category: 'Clothing',
    category_id: parseInt(categoryNameToId['Clothing']),
    inStock: true
  },
  {
    id: '4',
    name: 'Premium Coffee Beans',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop',
    description: 'Single-origin arabica coffee beans, freshly roasted for the perfect cup.',
    category: 'Food & Beverage',
    category_id: parseInt(categoryNameToId['Food & Beverage']),
    inStock: true
  },
  {
    id: '5',
    name: 'Leather Laptop Bag',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    description: 'Handcrafted genuine leather laptop bag with multiple compartments.',
    category: 'Accessories',
    category_id: parseInt(categoryNameToId['Accessories']),
    inStock: true
  },
  {
    id: '6',
    name: 'Wireless Phone Charger',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices.',
    category: 'Electronics',
    category_id: parseInt(categoryNameToId['Electronics']),
    inStock: true
  },
  {
    id: '7',
    name: 'Yoga Mat Premium',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
    description: 'Non-slip premium yoga mat with extra cushioning and carrying strap.',
    category: 'Sports & Fitness',
    category_id: parseInt(categoryNameToId['Sports & Fitness']),
    inStock: true
  },
  {
    id: '8',
    name: 'Stainless Steel Water Bottle',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop',
    description: 'Insulated stainless steel water bottle keeps drinks cold for 24 hours.',
    category: 'Sports & Fitness',
    category_id: parseInt(categoryNameToId['Sports & Fitness']),
    inStock: true
  },
  {
    id: '9',
    name: 'Bluetooth Speaker',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    description: 'Portable Bluetooth speaker with 360-degree sound and waterproof design.',
    category: 'Electronics',
    category_id: parseInt(categoryNameToId['Electronics']),
    inStock: false
  },
  {
    id: '10',
    name: 'Ceramic Plant Pot',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=400&fit=crop',
    description: 'Handmade ceramic plant pot with drainage hole and saucer included.',
    category: 'Home & Garden',
    category_id: parseInt(categoryNameToId['Home & Garden']),
    inStock: true
  },
  {
    id: '11',
    name: 'Gaming Mouse',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop',
    description: 'High-precision gaming mouse with RGB lighting and programmable buttons.',
    category: 'Electronics',
    category_id: parseInt(categoryNameToId['Electronics']),
    inStock: true
  },
  {
    id: '12',
    name: 'Scented Candle Set',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1602874801006-7ad0b3e9c0a1?w=400&h=400&fit=crop',
    description: 'Set of 3 natural soy wax candles with relaxing lavender, vanilla, and eucalyptus scents.',
    category: 'Home & Garden',
    category_id: parseInt(categoryNameToId['Home & Garden']),
    inStock: true
  }
];

// Get products by category (supports both category name and category ID)
export function getProductsByCategory(category: string | number): Product[] {
  if (typeof category === 'number') {
    return products.filter(product => product.category_id === category);
  }
  return products.filter(product => product.category === category);
}

// Get products by category ID specifically
export function getProductsByCategoryId(categoryId: number): Product[] {
  return products.filter(product => product.category_id === categoryId);
}

// Get featured products (first 6 products)
export function getFeaturedProducts(): Product[] {
  return products.slice(0, 6);
}

// Get product by ID
export function getProductById(id: string): Product | undefined {
  return products.find(product => product.id === id);
}

// Get all unique categories
export function getCategories(): string[] {
  const categories = products.map(product => product.category);
  return Array.from(new Set(categories));
}

// Search products by name or description
export function searchProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(
    product =>
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery)
  );
}