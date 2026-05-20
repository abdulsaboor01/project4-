"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useCartStore } from "@/store/cartStore";
import Link from "next/link";
import { CheckCircle, CreditCard, MapPin } from "lucide-react";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const { items, total, clearCart } = useCartStore();
  const [step, setStep] = useState<"shipping" | "payment" | "success">("shipping");
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [address, setAddress] = useState({
    fullName: session?.user?.name || "",
    address: "",
    city: "",
    postalCode: "",
    country: "US",
  });

  if (!session) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Sign in to checkout</h2>
        <Link href="/auth/login" className="bg-violet-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-violet-700 transition-colors">
          Sign In
        </Link>
      </div>
    );
  }

  if (items.length === 0 && step !== "success") {
    router.push("/cart");
    return null;
  }

  const subtotal = total();
  const shipping = subtotal > 100 ? 0 : 9.99;
  const orderTotal = subtotal + shipping;

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            product: i.productId,
            name: i.name,
            image: i.image,
            price: i.price,
            quantity: i.quantity,
          })),
          shippingAddress: address,
          paymentMethod: "card",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOrderId(data._id);
      clearCart();
      setStep("success");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Something went wrong";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  if (step === "success") {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-3">Order Placed!</h2>
        <p className="text-gray-500 mb-2">Thank you for your purchase.</p>
        <p className="text-sm text-gray-400 mb-8">Order ID: {orderId}</p>
        <div className="flex gap-3 justify-center">
          <Link href={`/orders/${orderId}`} className="bg-violet-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-violet-700 transition-colors">
            Track Order
          </Link>
          <Link href="/products" className="bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Checkout</h1>

      {/* Steps */}
      <div className="flex items-center gap-4 mb-10">
        {[
          { key: "shipping", label: "Shipping", icon: MapPin },
          { key: "payment", label: "Payment", icon: CreditCard },
        ].map(({ key, label, icon: Icon }, i) => (
          <div key={key} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === key ? "bg-violet-600 text-white" : "bg-gray-200 text-gray-500"}`}>
              {i + 1}
            </div>
            <div className="flex items-center gap-2">
              <Icon className={`w-4 h-4 ${step === key ? "text-violet-600" : "text-gray-400"}`} />
              <span className={`font-medium ${step === key ? "text-violet-600" : "text-gray-400"}`}>{label}</span>
            </div>
            {i < 1 && <div className="w-12 h-0.5 bg-gray-200 mx-2" />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {step === "shipping" && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-violet-600" /> Shipping Address
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Full Name", key: "fullName", col: 2 },
                  { label: "Address", key: "address", col: 2 },
                  { label: "City", key: "city", col: 1 },
                  { label: "Postal Code", key: "postalCode", col: 1 },
                  { label: "Country", key: "country", col: 2 },
                ].map(({ label, key, col }) => (
                  <div key={key} className={col === 2 ? "col-span-2" : ""}>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
                    <input
                      required
                      value={address[key as keyof typeof address]}
                      onChange={(e) => setAddress({ ...address, [key]: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={() => setStep("payment")}
                disabled={!address.fullName || !address.address || !address.city}
                className="mt-6 w-full bg-violet-600 text-white font-bold py-4 rounded-xl hover:bg-violet-700 transition-colors disabled:opacity-50"
              >
                Continue to Payment
              </button>
            </div>
          )}

          {step === "payment" && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-violet-600" /> Payment
              </h2>
              <div className="bg-violet-50 border border-violet-200 rounded-xl p-4 mb-6">
                <p className="text-violet-700 text-sm font-medium">Demo Mode — No real payment required</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Card Number</label>
                  <input defaultValue="4242 4242 4242 4242" readOnly className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-500" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Expiry</label>
                    <input defaultValue="12/28" readOnly className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">CVV</label>
                    <input defaultValue="123" readOnly className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-500" />
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep("shipping")} className="flex-1 bg-gray-100 text-gray-700 font-bold py-4 rounded-xl hover:bg-gray-200 transition-colors">
                  Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className="flex-1 bg-violet-600 text-white font-bold py-4 rounded-xl hover:bg-violet-700 transition-colors disabled:opacity-60"
                >
                  {loading ? "Placing Order..." : `Pay $${orderTotal.toFixed(2)}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-fit">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4">
            {items.map((item) => (
              <div key={item.productId} className="flex justify-between text-sm">
                <span className="text-gray-600 truncate flex-1 mr-2">{item.name} × {item.quantity}</span>
                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 pt-3 space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Shipping</span>
              <span className={shipping === 0 ? "text-green-600" : ""}>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-900 pt-2 border-t border-gray-100">
              <span>Total</span><span>${orderTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
