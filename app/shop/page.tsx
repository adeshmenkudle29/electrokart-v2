"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Search,
  ShoppingCart,
  Heart,
  Star,
  ChevronRight,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { INITIAL_PRODUCTS, CATEGORIES_LIST, ProductItem } from "@/lib/catalogData";
import { useShop } from "@/context/ShopContext";

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addToCart, addToWishlist } = useShop();

  const catParam = searchParams.get("cat") || searchParams.get("category") || "all";
  const queryParam = searchParams.get("q") || "";

  const [allProducts, setAllProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [selectedCat, setSelectedCat] = useState<string>(catParam);
  const [searchInput, setSearchInput] = useState<string>(queryParam);
  const [sortBy, setSortBy] = useState<string>("featured");

  // Sync URL params when navigating from Mega Menu or Top Search Bar
  useEffect(() => {
    setSelectedCat(catParam);
    setSearchInput(queryParam);
  }, [catParam, queryParam]);

  // Merge any custom admin-added products from localStorage if present
  useEffect(() => {
    try {
      const saved = localStorage.getItem("electrokart_catalog_v2");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > INITIAL_PRODUCTS.length) {
          setAllProducts(parsed);
        }
      }
    } catch (_) {}
  }, []);

  const handleCategorySelect = (slug: string) => {
    setSelectedCat(slug);
    const params = new URLSearchParams();
    if (slug !== "all") params.set("cat", slug);
    if (searchInput.trim()) params.set("q", searchInput.trim());
    router.push(`/shop${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedCat !== "all") params.set("cat", selectedCat);
    if (searchInput.trim()) params.set("q", searchInput.trim());
    router.push(`/shop${params.toString() ? `?${params.toString()}` : ""}`);
  };

  // Filter logic
  const filteredProducts = allProducts
    .filter((product) => {
      const matchesCat =
        selectedCat === "all" || product.categorySlug === selectedCat;

      const q = searchInput.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.categoryName.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);

      return matchesCat && matchesQuery;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  const activeCategoryObj = CATEGORIES_LIST.find((c) => c.slug === selectedCat);

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-6 flex-1 w-full">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-5">
        <Link href="/" className="hover:text-[#ff6600]">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/shop" onClick={() => handleCategorySelect("all")} className="hover:text-[#ff6600]">
          Shop
        </Link>
        {activeCategoryObj && (
          <>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-900 font-bold">{activeCategoryObj.name}</span>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: All Categories Filter */}
        <aside className="lg:col-span-3 bg-white border border-gray-200 rounded-xl p-4 shadow-2xs">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-900 uppercase tracking-wider">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#ff6600]" />
              <span>Product Categories</span>
            </div>
            {selectedCat !== "all" && (
              <button
                onClick={() => handleCategorySelect("all")}
                className="text-[11px] text-[#ff6600] hover:underline font-semibold"
              >
                Reset
              </button>
            )}
          </div>

          <ul className="space-y-1 text-xs">
            <li>
              <button
                onClick={() => handleCategorySelect("all")}
                className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between transition ${
                  selectedCat === "all"
                    ? "bg-[#24007a] text-white font-bold"
                    : "text-gray-700 hover:bg-orange-50 hover:text-[#ff6600]"
                }`}
              >
                <span>All Electronics Components</span>
                <span className="text-[10px] opacity-80">({allProducts.length})</span>
              </button>
            </li>

            {CATEGORIES_LIST.map((cat) => {
              const count = allProducts.filter((p) => p.categorySlug === cat.slug).length;
              const isSelected = selectedCat === cat.slug;
              return (
                <li key={cat.slug}>
                  <button
                    onClick={() => handleCategorySelect(cat.slug)}
                    className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between gap-2 transition ${
                      isSelected
                        ? "bg-[#ff6600] text-white font-bold"
                        : "text-gray-700 hover:bg-orange-50 hover:text-[#ff6600]"
                    }`}
                  >
                    <span className="truncate">{cat.name}</span>
                    <span className="text-[10px] opacity-80 shrink-0">({count})</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Right Main Product Grid */}
        <div className="lg:col-span-9 space-y-4">
          {/* Header Banner & Search/Sort Controls */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-5 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-lg sm:text-xl font-black text-gray-900">
                  {activeCategoryObj ? activeCategoryObj.name : "All Electronic Components & Robotics"}
                </h1>
                <p className="text-xs text-gray-500 mt-0.5">
                  {activeCategoryObj
                    ? activeCategoryObj.description
                    : "Showing genuine microcontrollers, sensors, motors, drone parts, and prototyping tools"}
                </p>
              </div>

              <span className="text-xs font-bold text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full shrink-0 self-start">
                {filteredProducts.length} {filteredProducts.length === 1 ? "Product" : "Products"}
              </span>
            </div>

            {/* Filter & Sort Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-gray-100">
              <form onSubmit={handleSearchSubmit} className="flex-1 flex items-center border border-gray-300 rounded-lg px-3 py-1.5 bg-gray-50 focus-within:bg-white focus-within:border-[#ff6600] transition">
                <Search className="w-3.5 h-3.5 text-gray-400 mr-2 shrink-0" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Filter by name, SKU (e.g. EK-ESP32), or spec..."
                  className="w-full text-xs text-gray-800 bg-transparent outline-none"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchInput("");
                      handleCategorySelect(selectedCat);
                    }}
                    className="text-gray-400 hover:text-gray-600 ml-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </form>

              <div className="flex items-center gap-2 text-xs">
                <label className="text-gray-500 font-medium shrink-0">Sort by:</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-1.5 text-xs font-semibold text-gray-800 bg-white outline-none focus:border-[#ff6600]"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Product Cards Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-12 text-center space-y-3">
              <p className="text-sm font-bold text-gray-800">No matching components found</p>
              <p className="text-xs text-gray-500">
                Try clearing your search filter or browsing another category from the left menu.
              </p>
              <button
                onClick={() => {
                  setSearchInput("");
                  handleCategorySelect("all");
                }}
                className="bg-[#ff6600] text-white text-xs font-bold px-5 py-2 rounded-lg hover:bg-[#e65c00] transition"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredProducts.map((p) => {
                const discountPct =
                  p.original_price > p.price
                    ? Math.round(((p.original_price - p.price) / p.original_price) * 100)
                    : 0;

                return (
                  <div
                    key={p.id}
                    className="bg-white rounded-xl border border-gray-200 hover:border-[#ff6600] p-3.5 flex flex-col justify-between shadow-2xs hover:shadow-md transition group"
                  >
                    <div>
                      {/* Top SKU + Discount + Wishlist */}
                      <div className="flex items-center justify-between text-[10px] mb-1.5">
                        <span className="font-mono text-gray-400 uppercase">{p.sku}</span>
                        <div className="flex items-center gap-1.5">
                          {discountPct > 0 && (
                            <span className="bg-green-50 text-green-700 font-bold px-1.5 py-0.5 rounded">
                              {discountPct}% OFF
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              addToWishlist({
                                id: p.id,
                                sku: p.sku,
                                name: p.name,
                                price: p.price,
                                image_url: p.image_url,
                              })
                            }
                            aria-label="Add to Wishlist"
                            className="text-gray-400 hover:text-red-500 transition"
                          >
                            <Heart className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Image */}
                      <div className="w-full h-36 bg-white flex items-center justify-center my-2 overflow-hidden">
                        <img
                          src={p.image_url}
                          alt={p.name}
                          className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-200"
                        />
                      </div>

                      {/* Category Tag */}
                      <span className="text-[10px] font-semibold text-[#24007a] bg-purple-50 px-2 py-0.5 rounded inline-block mb-1">
                        {p.categoryName}
                      </span>

                      {/* Product Title */}
                      <h3 className="text-xs font-bold text-gray-900 line-clamp-2 min-h-[32px] group-hover:text-[#ff6600] transition">
                        {p.name}
                      </h3>

                      {/* Rating */}
                      <div className="flex items-center gap-1 my-1.5">
                        <div className="flex text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${i < p.rating ? "fill-amber-400" : "text-gray-200"}`}
                            />
                          ))}
                        </div>
                        <span className="text-[10px] text-gray-500">({p.reviews_count})</span>
                      </div>
                    </div>

                    {/* Price & Cart Button */}
                    <div className="pt-2.5 border-t border-gray-100 space-y-2">
                      <div className="flex items-baseline justify-between">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-sm font-black text-gray-900">
                            ₹{p.price.toLocaleString("en-IN")}.00
                          </span>
                          {p.original_price > p.price && (
                            <span className="text-[11px] text-gray-400 line-through">
                              ₹{p.original_price.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-semibold text-green-600">In Stock</span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          addToCart({
                            id: p.id,
                            sku: p.sku,
                            name: p.name,
                            price: p.price,
                            image_url: p.image_url,
                          })
                        }
                        className="w-full bg-[#24007a] hover:bg-[#ff6600] text-white py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-[#f8f9fa] flex flex-col justify-between font-sans">
      <Navbar />
      <Suspense fallback={<div className="p-12 text-center text-xs text-gray-500">Loading catalog...</div>}>
        <ShopContent />
      </Suspense>
      <Footer />
    </main>
  );
}