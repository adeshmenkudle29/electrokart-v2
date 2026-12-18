"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingCart, Search, Star } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import {
  supabase,
  FALLBACK_PRODUCTS,
  type ProductItem,
} from "@/lib/supabase";

export default function ShopPage() {
  const { addToCart, setIsCartOpen } = useShop();
  const [products, setProducts] = useState<ProductItem[]>(FALLBACK_PRODUCTS);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    let active = true;

    async function loadAllProducts() {
      if (supabase) {
        const { data } = await supabase
          .from("products")
          .select("*")
          .order("created_at", { ascending: false });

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

    loadAllProducts();
    return () => {
      active = false;
    };
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(products.map((p) => p.category))),
  ];

  const filtered = products.filter((p) => {
    const matchesCat =
      selectedCategory === "All" || p.category === selectedCategory;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const handleAdd = (product: ProductItem) => {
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
    <div className="min-h-screen bg-[#f8f9fa] font-sans pb-16">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 sm:px-10 py-5">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-gray-900">All Products</h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Showing {filtered.length} component{filtered.length === 1 ? "" : "s"}
            </p>
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, SKU, or category..."
              className="w-full border border-gray-300 rounded-xl pl-9 pr-3 py-2 text-xs outline-none focus:border-[#24007a]"
            />
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-10 pt-6">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold border transition ${
                selectedCategory === cat
                  ? "bg-[#24007a] text-white border-[#24007a]"
                  : "bg-white text-gray-600 border-gray-200 hover:border-[#24007a]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((product) => {
            const primaryImage =
              product.images?.[0] || FALLBACK_PRODUCTS[0].images[0];
            const productHref = `/product/${product.slug}`;

            return (
              <div
                key={product.id}
                className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col justify-between shadow-2xs hover:border-[#24007a] hover:shadow-md transition"
              >
                <div>
                  <Link
                    href={productHref}
                    className="block h-48 bg-gray-50 rounded-xl p-4 mb-3.5 overflow-hidden"
                  >
                    <img
                      src={primaryImage}
                      alt={product.name}
                      className="w-full h-full object-contain hover:scale-105 transition duration-200"
                    />
                  </Link>

                  <div className="flex items-center justify-between text-[10px] text-gray-400 font-semibold mb-1">
                    <span className="truncate">{product.category}</span>
                    <span className="font-mono">SKU: {product.sku}</span>
                  </div>

                  <Link href={productHref}>
                    <h2 className="text-xs sm:text-sm font-bold text-gray-900 line-clamp-2 hover:text-[#24007a] transition">
                      {product.name}
                    </h2>
                  </Link>

                  <div className="flex items-center gap-1 text-amber-400 mt-1.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400" />
                    ))}
                  </div>
                </div>

                <div className="pt-3.5 mt-3.5 border-t border-gray-100 flex items-center justify-between gap-2">
                  <span className="text-base font-black text-gray-900">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>

                  <button
                    type="button"
                    disabled={!product.in_stock}
                    onClick={() => handleAdd(product)}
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
      </div>
    </div>
  );
}