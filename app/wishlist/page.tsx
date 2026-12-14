"use client";

import React from "react";
import Link from "next/link";
import { Trash2, ShoppingCart, ChevronRight, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useShop } from "@/context/ShopContext";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, clearWishlist, addToCart } = useShop();

  return (
    <main className="min-h-screen bg-white flex flex-col justify-between font-sans">
      <Navbar />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-8 flex-1 w-full">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#ff6600]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/account" className="hover:text-[#ff6600]">My Account</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-bold">Wishlist</span>
        </div>

        <h1 className="text-xl sm:text-2xl font-black text-gray-900 text-center mb-8">
          Your Wishlist
        </h1>

        {wishlist.length === 0 ? (
          <div className="border border-gray-200 rounded-xl p-12 text-center max-w-xl mx-auto my-8">
            <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-gray-800">Your wishlist is currently empty.</h3>
            <p className="text-xs text-gray-500 mt-1">Explore our components and tap the heart icon to save products here.</p>
            <Link
              href="/shop"
              className="mt-5 inline-block bg-[#ff6600] text-white text-xs font-bold px-6 py-2.5 rounded-lg hover:bg-[#e65c00] transition"
            >
              Explore Components
            </Link>
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            {/* Table */}
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-gray-600 font-semibold">
                  <th className="py-3 px-3 w-12"></th>
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4 text-center">Price</th>
                  <th className="py-3 px-4 text-center">Stock Status</th>
                  <th className="py-3 px-4 text-center">Added On</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {wishlist.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50/50 transition">
                    {/* Delete Icon */}
                    <td className="py-4 px-3 text-center">
                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="text-gray-400 hover:text-red-600 transition"
                        title="Remove from wishlist"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>

                    {/* Thumbnail + Title */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 border rounded-md p-1 flex items-center justify-center shrink-0 bg-white">
                          <img
                            src={item.image_url}
                            alt={item.name}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <span className="font-semibold text-gray-800 line-clamp-2 max-w-sm">
                          {item.name}
                        </span>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="py-4 px-4 text-center font-bold text-gray-900">
                      ₹{item.price.toFixed(2)}
                    </td>

                    {/* Stock Status */}
                    <td className="py-4 px-4 text-center">
                      <span
                        className={`text-[11px] font-semibold ${
                          item.inStock ? "text-green-600" : "text-gray-500"
                        }`}
                      >
                        {item.inStock ? "In Stock" : "Out of Stock"}
                      </span>
                    </td>

                    {/* Added On */}
                    <td className="py-4 px-4 text-center text-gray-500 font-medium">
                      {item.addedOn}
                    </td>

                    {/* Add to Cart */}
                    <td className="py-4 px-4 text-right">
                      {item.inStock ? (
                        <button
                          onClick={() => addToCart({
                            id: item.id,
                            sku: item.sku,
                            name: item.name,
                            price: item.price,
                            image_url: item.image_url,
                          })}
                          className="border border-[#24007a] text-[#24007a] hover:bg-[#24007a] hover:text-white px-4 py-2 rounded text-xs font-semibold inline-flex items-center gap-1.5 transition shadow-2xs"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>Add to Cart</span>
                        </button>
                      ) : (
                        <span className="text-[11px] text-gray-400 italic">Unavailable</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Remove All Wishlists Button */}
            <div className="mt-8">
              <button
                onClick={clearWishlist}
                className="w-full bg-[#24007a] hover:bg-[#1a0059] text-white text-xs font-bold py-2.5 rounded transition"
              >
                Remove All Wishlists
              </button>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}