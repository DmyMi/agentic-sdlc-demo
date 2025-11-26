-- Seed data for products table
-- Run this after creating the table with schema.sql

INSERT INTO products (id, name, description, price, imageUrl, category, available, createdAt, updatedAt) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'Wireless Bluetooth Headphones', 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound quality. Features comfortable memory foam ear cushions and foldable design for easy portability.', 199.99, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800', 'Electronics', 1, '2024-01-15T10:30:00Z', '2024-01-20T14:22:00Z'),
('550e8400-e29b-41d4-a716-446655440001', 'Organic Cotton T-Shirt', 'Soft, breathable 100% organic cotton t-shirt. Ethically sourced and sustainably manufactured. Available in multiple colors with a relaxed fit that''s perfect for everyday wear.', 29.99, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800', 'Clothing', 1, '2024-01-10T08:15:00Z', '2024-01-18T09:45:00Z'),
('550e8400-e29b-41d4-a716-446655440002', 'Stainless Steel Water Bottle', 'Double-wall insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12 hours. Leak-proof lid, BPA-free, and dishwasher safe. Perfect for outdoor adventures and daily hydration.', 34.95, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800', 'Accessories', 1, '2024-01-12T11:20:00Z', '2024-01-19T16:30:00Z'),
('550e8400-e29b-41d4-a716-446655440003', 'Smart Fitness Watch', 'Advanced fitness tracking watch with heart rate monitor, GPS, sleep tracking, and 50+ workout modes. Water-resistant up to 50 meters with a vibrant AMOLED display and 7-day battery life.', 249.00, 'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=800', 'Electronics', 0, '2024-01-08T13:45:00Z', '2024-01-21T10:15:00Z'),
('550e8400-e29b-41d4-a716-446655440004', 'Leather Crossbody Bag', 'Handcrafted genuine leather crossbody bag with adjustable strap. Features multiple interior pockets, magnetic closure, and timeless design. Perfect for everyday essentials and special occasions.', 89.50, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800', 'Accessories', 1, '2024-01-14T09:00:00Z', '2024-01-17T11:20:00Z');

-- Seed data for orders table
-- Run this after creating the orders table with schema.sql

INSERT INTO orders (id, productId, quantity, totalPrice, orderDate, createdAt) VALUES
('660e8400-e29b-41d4-a716-446655440000', '550e8400-e29b-41d4-a716-446655440000', 2, 399.98, '2024-01-22T09:15:00Z', '2024-01-22T09:15:00Z'),
('660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 3, 89.97, '2024-01-22T10:30:00Z', '2024-01-22T10:30:00Z'),
('660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', 1, 34.95, '2024-01-22T11:45:00Z', '2024-01-22T11:45:00Z'),
('660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440000', 1, 199.99, '2024-01-23T14:20:00Z', '2024-01-23T14:20:00Z'),
('660e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', 2, 179.00, '2024-01-23T15:10:00Z', '2024-01-23T15:10:00Z'),
('660e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440003', 1, 249.00, '2024-01-24T08:30:00Z', '2024-01-24T08:30:00Z'),
('660e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440001', 5, 149.95, '2024-01-24T12:00:00Z', '2024-01-24T12:00:00Z'),
('660e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440002', 4, 139.80, '2024-01-25T10:15:00Z', '2024-01-25T10:15:00Z'),
('660e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440000', 1, 199.99, '2024-01-25T16:45:00Z', '2024-01-25T16:45:00Z'),
('660e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440004', 1, 89.50, '2024-01-26T09:20:00Z', '2024-01-26T09:20:00Z');

