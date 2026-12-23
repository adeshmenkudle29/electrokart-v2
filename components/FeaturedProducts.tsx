"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingCart, Eye, Heart, Star } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import {
  supabase,
  FALLBACK_PRODUCTS,
  type ProductItem,
} from "@/lib/supabase";

export default function FeaturedProducts() {
  const { addToCart, setIsCartOpen } = useShop();
  const [products, setProducts] = useState<ProductItem[]>(FALLBACK_PRODUCTS);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  useEffect(() => {
    let active = true;

    async function loadFeatured() {
      if (supabase) {
        const { data } = await supabase
          .from("products")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(8);

        if (active && data && data.length > 0) {
          setProducts(
            data.map((row) => ({
              ...row,
              price: Number(row.price),
              images:
                Array.isArray(row.images) && row.images.length > 0
                  ? row.images
                  : FALLBACK_PRODUCTS[0].images,
              highlights: Array.isArray(row.highlights) ? row.highlights : [],
            }))
          );
          return;
        }
      }

      try {
        const localSaved: ProductItem[] = JSON.parse(
          localStorage.getItem("electrokart_products") || "[]"
        );
        if (active && localSaved.length > 0) {
          setProducts([...localSaved, ...FALLBACK_PRODUCTS]);
        }
      } catch (_) {}
    }

    loadFeatured();
    return () => {
      active = false;
    };
  }, []);

  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

  const visibleProducts =
    activeFilter === "All"
      ? products
      : products.filter((p) => p.category === activeFilter);

  const handleQuickAdd = (product: ProductItem) => {
    addToCart({
      id: product.id,
      sku: product.sku,
      name: product.name,
      price: product.price,
      image_url: product.images?.[0] || FALLBACK_PRODUCTS[0].images[0],
    });
    setIsCartOpen(true);
  };

  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10">
      {/* Section Header & Category Filter Pills */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-gray-900">
            Featured Components & Modules
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Click any product to view 4+ photos, specs, and datasheet
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                activeFilter === cat
                  ? "bg-[#24007a] text-white border-[#24007a]"
                  : "bg-white text-gray-600 border-gray-200 hover:border-[#24007a]"
              }`}
            >
              {cat}
            </button>
          ))}
          <Link
            href="/shop"
            className="text-xs font-bold text-[#ff6600] hover:underline ml-2"
          >
            View All &gt;
          </Link>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {visibleProducts.map((product) => {
          const primaryImage =
            product.images?.[0] || FALLBACK_PRODUCTS[0].images[0];
          const productHref = `/product/${product.slug}`;

          return (
            <div
              key={product.id}
              className="group bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-2xs hover:border-[#24007a] hover:shadow-md transition"
            >
              <div>
                {/* Clickable Image Box */}
                <div className="relative h-48 bg-gray-50 rounded-xl flex items-center justify-center p-4 mb-3.5 overflow-hidden">
                  <Link
                    href={productHref}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <img
                      src={primaryImage}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-200"
                    />
                  </Link>

                  <span
                    className={`absolute top-2.5 left-2.5 text-[10px] font-black px-2 py-0.5 rounded ${
                      product.in_stock
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {product.in_stock ? "In Stock" : "Out of Stock"}
                  </span>

                  <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition">
                    <Link
                      href={productHref}
                      aria-label={`View ${product.name}`}
                      className="w-7 h-7 rounded-lg bg-white border border-gray-200 text-gray-700 hover:text-[#24007a] flex items-center justify-center shadow-2xs"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      aria-label="Add to wishlist"
                      className="w-7 h-7 rounded-lg bg-white border border-gray-200 text-gray-700 hover:text-red-500 flex items-center justify-center shadow-2xs"
                    >
                      <Heart className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Category & SKU */}
                <div className="flex items-center justify-between text-[10px] text-gray-400 font-semibold mb-1">
                  <span className="truncate">{product.category}</span>
                  <span className="font-mono">SKU: {product.sku}</span>
                </div>

                {/* Clickable Product Title */}
                <Link href={productHref}>
                  <h3 className="text-xs sm:text-sm font-bold text-gray-900 line-clamp-2 group-hover:text-[#24007a] transition leading-snug">
                    {product.name}
                  </h3>
                </Link>

                {/* Rating */}
                <div className="flex items-center gap-1 text-amber-400 mt-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400" />
                  ))}
                  <span className="text-[10px] text-gray-400 ml-1">
                    ({product.images?.length || 4} photos)
                  </span>
                </div>
              </div>

              {/* Price & Add to Cart */}
              <div className="pt-3.5 mt-3.5 border-t border-gray-100 flex items-center justify-between gap-2">
                <div>
                  <span className="text-base font-black text-gray-900">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                  <span className="block text-[10px] text-gray-400">
                    All taxes included
                  </span>
                </div>

                <button
                  type="button"
                  disabled={!product.in_stock}
                  onClick={() => handleQuickAdd(product)}
                  className="bg-[#24007a] hover:bg-[#ff6600] disabled:bg-gray-300 text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}