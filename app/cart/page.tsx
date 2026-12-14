"use client";

import React from "react";
import Link from "next/link";
import { Trash2, ChevronRight, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useShop } from "@/context/ShopContext";

export default function CartPage() {
  const { cart, updateCartQuantity, removeFromCart, cartSubtotal, cartCount } = useShop();

  const gst = cartSubtotal * 0.18;
  const grandTotal = cartSubtotal + gst;

  return (
    <main className="min-h-screen bg-[#f8f9fa] flex flex-col justify-between font-sans">
      <Navbar />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-8 flex-1 w-full">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#ff6600]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-bold">Shopping Cart</span>
        </div>

        <h1 className="text-2xl font-black text-gray-900 mb-6">Shopping Cart ({cartCount})</h1>

        {cart.length === 0 ? (
          <div className="bg-white border rounded-xl p-12 text-center max-w-lg mx-auto">
            <p className="text-sm text-gray-600 mb-4">Your shopping cart is empty.</p>
            <Link
              href="/shop"
              className="bg-[#ff6600] text-white text-xs font-bold px-6 py-2.5 rounded-lg hover:bg-[#e65c00] transition inline-block"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Products Table */}
            <div className="lg:col-span-8 bg-white border border-gray-200 rounded-xl p-5 shadow-xs">
              <div className="divide-y divide-gray-100">
                {cart.map((item) => (
                  <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-16 h-16 border rounded-lg p-1 bg-white shrink-0 flex items-center justify-center">
                        <img src={item.image_url} alt={item.name} className="max-h-full max-w-full object-contain" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-gray-900 line-clamp-2">{item.name}</h4>
                        <p className="text-[11px] text-gray-400 font-mono mt-0.5">SKU: {item.sku}</p>
                        <p className="text-xs font-black text-[#ff6600] mt-1">₹{item.price.toFixed(2)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() => updateCartQuantity(item.id, -1)}
                          className="px-2.5 py-1 text-xs font-bold hover:bg-gray-100"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.id, 1)}
                          className="px-2.5 py-1 text-xs font-bold hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-xs font-bold text-gray-900 min-w-[70px] text-right">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </span>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-600 transition p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-100">
                <Link href="/shop" className="text-xs font-bold text-[#ff6600] flex items-center gap-1 hover:underline">
                  <ArrowLeft className="w-3.5 h-3.5" /> Continue Shopping
                </Link>
              </div>
            </div>

            {/* Summary Sidebar */}
            <div className="lg:col-span-4 bg-white border border-gray-200 rounded-xl p-6 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-gray-900 pb-3 border-b">Order Summary</h3>

              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold text-gray-900">₹{cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated GST (18%):</span>
                  <span>₹{gst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-green-600 font-semibold">
                  <span>Shipping:</span>
                  <span>FREE</span>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-200 flex justify-between items-baseline">
                <span className="text-sm font-bold text-gray-900">Total:</span>
                <span className="text-xl font-black text-gray-900">₹{grandTotal.toFixed(2)}</span>
              </div>

              <button
                onClick={() => alert("Proceeding to Razorpay / Stripe Payment Gateway...")}
                className="w-full bg-[#ff6600] hover:bg-[#e65c00] text-white text-xs font-bold py-3 rounded-lg transition shadow-xs"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}