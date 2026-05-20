"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  Menu,
  X,
  Package,
  LogOut,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const showCart = pathname !== "/";

  const role = (session?.user as { role?: string })?.role;

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    window.addEventListener("resize", closeMenu);
    return () => window.removeEventListener("resize", closeMenu);
  }, []);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>

            <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Saboor&apos;s Store
            </span>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/products"
              className="text-gray-600 hover:text-violet-600 font-medium transition-colors"
            >
              Products
            </Link>

            {/* {showCart && (
              <Link
                href="/cart"
                className="text-gray-600 hover:text-violet-600 font-medium transition-colors"
              >
                Cart
              </Link>
            )} */}

            {role === "admin" && (
              <Link
                href="/admin"
                className="text-gray-600 hover:text-violet-600 font-medium transition-colors"
              >
                Dashboard
              </Link>
            )}
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3">
            {/* AUTH */}
            {session ? (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  href="/orders"
                  className="text-sm text-gray-600 hover:text-violet-600 transition-colors font-medium"
                >
                  Orders
                </Link>

                {showCart && (
                  <Link
                    href="/cart"
                    className="text-sm text-gray-600 hover:text-violet-600 transition-colors font-medium"
                  >
                    Cart
                  </Link>
                )}

                <button
                  onClick={() => signOut()}
                  className="flex items-center gap-1 text-sm text-gray-600 hover:text-red-500 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                {/* {showCart && (
                  <Link
                    href="/cart"
                    className="text-sm text-gray-600 hover:text-violet-600 transition-colors font-medium"
                  >
                    Cart
                  </Link>
                )} */}
                <Link
                  href="/auth/login"
                  className="text-sm text-gray-600 hover:text-violet-600 font-medium transition-colors"
                >
                  Login
                </Link>

                <Link
                  href="/auth/register"
                  className="text-sm bg-violet-600 text-white px-4 py-2 rounded-lg hover:bg-violet-700 transition-colors font-medium"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* MOBILE BUTTON */}
            <button
              className="md:hidden p-2"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 space-y-3">
            <Link
              href="/products"
              className="block text-gray-600 hover:text-violet-600 font-medium py-2"
            >
              Products
            </Link>

            {session ? (
              <>
                <Link
                  href="/orders"
                  className="block text-gray-600 hover:text-violet-600 font-medium py-2"
                >
                  Orders
                </Link>

                {role === "admin" && (
                  <Link
                    href="/admin"
                    className="block text-violet-600 font-medium py-2"
                  >
                    Dashboard
                  </Link>
                )}

                {showCart && (
                  <Link
                    href="/cart"
                    className="block text-gray-600 hover:text-violet-600 font-medium py-2"
                  >
                    Cart
                  </Link>
                )}

                <button
                  onClick={() => signOut()}
                  className="block text-red-500 font-medium py-2"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                {/* {showCart && (
                  <Link
                    href="/cart"
                    className="block text-gray-600 hover:text-violet-600 font-medium py-2"
                  >
                    Cart
                  </Link>
                )} */}
                <Link
                  href="/auth/login"
                  className="block text-gray-600 font-medium py-2"
                >
                  Login
                </Link>

                <Link
                  href="/auth/register"
                  className="block text-violet-600 font-medium py-2"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}