"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, Heart, ShoppingCart, Star, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { INITIAL_PRODUCTS } from "@/lib/catalogData";

export default function NewArrivalsPage() {
  const [filterPrice, setFilterPrice] = useState(100000);

  const brandPartners = ["SeeedStudio", "Bambu Lab", "Sonoff", "Waveshare", "Dwin", "Creality", "Raspberry Pi", "Arduino"];

  const filtered = INITIAL_PRODUCTS.filter((p) => p.price <= filterPrice);

  return (
    <main className="min-h-screen bg-[#f8f9fa] flex flex-col justify-between font-sans">
      <Navbar />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-8 flex-1 w-full">
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
          <Link href="/" className="hover:text-[#ff6600]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-bold">New Arrivals</span>
        </div>

        {/* Brands Carousel Strip */}
        <div className="bg-white border rounded-xl p-4 mb-6">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Featured Partner Releases</h4>
          <div className="flex flex-wrap items-center gap-3">
            {brandPartners.map((b, i) => (
              <span key={i} className="text-xs font-semibold px-3 py-1 bg-gray-50 border rounded-md text-gray-700">
                {b}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-white border rounded-xl p-5 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#ff6600]" />
              <h1 className="text-xl sm:text-2xl font-black text-gray-900">Latest Products & Fresh Arrivals</h1>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">Showing {filtered.length} recent additions to ElectroKart catalog</p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-gray-500 font-medium">Max Price:</span>
            <input
              type="range"
              min="100"
              max="10000"
              step="100"
              value={filterPrice}
              onChange={(e) => setFilterPrice(Number(e.target.value))}
              className="accent-[#ff6600]"
            />
            <span className="font-bold text-gray-800">₹{filterPrice}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
          {filtered.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-lg border border-gray-200 hover:border-[#ff6600] p-3 flex flex-col justify-between shadow-2xs hover:shadow-md transition relative group"
            >
              <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono mb-1">
                <span>{p.sku}</span>
                <Heart className="w-3.5 h-3.5 hover:text-red-500 cursor-pointer" />
              </div>

              <div className="w-full h-32 flex items-center justify-center my-1 overflow-hidden">
                <img src={p.image_url} alt={p.name} className="max-h-full max-w-full object-contain group-hover:scale-105 transition" />
              </div>

              <h4 className="text-xs font-semibold text-gray-800 line-clamp-2 min-h-[32px] group-hover:text-[#ff6600] mt-1">
                {p.name}
              </h4>

              <div className="flex items-center gap-1 my-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400" />
                ))}
                <span className="text-[10px] text-gray-400 font-sans ml-1">({p.reviews_count})</span>
              </div>

              <div className="pt-2 border-t flex flex-col gap-1.5">
                <span className="text-sm font-bold text-gray-900">₹{p.price.toLocaleString("en-IN")}.00</span>
                <button className="w-full bg-[#f8f9fa] hover:bg-[#ff6600] text-gray-700 hover:text-white border border-gray-300 hover:border-[#ff6600] py-1.5 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition">
                  <ShoppingCart className="w-3.5 h-3.5" /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}