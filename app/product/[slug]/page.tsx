"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  ShieldCheck,
  Truck,
  Banknote,
  Headphones,
  Package,
  FileDown,
} from "lucide-react";
import { useShop } from "@/context/ShopContext";
import {
  supabase,
  FALLBACK_PRODUCTS,
  type ProductItem,
} from "@/lib/supabase";

type TabId =
  | "description"
  | "specification"
  | "warranty"
  | "reviews"
  | "qa"
  | "attachments";

function ProductDetailContent() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const { addToCart, setIsCartOpen } = useShop();

  const [product, setProduct] = useState<ProductItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState("");
  const [deliveryMsg, setDeliveryMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>("description");

  useEffect(() => {
    let active = true;

    async function loadProduct() {
      setLoading(true);
      setActiveImageIdx(0);

      // 1. Check Supabase if configured
      if (supabase && params?.slug) {
        const { data } = await supabase
          .from("products")
          .select("*")
          .eq("slug", params.slug)
          .single();

        if (active && data) {
          const imgs =
            Array.isArray(data.images) && data.images.length > 0
              ? data.images
              : FALLBACK_PRODUCTS[0].images;
          setProduct({
            ...data,
            price: Number(data.price),
            images: imgs,
            highlights: Array.isArray(data.highlights) ? data.highlights : [],
          });
          setLoading(false);
          return;
        }
      }

      // 2. Check localStorage custom products added from Admin
      try {
        const localSaved: ProductItem[] = JSON.parse(
          localStorage.getItem("electrokart_products") || "[]"
        );
        const foundLocal = localSaved.find(
          (p) => p.slug === params?.slug || p.id === params?.slug
        );
        if (active && foundLocal) {
          setProduct(foundLocal);
          setLoading(false);
          return;
        }
      } catch (_) {}

      // 3. Fallback sample product
      const foundFallback =
        FALLBACK_PRODUCTS.find(
          (p) => p.slug === params?.slug || p.id === params?.slug
        ) || FALLBACK_PRODUCTS[0];

      if (active) {
        setProduct(foundFallback);
        setLoading(false);
      }
    }

    void loadProduct();
    return () => {
      active = false;
    };
  }, [params?.slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-xs font-bold text-gray-500">
        Loading product details...
      </div>
    );
  }

  if (!product) return null;

  const gallery =
    product.images.length >= 4
      ? product.images
      : [
          ...product.images,
          ...FALLBACK_PRODUCTS[0].images.slice(0, 4 - product.images.length),
        ];

  const mainImage = gallery[activeImageIdx] || gallery[0];

  const handleAdd = (openDrawer = true) => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        sku: product.sku,
        name: product.name,
        price: product.price,
        image_url: mainImage,
      });
    }
    if (openDrawer) {
      setIsCartOpen(true);
    } else {
      router.push("/checkout");
    }
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setDeliveryMsg("Please enter a valid 6-digit Indian PIN code.");
      return;
    }
    setDeliveryMsg(
      `Estimated delivery to ${pincode} in 3–5 working days (Free shipping above ₹999).`
    );
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans pb-16">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 px-6 sm:px-10 py-3">
        <div className="max-w-[1400px] mx-auto text-xs text-gray-500 flex flex-wrap items-center gap-1.5">
          <Link href="/" className="hover:text-[#ff6600]">
            Home
          </Link>
          <span>›</span>
          <Link href="/shop" className="hover:text-[#ff6600]">
            Shop
          </Link>
          <span>›</span>
          <span className="text-gray-600">{product.category}</span>
          <span>›</span>
          <span className="font-semibold text-gray-900 truncate max-w-xs">
            {product.name}
          </span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-10 pt-8">
        {/* Main 2-Column Product Section */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-2xs">
          {/* Left: Main Photo + 4+ Thumbnails */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full h-80 sm:h-96 border border-gray-100 rounded-xl bg-white flex items-center justify-center p-4 overflow-hidden">
              <img
                src={mainImage}
                alt={`${product.name} view ${activeImageIdx + 1}`}
                className="max-h-full max-w-full object-contain transition-all duration-200"
              />
            </div>

            {/* Thumbnail Strip (4+ photos) */}
            <div className="flex items-center justify-center gap-2.5 mt-4 flex-wrap">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-16 h-16 rounded-lg border-2 p-1 bg-white flex items-center justify-center overflow-hidden transition ${
                    activeImageIdx === idx
                      ? "border-[#24007a] ring-2 ring-purple-100"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`Thumbnail ${idx + 1}`}
                    className="max-h-full max-w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Title, Price, Metadata, Actions & Delivery */}
          <div className="lg:col-span-7 space-y-4">
            <h1 className="text-xl sm:text-2xl font-black text-gray-900 leading-snug">
              {product.name}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <span className="text-gray-500">(10 customer reviews)</span>
              <span className="text-gray-300">|</span>
              <span className="font-mono text-gray-600">
                SKU: <strong>{product.sku}</strong>
              </span>
            </div>

            <div className="pt-1">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-gray-900">
                  ₹
                  {product.price.toLocaleString("en-IN", {
                    minimumFractionDigits: 2,
                  })}
                </span>
                <span className="text-xs text-gray-500">(incl. GST)</span>
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Purchase this product now and earn{" "}
                <strong className="text-[#ff6600]">
                  {product.reward_points ??
                    Math.max(1, Math.floor(product.price / 100))}{" "}
                  Robo Points!
                </strong>
              </p>
              <p className="text-xs mt-1">
                <span className="text-gray-500">Availability: </span>
                <strong
                  className={
                    product.in_stock ? "text-green-600" : "text-red-600"
                  }
                >
                  {product.in_stock ? "In Stock" : "Out of Stock"}
                </strong>
              </p>
              <p className="text-xs text-gray-500 mt-1">
                For bulk orders or B2B inquiries, email:{" "}
                <strong className="text-gray-800">sales@electrokart.in</strong>
              </p>
            </div>

            {/* Key Highlights */}
            {product.highlights.length > 0 && (
              <ul className="space-y-1 text-xs text-gray-700 bg-gray-50 border border-gray-100 rounded-xl p-3.5">
                {product.highlights.map((line, i) => (
                  <li key={i} className="leading-relaxed">
                    {line}
                  </li>
                ))}
              </ul>
            )}

            {/* Meta Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs pt-1">
              <p>
                <span className="text-gray-500 font-semibold">MPN : </span>
                <span className="text-gray-800">{product.mpn}</span>
              </p>
              <p>
                <span className="text-gray-500 font-semibold">Brand : </span>
                <span className="text-gray-800 font-bold">{product.brand}</span>
              </p>
              <p>
                <span className="text-gray-500 font-semibold">Category : </span>
                <span className="text-[#24007a] font-semibold">
                  {product.category}
                </span>
              </p>
              <p>
                <span className="text-gray-500 font-semibold">Tags : </span>
                <span className="text-gray-700">{product.tags}</span>
              </p>
              <p className="sm:col-span-2 flex items-center gap-1.5">
                <span className="text-gray-500 font-semibold">
                  Data Sheet :{" "}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab("attachments")}
                  className="text-[#24007a] font-bold hover:underline inline-flex items-center gap-1"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>{product.datasheet_label || "Click to Download"}</span>
                </button>
              </p>
            </div>

            {/* Quantity + Add to Cart + Buy Now */}
            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-gray-100">
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-xs font-black text-gray-700 hover:bg-gray-100"
                >
                  -
                </button>
                <span className="px-3.5 py-2 text-xs font-bold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-2 text-xs font-black text-gray-700 hover:bg-gray-100"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                disabled={!product.in_stock}
                onClick={() => handleAdd(true)}
                className="bg-[#24007a] hover:bg-[#1a0059] disabled:bg-gray-300 text-white text-xs font-bold px-6 py-2.5 rounded-lg flex items-center gap-2 transition"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                disabled={!product.in_stock}
                onClick={() => handleAdd(false)}
                className="bg-[#ff6600] hover:bg-[#e65c00] disabled:bg-gray-300 text-white text-xs font-bold px-6 py-2.5 rounded-lg transition"
              >
                Buy Now
              </button>

              <button
                type="button"
                aria-label="Wishlist"
                className="p-2.5 rounded-lg border border-gray-200 text-gray-600 hover:text-red-500"
              >
                <Heart className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Share"
                className="p-2.5 rounded-lg border border-gray-200 text-gray-600 hover:text-[#24007a]"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            {/* Pincode Estimator */}
            <form
              onSubmit={handleCheckPincode}
              className="pt-2 flex flex-wrap items-center gap-2 max-w-md"
            >
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter 6-digit pincode"
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#24007a]"
              />
              <button
                type="submit"
                className="bg-[#24007a] hover:bg-[#1a0059] text-white text-xs font-bold px-4 py-2 rounded-lg transition"
              >
                Check
              </button>
            </form>
            {deliveryMsg && (
              <p className="text-xs font-semibold text-green-700">
                {deliveryMsg}
              </p>
            )}

            {/* Trust Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-3 text-center">
              <TrustBadge icon={Package} label="Bulk Order?" sub="Click Here" />
              <TrustBadge icon={Headphones} label="Need Support?" sub="Click Here" />
              <TrustBadge
                icon={ShieldCheck}
                label="15 Days Warranty"
                sub="Sealed Item"
              />
              <TrustBadge icon={Truck} label="Free Delivery" sub="Above ₹999" />
              <TrustBadge
                icon={Banknote}
                label="Cash on Delivery*"
                sub="Available"
              />
            </div>
          </div>
        </div>

        {/* Bottom Description & Specification Tabs */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs mt-8">
          <div className="flex overflow-x-auto border-b border-gray-200 px-4">
            {[
              { id: "description", label: "Description" },
              { id: "specification", label: "Specification" },
              { id: "warranty", label: "Warranty" },
              { id: "reviews", label: "Reviews" },
              { id: "qa", label: "Q&A" },
              { id: "attachments", label: "Attachments" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as TabId)}
                className={`px-4 py-3 text-xs font-bold whitespace-nowrap border-b-2 transition ${
                  activeTab === t.id
                    ? "border-[#24007a] text-[#24007a]"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="p-6 text-xs text-gray-700 leading-relaxed">
            {activeTab === "description" && (
              <div className="space-y-3">
                <p>{product.description}</p>
                {product.highlights.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1">
                    {product.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {activeTab === "specification" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(
                  product.specifications || {
                    SKU: product.sku,
                    Brand: product.brand,
                    Category: product.category,
                  }
                ).map(([k, v]) => (
                  <div
                    key={k}
                    className="bg-gray-50 border border-gray-200 rounded-lg p-3 flex justify-between"
                  >
                    <span className="font-bold text-gray-600">{k}</span>
                    <span className="font-semibold text-gray-900">{v}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "warranty" && (
              <p>
                Standard 15-day replacement warranty against manufacturing
                defects on un-soldered, unopened components.
              </p>
            )}

            {activeTab === "reviews" && (
              <p>Verified customer reviews for {product.name}.</p>
            )}

            {activeTab === "qa" && (
              <p>
                Have technical questions about pinouts or compatibility? Contact{" "}
                <strong>sales@electrokart.in</strong>.
              </p>
            )}

            {activeTab === "attachments" && (
              <p>
                Datasheet & reference files for <strong>{product.name}</strong>{" "}
                (SKU: {product.sku}).
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center text-xs font-bold text-gray-500">
          Loading product details...
        </div>
      }
    >
      <ProductDetailContent />
    </Suspense>
  );
}

function TrustBadge({
  icon: Icon,
  label,
  sub,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  sub: string;
}) {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-2.5">
      <Icon className="w-4 h-4 text-[#24007a] mx-auto mb-1" />
      <p className="text-[10px] font-bold text-gray-800">{label}</p>
      <p className="text-[9px] text-gray-500">{sub}</p>
    </div>
  );
}
