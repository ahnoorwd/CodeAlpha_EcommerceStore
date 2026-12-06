require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

// Pictures live in frontend/assets/images/products/
// The name here must match the file name EXACTLY (including .jpg)
const img = (file) => `assets/images/products/${file}`;

const products = [
  { name: 'Wireless Headphones', description: 'Bluetooth over-ear headphones with 30-hour battery and soft ear cushions.', price: 2500, image: img('headphones.jpg'), category: 'Electronics', stock: 15 },
  { name: 'Smart Watch', description: 'Fitness tracking, heart-rate monitor and phone notifications.', price: 3200, image: img('smart-watch.jpg'), category: 'Electronics', stock: 10 },
  { name: 'Bluetooth Speaker', description: 'Portable waterproof speaker with deep bass.', price: 1800, image: img('bluetooth-speaker.jpg'), category: 'Electronics', stock: 20 },
  { name: 'Power Bank 20000mAh', description: 'Fast-charging power bank with two USB ports.', price: 1500, image: img('power-bank.jpg'), category: 'Electronics', stock: 25 },
  { name: 'Cotton T-Shirt', description: '100% cotton, regular fit, comfortable for daily wear.', price: 450, image: img('cotton-tshirt.jpg'), category: 'Fashion', stock: 40 },
  { name: 'Denim Jacket', description: 'Classic blue denim jacket for all seasons.', price: 2200, image: img('denim-jacket.jpg'), category: 'Fashion', stock: 12 },
  { name: 'Running Shoes', description: 'Lightweight running shoes with breathable mesh.', price: 3500, image: img('running-shoes.jpg'), category: 'Fashion', stock: 18 },
  { name: 'Leather Wallet', description: 'Slim genuine leather wallet with card slots.', price: 650, image: img('leather-wallet.jpg'), category: 'Accessories', stock: 30 },
  { name: 'Laptop Backpack', description: 'Water-resistant backpack that fits a 15.6-inch laptop.', price: 1800, image: img('laptop-backpack.jpg'), category: 'Accessories', stock: 20 },
  { name: 'Sunglasses', description: 'UV400 protection polarized sunglasses.', price: 900, image: img('sunglasses.jpg'), category: 'Accessories', stock: 22 },
  { name: 'Ceramic Coffee Mug', description: '350ml ceramic mug, microwave safe.', price: 300, image: img('coffee-mug.jpg'), category: 'Home', stock: 50 },
  { name: 'Desk Lamp', description: 'LED desk lamp with 3 brightness levels.', price: 1200, image: img('desk-lamp.jpg'), category: 'Home', stock: 14 }
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log(`${products.length} products added`);
  } catch (err) {
    console.error('Seed error:', err.message);
  } finally {
    await mongoose.disconnect();
  }
})();