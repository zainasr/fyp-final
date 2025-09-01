// Order-related type definitions for improved type safety

export interface Order {
  id: number;
  order_number: string;
  store_id: number;
  customer_id: number;
  order_status: OrderStatus;
  payment_status: PaymentStatus;
  subtotal: number;
  tax_amount: number;
  shipping_amount: number;
  discount_amount: number;
  total_amount: number;
  currency: string;
  notes?: string;
  billing_address_id?: number;
  shipping_address_id?: number;
  created_at: string;
  updated_at: string;
}

export interface OrderWithDetails extends Order {
  customer_name: string;
  email: string;
  phone_number?: string;
  items: OrderItem[];
  item_count: number;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  product_sku?: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  created_at: string;
  updated_at: string;
}

export interface CreateOrderRequest {
  customer_id: number;
  order_items: CreateOrderItemRequest[];
  subtotal: number;
  tax_amount?: number;
  shipping_amount?: number;
  discount_amount?: number;
  total_amount: number;
  notes?: string;
  billing_address_id?: number;
  shipping_address_id?: number;
}

export interface CreateOrderItemRequest {
  product_id: number;
  product_name: string;
  product_sku?: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface UpdateOrderRequest {
  order_status?: OrderStatus;
  payment_status?: PaymentStatus;
  notes?: string;
}

export interface OrdersListResponse {
  success: boolean;
  orders: OrderWithDetails[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface OrderResponse {
  success: boolean;
  order: OrderWithDetails;
}

export interface CreateOrderResponse {
  success: boolean;
  message: string;
  order: {
    id: number;
    order_number: string;
    order_status: OrderStatus;
    payment_status: PaymentStatus;
  };
}

export interface ConfirmOrderResponse {
  success: boolean;
  message: string;
  order: {
    id: number;
    order_number: string;
    order_status: OrderStatus;
    email_sent: boolean;
  };
}

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export type PaymentStatus = 
  | 'pending'
  | 'paid'
  | 'failed'
  | 'refunded'
  | 'partially_refunded';

export interface OrderFilters {
  search?: string;
  status?: OrderStatus | 'all';
  payment_status?: PaymentStatus | 'all';
  page?: number;
  limit?: number;
}

export interface OrderValidationError {
  field: string;
  message: string;
}

export interface ApiError {
  error: string;
  details?: string;
  validation_errors?: OrderValidationError[];
}

// Utility type for API responses
export type ApiResponse<T> = 
  | (T & { success: true })
  | (ApiError & { success: false });