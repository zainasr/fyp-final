export interface Category {
  id: string;
  name: string;
  image: string;
  description: string;
}

export const categories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop',
    description: 'Latest gadgets and electronic devices'
  },
  {
    id: '2',
    name: 'Clothing',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop',
    description: 'Fashion and apparel for all occasions'
  },
  {
    id: '3',
    name: 'Sports & Fitness',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
    description: 'Equipment and gear for active lifestyle'
  },
  {
    id: '4',
    name: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
    description: 'Everything for your home and garden'
  },
  {
    id: '5',
    name: 'Books',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop',
    description: 'Books and educational materials'
  },
  {
    id: '6',
    name: 'Food & Beverage',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=400&fit=crop',
    description: 'Delicious food and refreshing beverages'
  },
  {
    id: '7',
    name: 'Beauty & Health',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop',
    description: 'Beauty products and health essentials'
  },
  {
    id: '8',
    name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    description: 'Stylish accessories and add-ons'
  }
];

export const getCategoryById = (id: string): Category | undefined => {
  return categories.find(category => category.id === id);
};

export const getCategoryByName = (name: string): Category | undefined => {
  return categories.find(category => category.name.toLowerCase() === name.toLowerCase());
};

export const getCategoryImage = (categoryName: string): string => {
  const category = getCategoryByName(categoryName);
  return category ? category.image : 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop';
};