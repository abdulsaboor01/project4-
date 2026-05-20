import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "admin" | "customer";
    } & DefaultSession["user"];
  }
  interface User {
    role: "admin" | "customer";
  }
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  stock: number;
}

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  stock: number;
  sold: number;
  avgRating: number;
  featured: boolean;
  createdAt: string;
}

export interface Order {
  _id: string;
  user: { name: string; email: string };
  items: { product: string; name: string; image: string; price: number; quantity: number }[];
  shippingAddress: { fullName: string; address: string; city: string; postalCode: string; country: string };
  total: number;
  status: string;
  isPaid: boolean;
  createdAt: string;
}
