"use client";
import { useState, useEffect, use } from "react";
import { useSession } from "next-auth/react";
import Image from "next/image";
import StatusBadge from "@/components/StatusBadge";
import { CheckCircle, Circle, Package, Truck, Home } from "lucide-react";

const STATUS_STEPS = ["pending", "processing", "shipped", "delivered"];
const STATUS_ICONS = [Package, CheckCircle, Truck, Home];

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: session } = useSession();
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) return;
    fetch(`/api/orders/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setOrder(data);
        setLoading(false);
      });
  }, [id, session]);

  if (loading) return <div className="max-w-3xl mx-auto px-4 py-12 animate-pulse"><div className="h-8 bg-gray-200 rounded w-1/3 mb-6" /></div>;
  if (!order) return <div className="text-center py-16">Order not found</div>;

  const currentStep = STATUS_STEPS.indexOf(order.status);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Order Details</h1>
          <p className="text-gray-500 mt-1">#{order._id.slice(-8).toUpperCase()}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {/* Tracking */}
      {order.status !== "cancelled" && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
          <h2 className="font-bold text-gray-900 mb-6">Order Tracking</h2>
          <div className="flex items-center justify-between relative">
            <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 z-0" />
            <div
              className="absolute top-5 left-0 h-0.5 bg-violet-600 z-0 transition-all duration-500"
              style={{ width: `${(currentStep / (STATUS_STEPS.length - 1)) * 100}%` }}
            />
            {STATUS_STEPS.map((status, i) => {
              const Icon = STATUS_ICONS[i];
              const done = i <= currentStep;
              return (
                <div key={status} className="flex flex-col items-center gap-2 z-10">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${done ? "bg-violet-600 border-violet-600" : "bg-white border-gray-300"}`}>
                    <Icon className={`w-5 h-5 ${done ? "text-white" : "text-gray-400"}`} />
                  </div>
                  <span className={`text-xs font-medium capitalize ${done ? "text-violet-600" : "text-gray-400"}`}>{status}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Items */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <h2 className="font-bold text-gray-900 mb-4">Items</h2>
        <div className="space-y-4">
          {order.items.map((item: any, i: number) => (
            <div key={i} className="flex gap-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                <Image src={item.image || "https://placehold.co/64x64"} alt={item.name} width={64} height={64} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{item.name}</p>
                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
              </div>
              <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 mt-4 pt-4 space-y-2">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Subtotal</span><span>${order.subtotal?.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Shipping</span>
            <span>{order.shippingCost === 0 ? "Free" : `$${order.shippingCost?.toFixed(2)}`}</span>
          </div>
          <div className="flex justify-between font-bold text-gray-900 pt-2 border-t border-gray-100">
            <span>Total</span><span>${order.total?.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Shipping Address */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="font-bold text-gray-900 mb-3">Shipping Address</h2>
        <div className="text-gray-600 text-sm space-y-1">
          <p className="font-medium text-gray-900">{order.shippingAddress.fullName}</p>
          <p>{order.shippingAddress.address}</p>
          <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
          <p>{order.shippingAddress.country}</p>
        </div>
      </div>
    </div>
  );
}
