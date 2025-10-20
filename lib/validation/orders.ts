// Order validation utilities for improved error handling and type safety

import { 
  CreateOrderRequest, 
  CreateOrderItemRequest, 
  UpdateOrderRequest, 
  OrderStatus, 
  PaymentStatus,
  OrderValidationError as OrderValidationErrorType 
} from '@/types/orders';

export class OrderValidationError extends Error {
  public validationErrors: OrderValidationErrorType[];

  constructor(errors: OrderValidationErrorType[]) {
    super('Validation failed');
    this.name = 'OrderValidationError';
    this.validationErrors = errors;
  }
}

export function validateCreateOrderRequest(data: any): CreateOrderRequest {
  const errors: OrderValidationErrorType[] = [];

  // Validate customer_id
  if (!data.customer_id || typeof data.customer_id !== 'number' || data.customer_id <= 0) {
    errors.push({
      field: 'customer_id',
      message: 'Customer ID is required and must be a positive number'
    });
  }

  // Validate order_items
  if (!data.order_items || !Array.isArray(data.order_items) || data.order_items.length === 0) {
    errors.push({
      field: 'order_items',
      message: 'Order items are required and must be a non-empty array'
    });
  } else {
    data.order_items.forEach((item: any, index: number) => {
      const itemErrors = validateOrderItem(item, index);
      errors.push(...itemErrors);
    });
  }

  // Validate monetary amounts
  if (typeof data.subtotal !== 'number' || data.subtotal < 0) {
    errors.push({
      field: 'subtotal',
      message: 'Subtotal must be a non-negative number'
    });
  }

  if (typeof data.total_amount !== 'number' || data.total_amount < 0) {
    errors.push({
      field: 'total_amount',
      message: 'Total amount must be a non-negative number'
    });
  }

  // Validate optional monetary amounts
  if (data.tax_amount !== undefined && (typeof data.tax_amount !== 'number' || data.tax_amount < 0)) {
    errors.push({
      field: 'tax_amount',
      message: 'Tax amount must be a non-negative number'
    });
  }

  if (data.shipping_amount !== undefined && (typeof data.shipping_amount !== 'number' || data.shipping_amount < 0)) {
    errors.push({
      field: 'shipping_amount',
      message: 'Shipping amount must be a non-negative number'
    });
  }

  if (data.discount_amount !== undefined && (typeof data.discount_amount !== 'number' || data.discount_amount < 0)) {
    errors.push({
      field: 'discount_amount',
      message: 'Discount amount must be a non-negative number'
    });
  }

  // Validate notes length
  if (data.notes && typeof data.notes === 'string' && data.notes.length > 1000) {
    errors.push({
      field: 'notes',
      message: 'Notes must be less than 1000 characters'
    });
  }

  if (errors.length > 0) {
    throw new OrderValidationError(errors);
  }

  return {
    customer_id: data.customer_id,
    order_items: data.order_items,
    subtotal: data.subtotal,
    tax_amount: data.tax_amount || 0,
    shipping_amount: data.shipping_amount || 0,
    discount_amount: data.discount_amount || 0,
    total_amount: data.total_amount,
    notes: data.notes || '',
    billing_address_id: data.billing_address_id,
    shipping_address_id: data.shipping_address_id
  };
}

function validateOrderItem(item: any, index: number): OrderValidationErrorType[] {
  const errors: OrderValidationErrorType[] = [];
  const fieldPrefix = `order_items[${index}]`;

  if (!item.product_id || typeof item.product_id !== 'number' || item.product_id <= 0) {
    errors.push({
      field: `${fieldPrefix}.product_id`,
      message: 'Product ID is required and must be a positive number'
    });
  }

  if (!item.product_name || typeof item.product_name !== 'string' || item.product_name.trim().length === 0) {
    errors.push({
      field: `${fieldPrefix}.product_name`,
      message: 'Product name is required and must be a non-empty string'
    });
  }

  if (!item.quantity || typeof item.quantity !== 'number' || item.quantity <= 0) {
    errors.push({
      field: `${fieldPrefix}.quantity`,
      message: 'Quantity is required and must be a positive number'
    });
  }

  if (typeof item.unit_price !== 'number' || item.unit_price < 0) {
    errors.push({
      field: `${fieldPrefix}.unit_price`,
      message: 'Unit price must be a non-negative number'
    });
  }

  if (typeof item.total_price !== 'number' || item.total_price < 0) {
    errors.push({
      field: `${fieldPrefix}.total_price`,
      message: 'Total price must be a non-negative number'
    });
  }

  // Validate that total_price matches quantity * unit_price (with small tolerance for floating point)
  if (item.quantity && item.unit_price && item.total_price) {
    const expectedTotal = item.quantity * item.unit_price;
    const tolerance = 0.01; // 1 cent tolerance
    if (Math.abs(item.total_price - expectedTotal) > tolerance) {
      errors.push({
        field: `${fieldPrefix}.total_price`,
        message: 'Total price must equal quantity × unit price'
      });
    }
  }

  return errors;
}

export function validateUpdateOrderRequest(data: any): UpdateOrderRequest {
  const errors: OrderValidationErrorType[] = [];

  // Validate order_status if provided
  if (data.order_status !== undefined) {
    if (!isValidOrderStatus(data.order_status)) {
      errors.push({
        field: 'order_status',
        message: 'Invalid order status. Must be one of: pending, confirmed, processing, shipped, delivered, cancelled, refunded'
      });
    }
  }

  // Validate payment_status if provided
  if (data.payment_status !== undefined) {
    if (!isValidPaymentStatus(data.payment_status)) {
      errors.push({
        field: 'payment_status',
        message: 'Invalid payment status. Must be one of: pending, paid, failed, refunded, partially_refunded'
      });
    }
  }

  // Validate notes if provided
  if (data.notes !== undefined) {
    if (typeof data.notes !== 'string') {
      errors.push({
        field: 'notes',
        message: 'Notes must be a string'
      });
    } else if (data.notes.length > 1000) {
      errors.push({
        field: 'notes',
        message: 'Notes must be less than 1000 characters'
      });
    }
  }

  if (errors.length > 0) {
    throw new OrderValidationError(errors);
  }

  const result: UpdateOrderRequest = {};
  if (data.order_status !== undefined) result.order_status = data.order_status;
  if (data.payment_status !== undefined) result.payment_status = data.payment_status;
  if (data.notes !== undefined) result.notes = data.notes;

  return result;
}

function isValidOrderStatus(status: string): status is OrderStatus {
  const validStatuses: OrderStatus[] = [
    'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'
  ];
  return validStatuses.includes(status as OrderStatus);
}

function isValidPaymentStatus(status: string): status is PaymentStatus {
  const validStatuses: PaymentStatus[] = [
    'pending', 'paid', 'failed', 'refunded', 'partially_refunded'
  ];
  return validStatuses.includes(status as PaymentStatus);
}

export function validateStoreId(id: string): number {
  const storeId = Number(id);
  if (isNaN(storeId) || storeId <= 0) {
    throw new Error('Invalid store ID');
  }
  return storeId;
}

export function validateOrderId(id: string): number {
  const orderId = Number(id);
  if (isNaN(orderId) || orderId <= 0) {
    throw new Error('Invalid order ID');
  }
  return orderId;
}

export function validatePaginationParams(searchParams: URLSearchParams): {
  page: number;
  limit: number;
  offset: number;
} {
  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const limit = Math.min(100, Math.max(1, Number(searchParams.get('limit')) || 10)); // Max 100 items per page
  const offset = (page - 1) * limit;

  return { page, limit, offset };
}