"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Trash2, ExternalLink, Database } from "lucide-react";
import {
  supabase,
  FALLBACK_PRODUCTS,
  type ProductItem,
} from "@/lib/supabase";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState("");
  const [brand, setBrand] = useState("Generic");
  const [category, setCategory] = useState("Development Boards");
  const [tags, setTags] = useState("IoT, Electronics");
  const [inStock, setInStock] = useState(true);
  const [description, setDescription] = useState("");
  const [highlightsText, setHighlightsText] = useState("");
  const [photoUrls, setPhotoUrls] = useState<string[]>([
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=800&q=80",
  ]);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const loadProducts = async () => {
    if (supabase) {
      const { data } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });
      if (data && data.length > 0) {
        setProducts(data);
        return;
      }
    }

    try {
      const local = JSON.parse(
        localStorage.getItem("electrokart_products") || "[]"
      );
      setProducts([...local, ...FALLBACK_PRODUCTS]);
    } catch (_) {
      setProducts(FALLBACK_PRODUCTS);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handlePhotoChange = (idx: number, val: string) => {
    setPhotoUrls((prev) => prev.map((u, i) => (i === idx ? val : u)));
  };

  const handleAddPhotoField = () => {
    setPhotoUrls((prev) => [...prev, ""]);
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const validPhotos = photoUrls.map((u) => u.trim()).filter(Boolean);
    if (validPhotos.length < 4) {
      setStatusMsg("Please provide at least 4 photo URLs for the product.");
      return;
    }

    const slug = `${name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")}-${Date.now().toString().slice(-4)}`;

    const newItem: ProductItem = {
      id: `${Date.now()}`,
      slug,
      sku: sku.trim() || `SKU-${Math.floor(100000 + Math.random() * 900000)}`,
      name: name.trim(),
      price: Number(price) || 0,
      reward_points: Math.max(1, Math.floor((Number(price) || 0) / 100)),
      in_stock: inStock,
      brand: brand.trim() || "Generic",
      mpn: "N/A",
      category: category.trim() || "Development Boards",
      tags: tags.trim() || "Electronics",
      images: validPhotos,
      highlights: highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      description: description.trim(),
    };

    if (supabase) {
      const { error } = await supabase.from("products").insert([
        {
          slug: newItem.slug,
          sku: newItem.sku,
          name: newItem.name,
          price: newItem.price,
          reward_points: newItem.reward_points,
          in_stock: newItem.in_stock,
          brand: newItem.brand,
          mpn: newItem.mpn,
          category: newItem.category,
          tags: newItem.tags,
          images: newItem.images,
          highlights: newItem.highlights,
          description: newItem.description,
        },
      ]);

      if (error) {
        setStatusMsg(`Supabase error: ${error.message}`);
        return;
      }
      setStatusMsg(`Saved "${newItem.name}" to Supabase!`);
      await loadProducts();
    } else {
      const existing = JSON.parse(
        localStorage.getItem("electrokart_products") || "[]"
      );
      localStorage.setItem(
        "electrokart_products",
        JSON.stringify([newItem, ...existing])
      );
      setStatusMsg(`Saved "${newItem.name}" locally (add Supabase keys to .env.local for DB).`);
      setProducts((prev) => [newItem, ...prev]);
    }

    setName("");
    setSku("");
    setPrice("");
    setDescription("");
    setHighlightsText("");
  };

  const handleDelete = async (item: ProductItem) => {
    if (supabase) {
      await supabase.from("products").delete().eq("id", item.id);
      await loadProducts();
    } else {
      const existing: ProductItem[] = JSON.parse(
        localStorage.getItem("electrokart_products") || "[]"
      );
      const filtered = existing.filter((p) => p.id !== item.id);
      localStorage.setItem("electrokart_products", JSON.stringify(filtered));
      setProducts((prev) => prev.filter((p) => p.id !== item.id));
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans py-8 px-4 sm:px-8">
      <div className="max-w-[1300px] mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
              <Database className="w-6 h-6 text-[#24007a]" />
              <span>Admin — Add & Manage Products</span>
            </h1>
            <p className="text-xs text-gray-500">
              {supabase
                ? "Connected to Supabase PostgreSQL"
                : "Local preview mode (configure NEXT_PUBLIC_SUPABASE_URL & ANON_KEY in .env.local)"}
            </p>
          </div>
          <Link
            href="/admin/pcb-orders"
            className="bg-[#24007a] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#1a0059] transition"
          >
            PCB Manufacturing Orders
          </Link>
        </div>

        {statusMsg && (
          <div className="bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold px-4 py-3 rounded-xl">
            {statusMsg}
          </div>
        )}

        {/* Add Product Form */}
        <form
          onSubmit={handleCreateProduct}
          className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 text-xs shadow-2xs"
        >
          <h2 className="text-base font-black text-gray-900">
            Add New Product (4+ Photos)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="font-bold text-gray-700 block mb-1">
                Product Title*
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. ESP32-S3 DevKitC-1 Dual USB Type-C Board"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
              />
            </div>

            <div>
              <label className="font-bold text-gray-700 block mb-1">
                Price (₹)*
              </label>
              <input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="549"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
              />
            </div>

            <div>
              <label className="font-bold text-gray-700 block mb-1">SKU</label>
              <input
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="835801"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
              />
            </div>

            <div>
              <label className="font-bold text-gray-700 block mb-1">Brand</label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
              />
            </div>

            <div>
              <label className="font-bold text-gray-700 block mb-1">
                Category
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
              />
            </div>
          </div>

          {/* 4+ Photo URLs */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="font-bold text-gray-700">
                Product Photo URLs (Minimum 4 required)
              </label>
              <button
                type="button"
                onClick={handleAddPhotoField}
                className="text-[#24007a] font-bold inline-flex items-center gap-1 hover:underline"
              >
                <Plus className="w-3.5 h-3.5" /> Add Another Photo
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {photoUrls.map((url, idx) => (
                <input
                  key={idx}
                  type="url"
                  required={idx < 4}
                  value={url}
                  onChange={(e) => handlePhotoChange(idx, e.target.value)}
                  placeholder={`Photo ${idx + 1} URL (https://...)`}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-gray-700 block mb-1">
                Key Highlights (One per line)
              </label>
              <textarea
                rows={3}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                placeholder={"1. Operating Voltage: 5V DC\n2. Built-in Wi-Fi & BLE"}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
              />
            </div>

            <div>
              <label className="font-bold text-gray-700 block mb-1">
                Full Description*
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detailed description of the module, features, and applications..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="inline-flex items-center gap-2 font-semibold text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                className="accent-[#24007a]"
              />
              In Stock
            </label>

            <button
              type="submit"
              className="bg-[#ff6600] hover:bg-[#e65c00] text-white font-black px-6 py-2.5 rounded-xl transition"
            >
              Publish Product
            </button>
          </div>
        </form>

        {/* Existing Products List */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs">
          <div className="px-6 py-4 border-b border-gray-200 font-black text-sm text-gray-900">
            Catalog Products ({products.length})
          </div>
          <div className="divide-y divide-gray-100">
            {products.map((item) => (
              <div
                key={item.id}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={item.images?.[0]}
                    alt={item.name}
                    className="w-12 h-12 object-contain border border-gray-200 rounded-lg p-1 bg-white shrink-0"
                  />
                  <div>
                    <p className="font-bold text-gray-900">{item.name}</p>
                    <p className="text-[11px] text-gray-500">
                      SKU: {item.sku} • ₹{item.price} •{" "}
                      {item.images?.length || 0} photos • {item.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <Link
                    href={`/product/${item.slug}`}
                    className="px-3 py-1.5 rounded-lg border border-gray-200 text-[#24007a] font-bold inline-flex items-center gap-1 hover:bg-purple-50"
                  >
                    <span>View Page</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    className="p-1.5 rounded-lg border border-gray-200 text-red-500 hover:bg-red-50"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}