const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("../models/Product");

const products = [
  {
    name: "Wireless Headphones",
    price: 2499,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1400",
      "https://images.unsplash.com/photo-1518444029995-6b0b0a6f3b51?w=1400",
    ],
    description:
      "Comfortable wireless headphones with clear sound and long battery life.",
    stock: 25,
    rating: 4.6,
  },
  {
    name: "Smart Watch",
    price: 3999,
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1400",
      "https://images.unsplash.com/photo-1519861531928-5fbc2f3e4b99?w=1400",
    ],
    description:
      "A sleek smart watch for activity tracking, notifications, and daily use.",
    stock: 18,
    rating: 4.4,
  },
  {
    name: "Running Shoes",
    price: 2999,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400",
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1400",
    ],
    description:
      "Lightweight running shoes designed for comfort, durability, and speed.",
    stock: 32,
    rating: 4.7,
  },
  {
    name: "Travel Backpack",
    price: 1499,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1400",
      "https://images.unsplash.com/photo-1495105787522-5334e3d30f6f?w=1400",
    ],
    description:
      "A modern backpack with practical space for work, college, and travel.",
    stock: 41,
    rating: 4.3,
  },
  {
    name: "Minimal Desk Lamp",
    price: 1299,
    category: "Home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900",
    description:
      "A clean desk lamp that adds warm focused lighting to any workspace.",
    stock: 16,
    rating: 4.5,
  },
  {
    name: "Premium Sunglasses",
    price: 1799,
    category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=900",
    description:
      "Stylish sunglasses with a lightweight frame and everyday protection.",
    stock: 28,
    rating: 4.2,
  },
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("Products seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

seedProducts();
