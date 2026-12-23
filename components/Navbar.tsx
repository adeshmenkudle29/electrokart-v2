"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  Phone,
  GitCompare,
  Package,
  MapPin,
  ChevronDown,
} from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { searchCatalogProducts } from "@/lib/searchProducts";
import type { ProductItem } from "@/lib/supabase";
import SocialIcons from "@/components/SocialIcons";
import { BUSINESS } from "@/lib/site";

const MAIN_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Forum", href: "/forum" },
  { label: "Bulk Enquiry", href: "/bulk-enquiry" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Blogs", href: "/blogs" },
];

// Highlights the menu item for the page you are on (product pages count as Shop)
function isActiveLink(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/shop") return pathname.startsWith("/shop") || pathname.startsWith("/product");
  return pathname.startsWith(href);
}

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { cart, cartSubtotal, addToCart, setIsCartOpen } = useShop();

  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<ProductItem[]>([]);
  const [searching, setSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const searchBoxRef = useRef<HTMLDivElement>(null);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Debounced search against Supabase + localStorage + fallback products
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setResults([]);
      setSearching(false);
      return;
    }

    let active = true;
    setSearching(true);
    setShowDropdown(true);

    const timer = setTimeout(async () => {
      try {
        const matches = await searchCatalogProducts(trimmed);
        if (active) {
          setResults(matches);
        }
      } catch (_) {
        if (active) {
          setResults([]);
        }
      } finally {
        if (active) {
          setSearching(false);
        }
      }
    }, 180);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [searchQuery]);

  // Close search dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setShowDropdown(false);
    router.push(`/shop?search=${encodeURIComponent(trimmed)}`);
  };

  const handleAddFromSearch = (
    e: React.MouseEvent,
    item: ProductItem
  ) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: item.id,
      sku: item.sku,
      name: item.name,
      price: item.price,
      image_url: item.images?.[0] || "",
    });
    setIsCartOpen(true);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 font-sans">
      {/* 1. Top Support & Social Links Strip */}
      <div className="bg-white border-b border-gray-100 px-4 sm:px-8 py-1.5 text-[11px] text-gray-600">
        <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-gray-700" />
            <a href={`tel:+91${BUSINESS.phoneRaw}`} className="font-bold text-gray-900 hover:text-[#ff6600]">{BUSINESS.phone}</a>
            <span className="text-gray-500">Customer Support</span>
          </div>

          <SocialIcons className="hidden sm:flex" size="w-4 h-4" tone="text-gray-600" />
        </div>
      </div>

      {/* 2. Main Header Row */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-[#24007a] flex items-center justify-center text-[#ff6600] font-black text-lg">
            ⚡
          </div>
          <span className="text-xl sm:text-2xl font-black tracking-tight text-[#ff6600]">
            ELECTRO<span className="text-[#24007a]">KART</span>
            <span className="text-xs font-extrabold text-[#24007a]"></span>
          </span>
        </Link>

        {/* Orange-Bordered Pill Search Bar + Live Dropdown with Add to Cart */}
        <div ref={searchBoxRef} className="relative flex-1 max-w-2xl">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center border border-[#ff6600] rounded-full overflow-hidden bg-white px-1 py-1 focus-within:ring-2 focus-within:ring-orange-200 transition"
          >
            <Search className="w-4 h-4 text-gray-400 ml-3 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => {
                if (searchQuery.trim()) setShowDropdown(true);
              }}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search servo motor 9g, ESP32, Arduino UNO, Drone parts..."
              className="w-full px-3 py-1.5 text-xs sm:text-sm outline-none text-gray-800 bg-transparent"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setResults([]);
                  setShowDropdown(false);
                }}
                aria-label="Clear search"
                className="px-2 text-gray-400 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="bg-[#24007a] hover:bg-[#1a0059] text-white text-xs font-bold px-5 py-2 rounded-full transition shrink-0"
            >
              Search
            </button>
          </form>

          {/* Search Results Dropdown */}
          {showDropdown && searchQuery.trim() !== "" && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden">
              {/* Dropdown Header */}
              <div className="px-4 py-2.5 border-b border-gray-100 flex items-center justify-between text-[11px] font-bold">
                <span className="text-gray-500 uppercase tracking-wider">
                  {searching
                    ? "Searching..."
                    : `Suggested Products (${results.length} Match${
                        results.length === 1 ? "" : "es"
                      })`}
                </span>
                {results.length > 0 && (
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className="text-[#ff6600] hover:underline uppercase"
                  >
                    View All Results &gt;
                  </button>
                )}
              </div>

              <div className="max-h-96 overflow-y-auto divide-y divide-gray-100">
                {searching ? (
                  <p className="p-4 text-xs text-gray-500">
                    Searching products...
                  </p>
                ) : results.length === 0 ? (
                  <div className="p-5 text-center text-xs text-gray-500">
                    <p className="font-bold text-gray-800">
                      No matching components found for &ldquo;{searchQuery}&rdquo;
                    </p>
                    <p className="mt-1">
                      Try searching for ESP32, Arduino, Ultrasonic, Servo, Relay,
                      or Breadboard.
                    </p>
                  </div>
                ) : (
                  results.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-gray-50 transition"
                    >
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={() => {
                          setShowDropdown(false);
                          setSearchQuery("");
                        }}
                        className="flex items-center gap-3 min-w-0 flex-1"
                      >
                        <img
                          src={item.images?.[0]}
                          alt={item.name}
                          className="w-11 h-11 object-contain rounded-lg border border-gray-200 bg-white p-1 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-gray-900 truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-gray-500 truncate">
                            <span className="font-mono">{item.sku}</span> •{" "}
                            <span className="text-[#24007a] font-semibold">
                              {item.category}
                            </span>
                          </p>
                        </div>
                      </Link>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs sm:text-sm font-black text-gray-900">
                          ₹{item.price.toLocaleString("en-IN")}
                        </span>

                        <button
                          type="button"
                          onClick={(e) => handleAddFromSearch(e, item)}
                          className="bg-[#ff6600] hover:bg-[#e65c00] text-white text-xs font-bold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition shadow-2xs"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0 text-xs">
          <Link
            href="/compare"
            className="hidden md:flex items-center gap-1 text-gray-700 hover:text-[#24007a] font-semibold"
          >
            <GitCompare className="w-4 h-4" />
            <span>Compare</span>
          </Link>

          <Link
            href="/orders"
            className="hidden md:flex items-center gap-1 text-gray-700 hover:text-[#24007a] font-semibold"
          >
            <Package className="w-4 h-4" />
            <span>Orders</span>
          </Link>

          <Link
            href="/account"
            aria-label="Address"
            className="text-gray-700 hover:text-[#24007a]"
          >
            <MapPin className="w-4 h-4" />
          </Link>

          <Link
            href="/login"
            aria-label="Account"
            className="text-gray-700 hover:text-[#24007a]"
          >
            <User className="w-4 h-4" />
          </Link>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative text-gray-700 hover:text-[#24007a]"
          >
            <Heart className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 text-left group"
          >
            <div className="relative">
              <ShoppingCart className="w-5 h-5 text-[#ff6600]" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#24007a] text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <div className="hidden sm:block leading-tight">
              <span className="block text-[10px] text-gray-400">Subtotal:</span>
              <span className="block font-black text-gray-900">
                ₹{cartSubtotal.toFixed(2)}
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-1.5 rounded-lg border border-gray-200 text-gray-700"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* 3. Navigation Links Row */}
      <nav className="border-t border-gray-100 bg-white px-4 sm:px-8">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between py-2.5 text-xs font-bold text-gray-700">
          <div className="flex items-center gap-5 overflow-x-auto">
            <div className="relative">
              <button
                type="button"
                onClick={() => setCategoriesOpen(!categoriesOpen)}
                className="flex items-center gap-1.5 text-gray-900 hover:text-[#ff6600] whitespace-nowrap"
              >
                <Menu className="w-4 h-4" />
                <span>All Categories</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {categoriesOpen && (
                <div
                  onMouseLeave={() => setCategoriesOpen(false)}
                  className="absolute left-0 top-full mt-2 w-60 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-50"
                >
                  <Link
                    href="/pcb-manufacturing"
                    onClick={() => setCategoriesOpen(false)}
                    className="block px-4 py-2 hover:bg-gray-50 text-gray-800"
                  >
                    PCB Manufacturing
                  </Link>
                  <Link
                    href="/3d-printing"
                    onClick={() => setCategoriesOpen(false)}
                    className="block px-4 py-2 hover:bg-gray-50 text-gray-800"
                  >
                    3D Printing Service
                  </Link>
                  <Link
                    href="/custom-battery-pack"
                    onClick={() => setCategoriesOpen(false)}
                    className="block px-4 py-2 hover:bg-gray-50 text-gray-800"
                  >
                    Custom Battery Pack
                  </Link>
                  <Link
                    href="/shop"
                    onClick={() => setCategoriesOpen(false)}
                    className="block px-4 py-2 hover:bg-gray-50 text-gray-800"
                  >
                    All Components
                  </Link>
                </div>
              )}
            </div>

            {MAIN_LINKS.map((link) => {
              const active = isActiveLink(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    active
                      ? "text-[#ff6600] border-b-2 border-[#ff6600] pb-1 whitespace-nowrap"
                      : "hover:text-[#ff6600] whitespace-nowrap"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </header>
  );
}
