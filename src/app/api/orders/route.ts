import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import Product from "@/models/Product";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    await connectDB();

    const query = (session.user as any).role === "admin" ? {} : { user: (session.user as any).id };
    const orders = await Order.find(query)
      .populate("user", "name email")
      .sort("-createdAt")
      .lean();
    return NextResponse.json(orders);
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    await connectDB();

    const { items, shippingAddress, paymentMethod } = await req.json();
    const subtotal = items.reduce((s: number, i: any) => s + i.price * i.quantity, 0);
    const shippingCost = subtotal > 100 ? 0 : 9.99;
    const total = subtotal + shippingCost;

    const order = await Order.create({
      user: (session.user as any).id,
      items,
      shippingAddress,
      paymentMethod,
      subtotal,
      shippingCost,
      total,
      isPaid: true,
      paidAt: new Date(),
      statusHistory: [{ status: "pending", timestamp: new Date() }],
    });

    // Update stock
    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity, sold: item.quantity },
      });
    }

    return NextResponse.json(order, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
