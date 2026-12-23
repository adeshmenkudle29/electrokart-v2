"use client";

import React from "react";
import { useShop } from "@/context/ShopContext";
import { X, Trash2, ShoppingCart, MessageCircle, Box } from "lucide-react";
import Link from "next/link";
import { BUSINESS, SHIPPING } from "@/lib/site";

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateCartQuantity, removeFromCart, cartSubtotal, cartCount } = useShop();

  if (!isCartOpen) return null;

  const totalWeight = cart.reduce((acc, item) => acc + (item.weightGrams || 79) * item.quantity, 0);
  const freeShippingThreshold = SHIPPING.freeAbove;
  const difference = freeShippingThreshold - cartSubtotal;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end font-sans">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-right duration-200">
        
        {/* Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-900 font-bold text-sm">
            <ShoppingCart className="w-4 h-4 text-[#00a6cf]" />
            <span>Shopping Cart ({cartCount})</span>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping & Weight Notice */}
        <div className="bg-[#f0f9ff] border-b border-blue-100 p-3 text-xs text-gray-700">
          <div className="flex items-center gap-1.5 font-semibold text-[#0369a1] mb-1">
            <Box className="w-4 h-4" />
            <span>Cart Weight: {totalWeight}g</span>
          </div>
          {difference > 0 ? (
            <p className="text-[11px] text-gray-600">
              Add products worth <strong className="text-[#0284c7]">₹{difference.toFixed(2)}</strong> to get <strong className="text-gray-900 uppercase">Free Shipping</strong>.
            </p>
          ) : (
            <p className="text-[11px] text-green-700 font-bold">
              🎉 Congratulations! Your order qualifies for Free Shipping.
            </p>
          )}
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 divide-y divide-gray-100">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 space-y-2">
              <ShoppingCart className="w-12 h-12 stroke-[1.2]" />
              <p className="text-sm">Your shopping cart is empty.</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-xs font-bold text-[#ff6600] hover:underline"
              >
                Continue Shopping →
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="py-3.5 flex items-center gap-3">
                <div className="w-16 h-16 border rounded-md p-1 flex items-center justify-center shrink-0 bg-white">
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-gray-800 truncate">{item.name}</h4>
                  <p className="text-xs font-black text-gray-900 mt-0.5">
                    ₹{item.price.toFixed(2)}
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateCartQuantity(item.id, -1)}
                      className="w-6 h-6 border border-gray-300 rounded flex items-center justify-center text-xs font-bold text-gray-600 hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.id, 1)}
                      className="w-6 h-6 border border-gray-300 rounded flex items-center justify-center text-xs font-bold text-gray-600 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-400 hover:text-red-600 p-1 transition"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Subtotal & Checkout Actions */}
        <div className="p-4 border-t border-gray-200 bg-white space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">Sub Total:</span>
            <span className="text-lg font-black text-gray-900">₹{cartSubtotal.toFixed(2)}</span>
          </div>

          <Link
  href="/checkout"
  onClick={() => setIsCartOpen(false)}
  className="w-full bg-[#ff6600] hover:bg-[#e65c00] text-white font-bold py-3 rounded-xl text-center block text-xs transition"
>
  Proceed to Checkout
</Link>

          <a
            href={`https://wa.me/${BUSINESS.phoneIntl}`}
            target="_blank"
            rel="noreferrer"
            className="w-full bg-[#25d366] hover:bg-[#20ba5a] text-white text-xs font-bold py-2 rounded-md flex items-center justify-center gap-1.5 transition"
          >
            <MessageCircle className="w-4 h-4" /> Chat With Us
          </a>
        </div>

      </div>
    </div>
  );
}