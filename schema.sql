-- Database schema for the store builder application

-- Users table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email)
);

-- Stores table
CREATE TABLE stores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  store_name VARCHAR(255) UNIQUE NOT NULL,
  display_name VARCHAR(255) NOT NULL,
  description TEXT,
  theme_version INT DEFAULT 1,
  domain VARCHAR(255),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_store_name (store_name),
  INDEX idx_theme_version (theme_version),
  INDEX idx_is_active (is_active)
);

-- Store themes table
CREATE TABLE store_themes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  theme_version INT DEFAULT 1,
  theme_data JSON NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  INDEX idx_store_id (store_id),
  INDEX idx_theme_version (theme_version),
  INDEX idx_is_active (is_active)
);

-- User sessions table
CREATE TABLE user_sessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  session_token VARCHAR(255) UNIQUE NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_session_token (session_token),
  INDEX idx_expires_at (expires_at)
);

-- Categories table
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  category_id VARCHAR(50) NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  image VARCHAR(500),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  UNIQUE KEY unique_category_per_store (store_id, category_id),
  INDEX idx_store_id (store_id),
  INDEX idx_category_id (category_id),
  INDEX idx_is_active (is_active)
);

-- Products table
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  product_id VARCHAR(50) NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image VARCHAR(500),
  category_id INT,
  in_stock BOOLEAN DEFAULT TRUE,
  stock_quantity INT DEFAULT 0,
  sku VARCHAR(100),
  weight DECIMAL(8, 2),
  dimensions VARCHAR(100),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  UNIQUE KEY unique_product_per_store (store_id, product_id),
  INDEX idx_store_id (store_id),
  INDEX idx_product_id (product_id),
  INDEX idx_category_id (category_id),
  INDEX idx_price (price),
  INDEX idx_in_stock (in_stock),
  INDEX idx_sku (sku),
  INDEX idx_is_active (is_active)
);

-- Customers table
CREATE TABLE customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  customer_id VARCHAR(50) NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone_number VARCHAR(20),
  alternative_phone VARCHAR(20),
  date_of_birth DATE,
  gender ENUM('male', 'female', 'other'),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  UNIQUE KEY unique_customer_per_store (store_id, customer_id),
  UNIQUE KEY unique_email_per_store (store_id, email),
  INDEX idx_store_id (store_id),
  INDEX idx_customer_id (customer_id),
  INDEX idx_email (email),
  INDEX idx_phone (phone_number),
  INDEX idx_is_active (is_active)
);

-- Customer addresses table
CREATE TABLE customer_addresses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  address_type ENUM('billing', 'shipping', 'both') DEFAULT 'both',
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  company VARCHAR(255),
  address_line_1 VARCHAR(255) NOT NULL,
  address_line_2 VARCHAR(255),
  city VARCHAR(100) NOT NULL,
  state_province VARCHAR(100) NOT NULL,
  postal_code VARCHAR(20) NOT NULL,
  country VARCHAR(100) NOT NULL,
  phone_number VARCHAR(20),
  is_default BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
  INDEX idx_customer_id (customer_id),
  INDEX idx_address_type (address_type),
  INDEX idx_is_default (is_default),
  INDEX idx_is_active (is_active)
);

-- Discount coupons table
CREATE TABLE discount_coupons (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  coupon_code VARCHAR(50) NOT NULL,
  coupon_name VARCHAR(255) NOT NULL,
  description TEXT,
  discount_type ENUM('percentage', 'fixed_amount', 'free_shipping') NOT NULL,
  discount_value DECIMAL(10, 2) NOT NULL,
  minimum_order_amount DECIMAL(10, 2) DEFAULT 0,
  maximum_discount_amount DECIMAL(10, 2),
  usage_limit INT,
  usage_count INT DEFAULT 0,
  usage_limit_per_customer INT DEFAULT 1,
  valid_from TIMESTAMP NOT NULL,
  valid_until TIMESTAMP NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  UNIQUE KEY unique_coupon_per_store (store_id, coupon_code),
  INDEX idx_store_id (store_id),
  INDEX idx_coupon_code (coupon_code),
  INDEX idx_valid_from (valid_from),
  INDEX idx_valid_until (valid_until),
  INDEX idx_is_active (is_active)
);

-- Orders table
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  order_number VARCHAR(50) NOT NULL,
  customer_id INT NOT NULL,
  order_status ENUM('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded') DEFAULT 'pending',
  payment_status ENUM('pending', 'paid', 'failed', 'refunded', 'partially_refunded') DEFAULT 'pending',
  subtotal DECIMAL(10, 2) NOT NULL,
  tax_amount DECIMAL(10, 2) DEFAULT 0,
  shipping_amount DECIMAL(10, 2) DEFAULT 0,
  discount_amount DECIMAL(10, 2) DEFAULT 0,
  total_amount DECIMAL(10, 2) NOT NULL,
  coupon_id INT,
  currency VARCHAR(3) DEFAULT 'USD',
  notes TEXT,
  billing_address_id INT,
  shipping_address_id INT,
  shipped_at TIMESTAMP NULL,
  delivered_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
  FOREIGN KEY (coupon_id) REFERENCES discount_coupons(id) ON DELETE SET NULL,
  FOREIGN KEY (billing_address_id) REFERENCES customer_addresses(id) ON DELETE SET NULL,
  FOREIGN KEY (shipping_address_id) REFERENCES customer_addresses(id) ON DELETE SET NULL,
  UNIQUE KEY unique_order_per_store (store_id, order_number),
  INDEX idx_store_id (store_id),
  INDEX idx_customer_id (customer_id),
  INDEX idx_order_number (order_number),
  INDEX idx_order_status (order_status),
  INDEX idx_payment_status (payment_status),
  INDEX idx_created_at (created_at)
);

