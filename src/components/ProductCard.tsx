"use client";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {

  return (
    <Link href={`/products/${product._id}`} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <Image
          src={product.images[0] || "https://placehold.co/400x400/f3f4f6/9ca3af?text=No+Image"}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-gray-800 text-sm font-semibold px-3 py-1 rounded-full">Out of Stock</span>
          </div>
        )}
        {product.featured && (
          <span className="absolute top-3 left-3 bg-violet-600 text-white text-xs font-bold px-2 py-1 rounded-full">Featured</span>
        )}
      </div>
      <div className="p-4">
        <p className="text-xs text-violet-600 font-medium uppercase tracking-wide mb-1">{product.category}</p>
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2 group-hover:text-violet-600 transition-colors">{product.name}</h3>
        <div className="flex items-center gap-1 mb-3">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs text-gray-500">{product.avgRating.toFixed(1)} ({product.sold} sold)</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
        </div>
      </div>
    </Link>
  );
}
