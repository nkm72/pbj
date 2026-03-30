-- AURA Artisan Spreads
-- Order Management Database Schema

CREATE DATABASE IF NOT EXISTS aura_peanut_butter;
USE aura_peanut_butter;

-- Table for tracking orders
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id VARCHAR(20) NOT NULL UNIQUE,
    order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    customer_name VARCHAR(255),
    customer_email VARCHAR(255),
    shipping_address TEXT,
    total_amount DECIMAL(10, 2),
    payment_method VARCHAR(50),
    status ENUM('processing', 'dispatched', 'shipped', 'delivered') DEFAULT 'processing'
);

-- Table for individual ordered items
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_fk VARCHAR(20),
    product_name VARCHAR(255),
    quantity INT,
    price_per_unit DECIMAL(10, 2),
    FOREIGN KEY (order_fk) REFERENCES orders(order_id)
);

-- Sample Insert for testing
INSERT INTO orders (order_id, customer_name, customer_email, shipping_address, total_amount, payment_method) 
VALUES ('ORD-555123', 'John Doe', 'john@aura.com', 'Craft District, Mumbai', 1249.00, 'UPI / QR');
