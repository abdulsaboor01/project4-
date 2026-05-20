"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { ArrowRight, Shield, Truck, RefreshCw, Star } from "lucide-react";

const CATEGORIES = [
  { name: "Electronics", emoji: "💻", color: "from-blue-500 to-cyan-500" },
  { name: "Fashion", emoji: "👗", color: "from-pink-500 to-rose-500" },
  { name: "Home & Garden", emoji: "🏡", color: "from-green-500 to-emerald-500" },
  { name: "Sports", emoji: "⚽", color: "from-orange-500 to-amber-500" },
  { name: "Books", emoji: "📚", color: "from-purple-500 to-violet-500" },
  { name: "Beauty", emoji: "✨", color: "from-fuchsia-500 to-pink-500" },
];

const FEATURES = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over $100" },
  { icon: Shield, title: "Secure Payment", desc: "100% protected transactions" },
  { icon: RefreshCw, title: "Easy Returns", desc: "30-day return policy" },
  { icon: Star, title: "Top Quality", desc: "Curated premium products" },
];

export default function HomePage() {
  const { status } = useSession();
  const isAuthenticated = status === "authenticated";

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-violet-900 via-indigo-900 to-purple-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-violet-400 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-indigo-400 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-28 text-center">
          <span className="inline-block bg-white/10 backdrop-blur-sm text-violet-200 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-white/20">
            ✨ New Collection Available
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Shop the Future,
            <br />
            <span className="bg-gradient-to-r from-violet-300 to-pink-300 bg-clip-text text-transparent">
              Today.
            </span>
          </h1>
          <p className="text-xl text-violet-200 mb-10 max-w-2xl mx-auto">
            Discover thousands of premium products with fast delivery and exceptional service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-white text-violet-900 font-bold px-8 py-4 rounded-2xl hover:bg-violet-50 transition-all shadow-lg hover:shadow-xl"
            >
              Shop Now <ArrowRight className="w-5 h-5" />
            </Link>
            {!isAuthenticated && (
              <Link
                href="/auth/register"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/20 transition-all border border-white/20"
              >
                Create Account
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-violet-600" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{title}</p>
                <p className="text-xs text-gray-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Shop by Category</h2>
            <p className="text-gray-500 mt-1">Find exactly what you are looking for</p>
          </div>
          <Link href="/products" className="text-violet-600 font-medium hover:text-violet-700 flex items-center gap-1">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/products?category=${cat.name}`}
              className="group relative overflow-hidden rounded-2xl aspect-square flex flex-col items-center justify-center gap-2 cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
              <div className={`w-full h-full bg-gradient-to-br ${cat.color} opacity-5 absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-current transition-all`} />
              <div className="relative z-10 text-center p-4">
                <div className="text-4xl mb-2">{cat.emoji}</div>
                <p className="font-semibold text-gray-800 text-sm">{cat.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-violet-600 to-indigo-600 py-16 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to start shopping?</h2>
          <p className="text-violet-200 mb-8">Join thousands of happy customers and discover amazing deals.</p>
          <Link href="/products" className="inline-flex items-center gap-2 bg-white text-violet-700 font-bold px-8 py-4 rounded-2xl hover:bg-violet-50 transition-all shadow-lg">
            Browse Products <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