-- Order items table
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  product_sku VARCHAR(100),
  quantity INT NOT NULL,
  unit_price DECIMAL(10, 2) NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  INDEX idx_order_id (order_id),
  INDEX idx_product_id (product_id)
);

-- Coupon usage tracking table
CREATE TABLE coupon_usage (
  id INT AUTO_INCREMENT PRIMARY KEY,
  coupon_id INT NOT NULL,
  customer_id INT NOT NULL,
  order_id INT NOT NULL,
  discount_amount DECIMAL(10, 2) NOT NULL,
  used_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (coupon_id) REFERENCES discount_coupons(id) ON DELETE CASCADE,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  UNIQUE KEY unique_coupon_order (coupon_id, order_id),
  INDEX idx_coupon_id (coupon_id),
  INDEX idx_customer_id (customer_id),
  INDEX idx_order_id (order_id),
  INDEX idx_used_at (used_at)
);

-- Payment gateways table
CREATE TABLE payment_gateways (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  gateway_name VARCHAR(100) NOT NULL,
  gateway_type ENUM('square', 'stripe', 'paypal', 'razorpay', 'other') NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  is_configured BOOLEAN DEFAULT FALSE,
  configuration JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  UNIQUE KEY unique_gateway_per_store (store_id, gateway_type),
  INDEX idx_store_id (store_id),
  INDEX idx_gateway_type (gateway_type),
  INDEX idx_is_active (is_active),
  INDEX idx_is_configured (is_configured)
);

-- Square payment gateway configurations
CREATE TABLE square_configurations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  payment_gateway_id INT NOT NULL,
  square_application_id VARCHAR(255) NOT NULL,
  square_access_token VARCHAR(500) NOT NULL,
  square_location_id VARCHAR(255) NOT NULL,
  square_environment ENUM('sandbox', 'production') DEFAULT 'sandbox',
  webhook_signature_key VARCHAR(255),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  FOREIGN KEY (payment_gateway_id) REFERENCES payment_gateways(id) ON DELETE CASCADE,
  UNIQUE KEY unique_square_per_store (store_id),
  INDEX idx_store_id (store_id),
  INDEX idx_payment_gateway_id (payment_gateway_id),
  INDEX idx_square_environment (square_environment),
  INDEX idx_is_active (is_active)
);

-- Payment methods table (enhanced)
CREATE TABLE payment_methods (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  payment_gateway_id INT,
  method_name VARCHAR(100) NOT NULL,
  method_type ENUM('credit_card', 'debit_card', 'google_pay', 'apple_pay', 'paypal', 'bank_transfer', 'cash_on_delivery', 'wallet', 'ach', 'gift_card') NOT NULL,
  gateway_method_id VARCHAR(100),
  is_active BOOLEAN DEFAULT TRUE,
  requires_gateway BOOLEAN DEFAULT FALSE,
  display_order INT DEFAULT 0,
  minimum_amount DECIMAL(10, 2) DEFAULT 0,
  maximum_amount DECIMAL(10, 2),
  processing_fee_percentage DECIMAL(5, 4) DEFAULT 0,
  processing_fee_fixed DECIMAL(10, 2) DEFAULT 0,
  configuration JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  FOREIGN KEY (payment_gateway_id) REFERENCES payment_gateways(id) ON DELETE SET NULL,
  INDEX idx_store_id (store_id),
  INDEX idx_payment_gateway_id (payment_gateway_id),
  INDEX idx_method_type (method_type),
  INDEX idx_is_active (is_active),
  INDEX idx_requires_gateway (requires_gateway),
  INDEX idx_display_order (display_order)
);

-- Order payments table (enhanced for Square and other gateways)
CREATE TABLE order_payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  payment_method_id INT NOT NULL,
  payment_gateway_id INT,
  transaction_id VARCHAR(255),
  gateway_transaction_id VARCHAR(255),
  square_payment_id VARCHAR(255),
  amount DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  payment_status ENUM('pending', 'authorized', 'captured', 'completed', 'failed', 'cancelled', 'refunded', 'partially_refunded') DEFAULT 'pending',
  gateway_status VARCHAR(100),
  processing_fee DECIMAL(10, 2) DEFAULT 0,
  net_amount DECIMAL(10, 2),
  gateway_response JSON,
  failure_reason TEXT,
  receipt_url VARCHAR(500),
  processed_at TIMESTAMP NULL,
  authorized_at TIMESTAMP NULL,
  captured_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (payment_method_id) REFERENCES payment_methods(id) ON DELETE CASCADE,
  FOREIGN KEY (payment_gateway_id) REFERENCES payment_gateways(id) ON DELETE SET NULL,
  INDEX idx_order_id (order_id),
  INDEX idx_payment_method_id (payment_method_id),
  INDEX idx_payment_gateway_id (payment_gateway_id),
  INDEX idx_transaction_id (transaction_id),
  INDEX idx_gateway_transaction_id (gateway_transaction_id),
  INDEX idx_square_payment_id (square_payment_id),
  INDEX idx_payment_status (payment_status),
  INDEX idx_gateway_status (gateway_status),
  INDEX idx_processed_at (processed_at)
);

