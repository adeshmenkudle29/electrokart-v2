"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Star, ShoppingCart, Heart, ChevronRight } from "lucide-react";
import { INITIAL_PRODUCTS, ProductItem } from "@/lib/catalogData";
import { useShop } from "@/context/ShopContext";

export default function FeaturedProducts() {
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS.slice(0, 4));
  const { addToCart, addToWishlist } = useShop();

  useEffect(() => {
    const saved = localStorage.getItem("electrokart_catalog_v2");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProducts(parsed.slice(0, 4));
        }
      } catch (_) {}
    }
  }, []);

  return (
    <section className="w-full bg-[#f8f9fa] py-4 px-6 sm:px-10 font-sans">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-200">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Featured Products
          </h2>
          <Link
            href="/shop"
            className="flex items-center gap-1 text-xs font-semibold text-[#ff6600] hover:text-[#e05a00] transition group"
          >
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3.5 items-stretch">
          {/* Welcome Promo Card */}
          <div className="bg-gradient-to-br from-[#f8f0ff] via-[#f1e6ff] to-[#edd9ff] border border-purple-200 rounded-lg p-5 flex flex-col justify-between shadow-xs">
            <div>
              <span className="text-[10px] font-bold tracking-wider text-purple-700 uppercase bg-purple-100 px-2 py-0.5 rounded">
                SPECIAL DEALS
              </span>
              <h3 className="text-lg font-black text-gray-900 leading-snug mt-2">
                Welcome To Our Store
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                Big Screens in Incredibly Slim Designs. Industrial precision hardware.
              </p>
              <Link
                href="/shop"
                className="mt-4 inline-block bg-[#24007a] hover:bg-[#1a0059] text-white text-[11px] font-bold px-4 py-2 rounded transition"
              >
                Shop Now
              </Link>
            </div>

            <div className="mt-4 flex items-center justify-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3612/3612544.png"
                alt="Hardware"
                className="w-24 h-24 object-contain opacity-85"
              />
            </div>
          </div>

          {/* 4 Featured Products Cards */}
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-lg border border-gray-200 hover:border-[#ff6600] p-3 flex flex-col justify-between shadow-xs hover:shadow-md transition duration-200 relative group"
            >
              <div className="flex items-center justify-between text-[11px] text-gray-400 font-medium mb-1">
                <span className="truncate uppercase font-mono text-[10px]">{p.sku}</span>
                <button
                  type="button"
                  onClick={() => addToWishlist({
                    id: p.id,
                    sku: p.sku,
                    name: p.name,
                    price: p.price,
                    image_url: p.image_url,
                  })}
                  aria-label="Wishlist"
                  className="text-gray-400 hover:text-red-500 transition"
                >
                  <Heart className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="w-full h-32 bg-white flex items-center justify-center my-1 overflow-hidden">
                <img
                  src={p.image_url}
                  alt={p.name}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-200"
                />
              </div>

              <div className="mt-1">
                <h4 className="text-xs font-semibold text-gray-800 line-clamp-2 min-h-[32px] group-hover:text-[#ff6600] transition">
                  {p.name}
                </h4>
              </div>

              <div className="flex items-center gap-1 my-1.5">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < (p.rating || 5) ? "fill-amber-400" : "text-gray-200"}`}
                    />
                  ))}
                </div>
                <span className="text-[10px] text-gray-500">({p.reviews_count || 10})</span>
              </div>

              <div className="pt-2 border-t border-gray-100 flex flex-col gap-1.5">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-sm font-bold text-gray-900">
                    ₹{Number(p.price).toLocaleString("en-IN")}.00
                  </span>
                  {p.original_price > p.price && (
                    <span className="text-[11px] text-gray-400 line-through">
                      ₹{Number(p.original_price).toLocaleString("en-IN")}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => addToCart({
                    id: p.id,
                    sku: p.sku,
                    name: p.name,
                    price: p.price,
                    image_url: p.image_url,
                  })}
                  className="w-full bg-[#f8f9fa] hover:bg-[#ff6600] text-gray-700 hover:text-white border border-gray-300 hover:border-[#ff6600] py-1.5 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}