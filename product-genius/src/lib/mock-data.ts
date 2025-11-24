/**
 * Product type definition matching the ERD schema.
 * Represents an e-commerce product with all required fields.
 */
export interface Product {
  /** Unique identifier (UUID format) */
  id: string;
  /** Product name */
  name: string;
  /** Detailed product description */
  description: string;
  /** Product price in decimal format */
  price: number;
  /** URL to product image */
  imageUrl: string;
  /** Product category */
  category: string;
  /** Availability status */
  available: boolean;
  /** Creation timestamp (ISO 8601 format) */
  createdAt: string;
  /** Last update timestamp (ISO 8601 format) */
  updatedAt: string;
}

/**
 * Mock product data array containing 5 realistic e-commerce products.
 * All products strictly match the Product schema defined in the ERD.
 */
export const product: Product[] = [
  {
    id: "550e8400-e29b-41d4-a716-446655440000",
    name: "Wireless Bluetooth Headphones",
    description: "Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound quality. Features comfortable memory foam ear cushions and foldable design for easy portability.",
    price: 199.99,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    category: "Electronics",
    available: true,
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-20T14:22:00Z",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440001",
    name: "Organic Cotton T-Shirt",
    description: "Soft, breathable 100% organic cotton t-shirt. Ethically sourced and sustainably manufactured. Available in multiple colors with a relaxed fit that's perfect for everyday wear.",
    price: 29.99,
    imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
    category: "Clothing",
    available: true,
    createdAt: "2024-01-10T08:15:00Z",
    updatedAt: "2024-01-18T09:45:00Z",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440002",
    name: "Stainless Steel Water Bottle",
    description: "Double-wall insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12 hours. Leak-proof lid, BPA-free, and dishwasher safe. Perfect for outdoor adventures and daily hydration.",
    price: 34.95,
    imageUrl: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800",
    category: "Accessories",
    available: true,
    createdAt: "2024-01-12T11:20:00Z",
    updatedAt: "2024-01-19T16:30:00Z",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440003",
    name: "Smart Fitness Watch",
    description: "Advanced fitness tracking watch with heart rate monitor, GPS, sleep tracking, and 50+ workout modes. Water-resistant up to 50 meters with a vibrant AMOLED display and 7-day battery life.",
    price: 249.00,
    imageUrl: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=800",
    category: "Electronics",
    available: false,
    createdAt: "2024-01-08T13:45:00Z",
    updatedAt: "2024-01-21T10:15:00Z",
  },
  {
    id: "550e8400-e29b-41d4-a716-446655440004",
    name: "Leather Crossbody Bag",
    description: "Handcrafted genuine leather crossbody bag with adjustable strap. Features multiple interior pockets, magnetic closure, and timeless design. Perfect for everyday essentials and special occasions.",
    price: 89.50,
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
    category: "Accessories",
    available: true,
    createdAt: "2024-01-14T09:00:00Z",
    updatedAt: "2024-01-17T11:20:00Z",
  },
];

