-- E-Commerce Products Table Schema

-- Drop tables if exists (for clean setup)
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;

-- Create products table
CREATE TABLE products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    price REAL NOT NULL,
    imageUrl TEXT NOT NULL,
    category TEXT NOT NULL,
    available INTEGER NOT NULL CHECK (available IN (0, 1)),
    createdAt TEXT NOT NULL,
    updatedAt TEXT NOT NULL
);

-- Create orders table
CREATE TABLE orders (
    id TEXT PRIMARY KEY,
    productId TEXT NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    totalPrice REAL NOT NULL CHECK (totalPrice >= 0),
    orderDate TEXT NOT NULL,
    createdAt TEXT NOT NULL,
    FOREIGN KEY (productId) REFERENCES products(id)
);
