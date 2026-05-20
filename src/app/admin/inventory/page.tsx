"use client";
import { useState, useEffect } from "react";
import { AlertTriangle, TrendingUp, Package } from "lucide-react";
import toast from "react-hot-toast";

type Product = {
  _id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
};

export default function AdminInventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Record<string, number>>({});

  useEffect(() => {
    fetch("/api/products?limit=100")
      .then((r) => r.json())
      .then((data) => {
        setProducts(data.products || []);
        setLoading(false);
      });
  }, []);

  const updateStock = async (id: string, stock: number) => {
    const res = await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stock }),
    });
    if (res.ok) {
      toast.success("Stock updated!");
      setProducts((prev) => prev.map((p) => (p._id === id ? { ...p, stock } : p)));
      setEditing((prev) => { const n = { ...prev }; delete n[id]; return n; });
    }
  };

  const outOfStock = products.filter((p) => p.stock === 0).length;
  const lowStock = products.filter((p) => p.stock > 0 && p.stock < 10).length;
  const totalValue = products.reduce((s, p) => s + p.price * p.stock, 0);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Inventory Control</h1>
        <p className="text-gray-500 mt-1">Manage stock levels across all products</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {[
          { label: "Out of Stock", value: outOfStock, icon: AlertTriangle, color: "text-red-600 bg-red-100" },
          { label: "Low Stock (<10)", value: lowStock, icon: Package, color: "text-amber-600 bg-amber-100" },
          { label: "Inventory Value", value: `$${totalValue.toFixed(0)}`, icon: TrendingUp, color: "text-green-600 bg-green-100" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}>
              <Icon className="w-6 h-6" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            <p className="text-sm text-gray-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {["Product", "Category", "Price", "Current Stock", "Status", "Update Stock"].map((h) => (
                <th key={h} className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading
              ? [...Array(8)].map((_, i) => (
                  <tr key={i}><td colSpan={6} className="px-6 py-4"><div className="h-8 bg-gray-100 rounded animate-pulse" /></td></tr>
                ))
              : products.map((p) => (
                  <tr key={p._id} className={`hover:bg-gray-50 transition-colors ${p.stock === 0 ? "bg-red-50/30" : p.stock < 10 ? "bg-amber-50/30" : ""}`}>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{p.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{p.category}</td>
                    <td className="px-6 py-4 text-sm font-medium">${p.price.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-bold ${p.stock === 0 ? "text-red-600" : p.stock < 10 ? "text-amber-600" : "text-green-600"}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        p.stock === 0 ? "bg-red-100 text-red-700" : p.stock < 10 ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"
                      }`}>
                        {p.stock === 0 ? "Out of Stock" : p.stock < 10 ? "Low Stock" : "In Stock"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min="0"
                          defaultValue={p.stock}
                          onChange={(e) => setEditing({ ...editing, [p._id]: Number(e.target.value) })}
                          className="w-20 px-3 py-1.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                        />
                        {editing[p._id] !== undefined && (
                          <button
                            onClick={() => updateStock(p._id, editing[p._id])}
                            className="bg-violet-600 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-violet-700 transition-colors font-medium"
                          >
                            Save
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
