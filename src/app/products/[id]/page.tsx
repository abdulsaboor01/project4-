"use client";
import { useState, useEffect } from "react";
import { use } from "react";
import Image from "next/image";
import { Product } from "@/types";
import { ShoppingCart, Star, Package, Shield, Truck } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";
import { useSession, signIn } from "next-auth/react";

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const addItem = useCartStore((s) => s.addItem);
  const { data: session } = useSession();

  const handleAddToCart = () => {
    if (!product || product.stock === 0) return;
    if (!session) {
      signIn(undefined, { callbackUrl: `/products/${product._id}` });
      return;
    }
    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0] || "/placeholder.jpg",
      quantity,
      stock: product.stock,
    });
    toast.success("Added to cart!");
  };

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12 animate-pulse">
          <div className="aspect-square bg-gray-200 rounded-3xl" />
          <div className="space-y-6">
            <div className="h-8 bg-gray-200 rounded w-3/4" />
            <div className="h-6 bg-gray-200 rounded w-1/4" />
            <div className="h-20 bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) return <div className="text-center py-16">Product not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <div className="aspect-square rounded-3xl overflow-hidden bg-gray-50 mb-4 border border-gray-100">
            <Image
              src={product.images[selectedImage] || "https://placehold.co/600x600/f3f4f6/9ca3af?text=No+Image"}
              alt={product.name}
              width={600}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === i ? "border-violet-600" : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Image src={img} alt="" width={150} height={150} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <span className="inline-block bg-violet-100 text-violet-700 text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wide">
            {product.category}
          </span>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${i < Math.round(product.avgRating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}`}
                />
              ))}
            </div>
            <span className="text-gray-600 text-sm">
              {product.avgRating.toFixed(1)} ({product.sold} sold)
            </span>
          </div>
          <div className="text-4xl font-bold text-gray-900 mb-6">${product.price.toFixed(2)}</div>
          <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

          {/* Stock */}
          <div className="flex items-center gap-2 mb-6">
            <Package className="w-5 h-5 text-gray-400" />
            <span className={`font-medium ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}>
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </span>
          </div>

          {product.stock > 0 ? (
            <div className="mb-8">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onMouseUp={() => (document.activeElement as HTMLElement)?.blur()}
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-3 hover:bg-gray-50 font-semibold"
                    >
                      −
                    </button>
                    <span className="px-6 py-3 font-semibold">{quantity}</span>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onMouseUp={() => (document.activeElement as HTMLElement)?.blur()}
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="px-4 py-3 hover:bg-gray-50 font-semibold"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onMouseUp={() => (document.activeElement as HTMLElement)?.blur()}
                    onClick={handleAddToCart}
                    className="flex-1 flex items-center justify-center gap-2 bg-violet-600 text-white font-bold py-4 rounded-xl hover:bg-violet-700 transition-colors shadow-lg hover:shadow-xl"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    {session ? "Add to Cart" : "Sign in to add"}
                  </button>
                </div>
                <p className="text-sm text-gray-600">Ready to purchase? Add this item to your cart and continue shopping.</p>
              </div>
            </div>
          ) : (
            <div className="mb-8">
              <p className="text-sm text-gray-600">This product is currently out of stock.</p>
            </div>
          )}

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-100">
            {[
              { icon: Truck, text: "Free Shipping" },
              { icon: Shield, text: "Secure Payment" },
              { icon: Package, text: "Easy Returns" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex flex-col items-center gap-2 text-center">
                <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
                  <Icon className="w-5 h-5 text-violet-600" />
                </div>
                <span className="text-xs text-gray-600 font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
