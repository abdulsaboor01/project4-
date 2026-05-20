import Link from "next/link";
import { Package } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold text-lg">Saboor's Store</span>
          </div>
          <p className="text-sm">Premium products, exceptional experience.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Saboor's Store</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/products" className="hover:text-white transition-colors">All Products</Link></li>
            <li><Link href="/products?category=Electronics" className="hover:text-white transition-colors">Electronics</Link></li>
            <li><Link href="/products?category=Fashion" className="hover:text-white transition-colors">Fashion</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Account</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/auth/login" className="hover:text-white transition-colors">Login</Link></li>
            <li><Link href="/auth/register" className="hover:text-white transition-colors">Register</Link></li>
            <li><Link href="/orders" className="hover:text-white transition-colors">My Orders</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><span>Free shipping over $100</span></li>
            <li><span>30-day returns</span></li>
            <li><span>24/7 support</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 py-4 text-center text-sm">
        © {new Date().getFullYear()} Shop. All rights reserved.
      </div>
    </footer>
  );
}
