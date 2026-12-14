"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, Shuffle, Star, ShoppingCart, Check, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { INITIAL_PRODUCTS, ProductItem } from "@/lib/catalogData";
import { useShop } from "@/context/ShopContext";

export default function ComparePage() {
  const { addToCart } = useShop();

  // Pick first two catalog items as defaults
  const [productA, setProductA] = useState<ProductItem>(INITIAL_PRODUCTS[0]);
  const [productB, setProductB] = useState<ProductItem>(INITIAL_PRODUCTS[1] || INITIAL_PRODUCTS[0]);

  return (
    <main className="min-h-screen bg-[#f8f9fa] flex flex-col justify-between font-sans">
      <Navbar />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-8 flex-1 w-full">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#ff6600]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-bold">Compare Components</span>
        </div>

        {/* Title */}
        <div className="bg-white border rounded-xl p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
          <div>
            <div className="flex items-center gap-2">
              <Shuffle className="w-5 h-5 text-[#ff6600]" />
              <h1 className="text-xl sm:text-2xl font-black text-gray-900">Compare Hardware Components</h1>
            </div>
            <p className="text-xs text-gray-500 mt-1">Side-by-side comparison of features, pricing, and technical parameters</p>
          </div>
        </div>

        {/* Comparison Selectors and Grid */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            
            {/* Column 1: Feature Labels */}
            <div className="p-6 bg-gray-50/50 flex flex-col justify-between hidden md:flex">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Parameter</span>
                <h3 className="text-base font-black text-gray-900 mt-2">Technical Specification</h3>
              </div>

              <div className="space-y-6 text-xs font-semibold text-gray-600 py-8">
                <div className="h-10 flex items-center">Category</div>
                <div className="h-10 flex items-center">Product SKU</div>
                <div className="h-10 flex items-center">Selling Price</div>
                <div className="h-10 flex items-center">MRP Discount</div>
                <div className="h-10 flex items-center">Availability</div>
                <div className="h-10 flex items-center">Customer Rating</div>
                <div className="h-10 flex items-center">Overview</div>
              </div>

              <div className="pt-4 border-t border-gray-200 text-[11px] text-gray-400">
                Click Add to Cart to purchase either component.
              </div>
            </div>

            {/* Column 2: Component A */}
            <div className="p-6 flex flex-col justify-between space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1.5">Select First Component</label>
                <select
                  value={productA.id}
                  onChange={(e) => {
                    const found = INITIAL_PRODUCTS.find((p) => p.id === e.target.value);
                    if (found) setProductA(found);
                  }}
                  className="w-full border rounded-lg px-3 py-2 text-xs font-medium outline-none focus:border-[#ff6600] bg-white text-gray-800"
                >
                  {INITIAL_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>

                <div className="w-full h-40 flex items-center justify-center p-2 my-4 bg-white border rounded-xl overflow-hidden">
                  <img src={productA.image_url} alt={productA.name} className="max-h-full max-w-full object-contain" />
                </div>

                <h4 className="text-xs font-bold text-gray-900 line-clamp-2 min-h-[32px]">{productA.name}</h4>
              </div>

              <div className="space-y-6 text-xs py-4">
                <div className="h-10 flex items-center font-bold text-[#ff6600]">{productA.categoryName}</div>
                <div className="h-10 flex items-center font-mono text-gray-700">{productA.sku}</div>
                <div className="h-10 flex items-center font-black text-gray-900 text-sm">₹{productA.price.toFixed(2)}</div>
                <div className="h-10 flex items-center text-gray-500">
                  {productA.original_price > productA.price ? (
                    <span className="text-green-600 font-bold">
                      Save ₹{(productA.original_price - productA.price).toFixed(2)}
                    </span>
                  ) : (
                    "Regular Price"
                  )}
                </div>
                <div className="h-10 flex items-center">
                  <span className="text-green-700 bg-green-50 px-2 py-0.5 rounded text-[11px] font-bold flex items-center gap-1">
                    <Check className="w-3 h-3" /> In Stock ({productA.stock_count} units)
                  </span>
                </div>
                <div className="h-10 flex items-center text-amber-500 gap-1 font-bold">
                  ★ {productA.rating}.0 ({productA.reviews_count} reviews)
                </div>
                <div className="h-10 flex items-center text-[11px] text-gray-500 line-clamp-2">
                  {productA.description || "High-performance standard industrial component."}
                </div>
              </div>

              <button
                onClick={() => addToCart({
                  id: productA.id,
                  sku: productA.sku,
                  name: productA.name,
                  price: productA.price,
                  image_url: productA.image_url,
                })}
                className="w-full bg-[#24007a] hover:bg-[#1a0059] text-white text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition shadow-2xs"
              >
                <ShoppingCart className="w-3.5 h-3.5" /> Add Product A to Cart
              </button>
            </div>

            {/* Column 3: Component B */}
            <div className="p-6 flex flex-col justify-between space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1.5">Select Second Component</label>
                <select
                  value={productB.id}
                  onChange={(e) => {
                    const found = INITIAL_PRODUCTS.find((p) => p.id === e.target.value);
                    if (found) setProductB(found);
                  }}
                  className="w-full border rounded-lg px-3 py-2 text-xs font-medium outline-none focus:border-[#ff6600] bg-white text-gray-800"
                >
                  {INITIAL_PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>

                <div className="w-full h-40 flex items-center justify-center p-2 my-4 bg-white border rounded-xl overflow-hidden">
                  <img src={productB.image_url} alt={productB.name} className="max-h-full max-w-full object-contain" />
                </div>

                <h4 className="text-xs font-bold text-gray-900 line-clamp-2 min-h-[32px]">{productB.name}</h4>
              </div>

              <div className="space-y-6 text-xs py-4">
                <div className="h-10 flex items-center font-bold text-[#ff6600]">{productB.categoryName}</div>
                <div className="h-10 flex items-center font-mono text-gray-700">{productB.sku}</div>
                <div className="h-10 flex items-center font-black text-gray-900 text-sm">₹{productB.price.toFixed(2)}</div>
                <div className="h-10 flex items-center text-gray-500">
                  {productB.original_price > productB.price ? (
                    <span className="text-green-600 font-bold">
                      Save ₹{(productB.original_price - productB.price).toFixed(2)}
                    </span>
                  ) : (
                    "Regular Price"
                  )}
                </div>
                <div className="h-10 flex items-center">
                  <span className="text-green-700 bg-green-50 px-2 py-0.5 rounded text-[11px] font-bold flex items-center gap-1">
                    <Check className="w-3 h-3" /> In Stock ({productB.stock_count} units)
                  </span>
                </div>
                <div className="h-10 flex items-center text-amber-500 gap-1 font-bold">
                  ★ {productB.rating}.0 ({productB.reviews_count} reviews)
                </div>
                <div className="h-10 flex items-center text-[11px] text-gray-500 line-clamp-2">
                  {productB.description || "High-performance standard industrial component."}
                </div>
              </div>

              <button
                onClick={() => addToCart({
                  id: productB.id,
                  sku: productB.sku,
                  name: productB.name,
                  price: productB.price,
                  image_url: productB.image_url,
                })}
                className="w-full bg-[#ff6600] hover:bg-[#e65c00] text-white text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition shadow-2xs"
              >
                <ShoppingCart className="w-3.5 h-3.5" /> Add Product B to Cart
              </button>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}