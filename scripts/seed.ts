import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://sabi:Abdul2@ac-su3vifn-shard-00-00.opuq6li.mongodb.net:27017,ac-su3vifn-shard-00-01.opuq6li.mongodb.net:27017,ac-su3vifn-shard-00-02.opuq6li.mongodb.net:27017/sabi?ssl=true&replicaSet=atlas-e1szcb-shard-0&authSource=admin&appName=Cluster0";

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, default: "customer" },
});

const ProductSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    price: Number,
    category: String,
    images: [String],
    stock: Number,
    sold: { type: Number, default: 0 },
    avgRating: { type: Number, default: 0 },
    featured: Boolean,
  },
  { timestamps: true }
);
ProductSchema.index({ name: "text", description: "text", category: "text" });

const User = mongoose.models.User || mongoose.model("User", UserSchema);
const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);

const PRODUCTS = [
  {
    name: 'MacBook Pro 16"',
    description: "Apple M3 Pro chip, 18GB RAM, 512GB SSD. The ultimate professional laptop.",
    price: 2499.99,
    category: "Electronics",
    images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"],
    stock: 15,
    featured: true,
  },
  {
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise canceling headphones with 30-hour battery life.",
    price: 349.99,
    category: "Electronics",
    images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"],
    stock: 30,
    featured: true,
  },
  {
    name: "iPhone 15 Pro",
    description: "Titanium design, A17 Pro chip, 48MP camera system.",
    price: 999.99,
    category: "Electronics",
    images: ["https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600"],
    stock: 25,
  },
  {
    name: "Nike Air Max 270",
    description: "Iconic Air Max cushioning with a modern silhouette for all-day comfort.",
    price: 149.99,
    category: "Fashion",
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"],
    stock: 50,
    featured: true,
  },
  {
    name: "Levi's 501 Jeans",
    description: "The original straight fit jeans. Classic 5-pocket styling.",
    price: 79.99,
    category: "Fashion",
    images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?w=600"],
    stock: 80,
  },
  {
    name: "Dyson V15 Detect",
    description: "Laser dust detection, 60-minute runtime, powerful suction.",
    price: 699.99,
    category: "Home & Garden",
    images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"],
    stock: 12,
  },
  {
    name: "Instant Pot Duo 7-in-1",
    description: "Pressure cooker, slow cooker, rice cooker, steamer, saute, yogurt maker.",
    price: 89.99,
    category: "Home & Garden",
    images: ["https://images.unsplash.com/photo-1585515320310-259814833e62?w=600"],
    stock: 40,
  },
  {
    name: "Yoga Mat Premium",
    description: "Non-slip, eco-friendly TPE material, 6mm thickness for joint support.",
    price: 49.99,
    category: "Sports",
    images: ["https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600"],
    stock: 60,
  },
  {
    name: "Atomic Habits",
    description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones by James Clear.",
    price: 18.99,
    category: "Books",
    images: ["https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600"],
    stock: 100,
  },
  {
    name: "The Psychology of Money",
    description: "Timeless lessons on wealth, greed, and happiness by Morgan Housel.",
    price: 16.99,
    category: "Books",
    images: ["https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=600"],
    stock: 75,
  },
  {
    name: "Charlotte Tilbury Pillow Talk",
    description: "Iconic matte revolution lipstick in the universally flattering nude-pink shade.",
    price: 34.99,
    category: "Beauty",
    images: ["https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600"],
    stock: 45,
  },
  {
    name: 'Samsung 4K OLED TV 55"',
    description: "Quantum HDR, Neural Quantum Processor, Dolby Atmos sound.",
    price: 1299.99,
    category: "Electronics",
    images: ["https://images.unsplash.com/photo-1571415060716-baff5f717c37?w=600"],
    stock: 8,
    featured: true,
  },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");

  await User.deleteMany({});
  await Product.deleteMany({});

  const adminPass = await bcrypt.hash("admin123", 12);
  const userPass = await bcrypt.hash("user123", 12);

  await User.create([
    { name: "Admin User", email: "admin@shop.com", password: adminPass, role: "admin" },
    { name: "John Doe", email: "user@shop.com", password: userPass, role: "customer" },
  ]);

  await Product.create(PRODUCTS);

  console.log("Seeded: 2 users, 12 products");
  console.log("Admin: admin@shop.com / admin123");
  console.log("User:  user@shop.com / user123");
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
