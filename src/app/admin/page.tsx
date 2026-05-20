"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import StatusBadge from "@/components/StatusBadge";
import { DollarSign, Package, ShoppingBag, Users, AlertTriangle } from "lucide-react";

type Order = {
  _id: string;
  user?: { name?: string } | null;
  total?: number;
  status?: string;
};

type Product = {
  _id: string;
  name: string;
  stock: number;
};

type Stats = {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalUsers: number;
  recentOrders?: Order[];
  lowStock?: Product[];
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) {
          setError(data.error || "Unable to load dashboard stats.");
          setStats({
            totalRevenue: 0,
            totalOrders: 0,
            totalProducts: 0,
            totalUsers: 0,
            recentOrders: [],
            lowStock: [],
          });
        } else {
          setStats(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load dashboard stats.");
        setStats({
          totalRevenue: 0,
          totalOrders: 0,
          totalProducts: 0,
          totalUsers: 0,
          recentOrders: [],
          lowStock: [],
        });
        setLoading(false);
      });
  }, []);

  const safeStats = stats ?? {
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0,
    recentOrders: [],
    lowStock: [],
  };

  const CARDS = [
    { label: "Total Revenue", value: `$${(safeStats.totalRevenue ?? 0).toFixed(2)}`, icon: DollarSign, color: "from-violet-500 to-indigo-500" },
    { label: "Total Orders", value: safeStats.totalOrders ?? 0, icon: ShoppingBag, color: "from-blue-500 to-cyan-500" },
    { label: "Products", value: safeStats.totalProducts ?? 0, icon: Package, color: "from-green-500 to-emerald-500" },
    { label: "Customers", value: safeStats.totalUsers ?? 0, icon: Users, color: "from-orange-500 to-amber-500" },
  ];

  return (
    <div>
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500 mt-1">Welcome back, here&apos;s what&apos;s happening</p>
          </div>
          <div>
            <Link
              href="/admin/products"
              className="inline-flex items-center gap-2 bg-violet-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-violet-700 transition-colors"
            >
              Manage Products
            </Link>
          </div>
        </div>
        {error && (
          <div className="mt-4 rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-700">
            {error}
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {loading
          ? [...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 animate-pulse border border-gray-100">
                <div className="h-10 w-10 bg-gray-200 rounded-xl mb-4" />
                <div className="h-7 bg-gray-200 rounded w-1/2 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-3/4" />
              </div>
            ))
          : CARDS.map(({ label, value, icon: Icon, color }) => (
              <div key={label} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className={`w-12 h-12 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
                <p className="text-sm text-gray-500 mt-1">{label}</p>
              </div>
            ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="mb-6">
            <h2 className="font-bold text-gray-900 text-lg">Recent Orders</h2>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => <div key={i} className="h-12 bg-gray-100 rounded-xl animate-pulse" />)}
            </div>
          ) : (
            <div className="space-y-3">
              {stats?.recentOrders?.map((order: Order) => (
                <div key={order._id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                  <div>
                    <p className="font-medium text-sm text-gray-900">{order.user?.name || "Unknown"}</p>
                    <p className="text-xs text-gray-500">#{order._id.slice(-6).toUpperCase()}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">${order.total?.toFixed(2)}</p>
                    <StatusBadge status={order.status ?? ""} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Low Stock */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="mb-6">
            <h2 className="font-bold text-gray-900 text-lg flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Low Stock Alert
            </h2>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => <div key={i} className="h-10 bg-gray-100 rounded-xl animate-pulse" />)}
            </div>
          ) : stats?.lowStock?.length === 0 ? (
            <p className="text-gray-500 text-sm">All products are well stocked!</p>
          ) : (
            <div className="space-y-3">
              {stats?.lowStock?.map((product: Product) => (
                <div key={product._id} className="flex items-center justify-between p-3 rounded-xl bg-amber-50">
                  <p className="font-medium text-sm text-gray-900 truncate flex-1">{product.name}</p>
                  <span className={`text-sm font-bold ml-3 ${product.stock === 0 ? "text-red-600" : "text-amber-600"}`}>
                    {product.stock === 0 ? "Out of stock" : `${product.stock} left`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