-- Payment webhooks table for handling gateway notifications
CREATE TABLE payment_webhooks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  payment_gateway_id INT NOT NULL,
  webhook_id VARCHAR(255),
  event_type VARCHAR(100) NOT NULL,
  event_data JSON NOT NULL,
  signature VARCHAR(500),
  is_processed BOOLEAN DEFAULT FALSE,
  processing_status ENUM('pending', 'processed', 'failed', 'ignored') DEFAULT 'pending',
  processing_error TEXT,
  related_payment_id INT,
  related_order_id INT,
  received_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  processed_at TIMESTAMP NULL,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  FOREIGN KEY (payment_gateway_id) REFERENCES payment_gateways(id) ON DELETE CASCADE,
  FOREIGN KEY (related_payment_id) REFERENCES order_payments(id) ON DELETE SET NULL,
  FOREIGN KEY (related_order_id) REFERENCES orders(id) ON DELETE SET NULL,
  INDEX idx_store_id (store_id),
  INDEX idx_payment_gateway_id (payment_gateway_id),
  INDEX idx_webhook_id (webhook_id),
  INDEX idx_event_type (event_type),
  INDEX idx_is_processed (is_processed),
  INDEX idx_processing_status (processing_status),
  INDEX idx_received_at (received_at)
);

-- Payment refunds table
CREATE TABLE payment_refunds (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_payment_id INT NOT NULL,
  refund_amount DECIMAL(10, 2) NOT NULL,
  refund_reason TEXT,
  gateway_refund_id VARCHAR(255),
  refund_status ENUM('pending', 'completed', 'failed', 'cancelled') DEFAULT 'pending',
  gateway_response JSON,
  processed_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (order_payment_id) REFERENCES order_payments(id) ON DELETE CASCADE,
  INDEX idx_order_payment_id (order_payment_id),
  INDEX idx_gateway_refund_id (gateway_refund_id),
  INDEX idx_refund_status (refund_status),
  INDEX idx_processed_at (processed_at)
);

-- Shipping methods table
CREATE TABLE shipping_methods (
  id INT AUTO_INCREMENT PRIMARY KEY,
  store_id INT NOT NULL,
  method_name VARCHAR(100) NOT NULL,
  description TEXT,
  base_cost DECIMAL(10, 2) NOT NULL,
  cost_per_kg DECIMAL(10, 2) DEFAULT 0,
  free_shipping_threshold DECIMAL(10, 2),
  estimated_delivery_days INT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE,
  INDEX idx_store_id (store_id),
  INDEX idx_is_active (is_active)
);

-- Order shipping table
CREATE TABLE order_shipping (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  shipping_method_id INT NOT NULL,
  tracking_number VARCHAR(255),
  carrier VARCHAR(100),
  shipping_cost DECIMAL(10, 2) NOT NULL,
  estimated_delivery_date DATE,
  actual_delivery_date DATE,
  shipping_status ENUM('pending', 'processing', 'shipped', 'in_transit', 'delivered', 'returned') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (shipping_method_id) REFERENCES shipping_methods(id) ON DELETE CASCADE,
  INDEX idx_order_id (order_id),
  INDEX idx_shipping_method_id (shipping_method_id),
  INDEX idx_tracking_number (tracking_number),
  INDEX idx_shipping_status (shipping_status)
);

-- Product reviews table
CREATE TABLE product_reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  customer_id INT NOT NULL,
  order_id INT,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_title VARCHAR(255),
  review_text TEXT,
  is_verified_purchase BOOLEAN DEFAULT FALSE,
  is_approved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE SET NULL,
  INDEX idx_product_id (product_id),
  INDEX idx_customer_id (customer_id),
  INDEX idx_rating (rating),
  INDEX idx_is_approved (is_approved),
  INDEX idx_created_at (created_at)
);

-- Inventory tracking table
CREATE TABLE inventory_transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  transaction_type ENUM('stock_in', 'stock_out', 'adjustment', 'return') NOT NULL,
  quantity_change INT NOT NULL,
  quantity_before INT NOT NULL,
  quantity_after INT NOT NULL,
  reference_type ENUM('order', 'manual', 'return', 'damage') NOT NULL,
  reference_id INT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  INDEX idx_product_id (product_id),
  INDEX idx_transaction_type (transaction_type),
  INDEX idx_reference_type (reference_type),
  INDEX idx_created_at (created_at)
);