import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import Product from "@/models/Product";
import User from "@/models/User";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session || (session.user as any).role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    await connectDB();

    const [totalOrders, totalProducts, totalUsers, revenueData, recentOrders, lowStock] =
      await Promise.all([
        Order.countDocuments(),
        Product.countDocuments(),
        User.countDocuments({ role: "customer" }),
        Order.aggregate([{ $group: { _id: null, total: { $sum: "$total" } } }]),
        Order.find().populate("user", "name email").sort("-createdAt").limit(5).lean(),
        Product.find({ stock: { $lt: 10 } }).select("name stock").lean(),
      ]);

    return NextResponse.json({
      totalOrders,
      totalProducts,
      totalUsers,
      totalRevenue: revenueData[0]?.total || 0,
      recentOrders,
      lowStock,
    });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
