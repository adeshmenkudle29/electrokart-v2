"use client";
import { supabase } from "@/lib/supabase";
import { createPcbOrder } from "@/lib/orders";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Upload,
  ChevronDown,
  ChevronUp,
  Star,
  FileCode2,
  Truck,
  Headphones,
  Package,
  CheckCircle2,
  X,
  Info,
  ShoppingCart,
} from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { BUSINESS } from "@/lib/site";

// Uploads the customer's file to the private "customer-uploads" bucket.
// Returns the path inside the bucket (saved in the order so the admin can download it).
async function uploadCustomerFile(
  file: File,
  folderName: string,
  orderCode: string
): Promise<{ path?: string; error?: string }> {
  if (!supabase) return { error: "Supabase is not configured." };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const owner = user?.id || "guest";
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `${folderName}/${owner}/${orderCode}/${safeName}`;

  const { error } = await supabase.storage
    .from("customer-uploads")
    .upload(path, file, { upsert: false });

  if (error) return { error: error.message };
  return { path };
}

export interface PCBOrderRecord {
  orderId: string;
  createdAt: string;
  status:
    | "Pending"
    | "In Review"
    | "In Fabrication"
    | "Quality Check"
    | "Shipped"
    | "Delivered";
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  gerberFileName: string;
  gerberFileSize: string;
  baseMaterial: string;
  layers: string;
  lengthMm: number;
  widthMm: number;
  quantity: number;
  productType: string;
  outerEdgeRounding: string;
  differentDesign: number;
  deliveryFormat: string;
  thickness: string;
  pcbColor: string;
  materialType: string;
  silkscreen: string;
  surfaceFinish: string;
  outerCopperWeight: string;
  viaCovering: string;
  minTrackSpacing: string;
  minHoleSize: string;
  boardOutlineTolerance: string;
  confirmOrderNumber: string;
  electricalTest: string;
  goldFingers: string;
  castellatedHoles: string;
  edgePlating: string;
  appearanceQuality: string;
  silkscreenTech: string;
  remark: string;
  unitPrice: number;
  totalPrice: number;
}

const PCB_COLORS = [
  { name: "Green", hex: "#16a34a" },
  { name: "Red", hex: "#dc2626" },
  { name: "Yellow", hex: "#eab308" },
  { name: "Blue", hex: "#2563eb" },
  { name: "White", hex: "#f8fafc" },
  { name: "Black", hex: "#111827" },
];

const QTY_OPTIONS = [5, 10, 15, 20, 25, 30, 50, 75, 100, 150, 200, 500, 1000];

export default function PCBManufacturingPage() {
  const { addToCart, setIsCartOpen } = useShop();

  // File Upload State
  const [gerberFile, setGerberFile] = useState<{
    name: string;
    size: string;
  } | null>(null);
  const [gerberRaw, setGerberRaw] = useState<File | null>(null);

  // 1. PCB Details
  const [baseMaterial] = useState("FR-4");
  const [layers, setLayers] = useState("2");
  const [lengthMm, setLengthMm] = useState<number>(100);
  const [widthMm, setWidthMm] = useState<number>(100);
  const [quantity, setQuantity] = useState<number>(5);
  const [productType, setProductType] = useState(
    "Industrial/Consumer Electronics"
  );

  // 2. PCB Specifications
  const [outerEdgeRounding, setOuterEdgeRounding] = useState("No");
  const [differentDesign, setDifferentDesign] = useState<number>(1);
  const [deliveryFormat, setDeliveryFormat] = useState("Single PCB");
  const [thickness, setThickness] = useState("1.6mm");
  const [pcbColor, setPcbColor] = useState("Green");
  const [materialType, setMaterialType] = useState("FR4-TG150");
  const [silkscreen, setSilkscreen] = useState("White");
  const [surfaceFinish, setSurfaceFinish] = useState("HASL(with lead)");

  // 3. High-spec Options (Collapsible)
  const [highSpecOpen, setHighSpecOpen] = useState(false);
  const [outerCopperWeight, setOuterCopperWeight] = useState("1 oz");
  const [viaCovering, setViaCovering] = useState("Tented");
  const [minTrackSpacing, setMinTrackSpacing] = useState("6/6mil");
  const [minHoleSize, setMinHoleSize] = useState("0.3mm/(0.4-0.45mm)");
  const [boardOutlineTolerance, setBoardOutlineTolerance] = useState(
    "±0.2mm (Regular)"
  );
  const [confirmOrderNumber, setConfirmOrderNumber] = useState("No");
  const [electricalTest, setElectricalTest] = useState("Not Test");
  const [goldFingers, setGoldFingers] = useState("No");
  const [castellatedHoles, setCastellatedHoles] = useState("No");
  const [edgePlating, setEdgePlating] = useState("No");

  // 4. Advanced Options (Collapsible)
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [appearanceQuality, setAppearanceQuality] = useState(
    "IPC Class 2 Standard"
  );
  const [silkscreenTech, setSilkscreenTech] = useState(
    "Ink-jet/Screen Printing Silkscreen"
  );
  const [remark, setRemark] = useState("");

  // UI Tabs & Order Modal
  const [activeTab, setActiveTab] = useState<
    "description" | "specification" | "reviews" | "terms" | "other" | "qa"
  >("description");
  const [orderSubmitted, setOrderSubmitted] = useState<PCBOrderRecord | null>(
    null
  );
  const [priceCalculated, setPriceCalculated] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  // Dynamic Price Calculation
  const pricing = useMemo(() => {
    const areaSqCm = Math.max(1, (lengthMm * widthMm) / 100);
    const layerMultiplier =
      layers === "1"
        ? 0.85
        : layers === "2"
        ? 1.0
        : layers === "4"
        ? 2.2
        : layers === "6"
        ? 3.6
        : 4.5;

    const finishFee =
      surfaceFinish === "ENIG-RoHS"
        ? 450
        : surfaceFinish === "LeadFree HASL-RoHS"
        ? 150
        : 0;
    const colorFee = pcbColor === "Green" ? 0 : 180;
    const thicknessFee =
      thickness === "2.0mm" || thickness === "2.4mm" ? 250 : 0;
    const copperFee = outerCopperWeight === "2 oz" ? 400 : 0;
    const goldFingersFee = goldFingers === "Yes" ? 600 : 0;
    const castellatedFee = castellatedHoles === "Yes" ? 500 : 0;
    const electricalTestFee =
      electricalTest === "Flying Probe Fully Test" ? 300 : 0;
    const edgeRoundingFee = outerEdgeRounding === "Yes" ? 200 : 0;

    const baseSetup = 350 * layerMultiplier;
    const boardMaterialCost = areaSqCm * 0.45 * quantity * layerMultiplier;
    // Option fees are flat for small jobs (up to 500 cm2 of board in total, which is
    // five 100x100mm boards) and grow gradually for bigger jobs, so large orders are
    // not under-priced. Tune FEE_SCALE_REF_CM2 / the square root using your real costs.
    const FEE_SCALE_REF_CM2 = 500;
    const feeScale = Math.max(
      1,
      Math.sqrt((areaSqCm * quantity) / FEE_SCALE_REF_CM2)
    );
    const optionFees =
      finishFee +
      colorFee +
      thicknessFee +
      copperFee +
      goldFingersFee +
      castellatedFee +
      electricalTestFee +
      edgeRoundingFee;
    const extraFees = optionFees * feeScale + (differentDesign - 1) * 350;

    const total = Math.round(baseSetup + boardMaterialCost + extraFees);
    const unit = Number((total / quantity).toFixed(2));
    return { total, unit };
  }, [
    lengthMm,
    widthMm,
    quantity,
    layers,
    surfaceFinish,
    pcbColor,
    thickness,
    outerCopperWeight,
    goldFingers,
    castellatedHoles,
    electricalTest,
    outerEdgeRounding,
    differentDesign,
  ]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
    setGerberFile({ name: file.name, size: `${sizeMB} MB` });
    setGerberRaw(file);
    setPriceCalculated(true);
  };

const handleConfirmPCBOrder = async (e: React.FormEvent) => {
  e.preventDefault();

  const orderCode = `PCB-${Math.floor(100000 + Math.random() * 900000)}`;
  const gerberFileName = gerberFile?.name || "gerber_not_uploaded.zip";
  let gerberBucketPath: string | undefined = undefined;
  if (gerberRaw) {
    const up = await uploadCustomerFile(gerberRaw, "pcb", orderCode);
    if (up.error) {
      alert(`Gerber file upload failed: ${up.error}`);
      return;
    }
    gerberBucketPath = up.path;
  }


  const specsPayload = {
    baseMaterial,
    layers,
    lengthMm,
    widthMm,
    quantity,
    productType,
    outerEdgeRounding,
    differentDesign,
    deliveryFormat,
    thickness,
    pcbColor,
    materialType,
    silkscreen,
    surfaceFinish,
    outerCopperWeight,
    viaCovering,
    minTrackSpacing,
    minHoleSize,
    boardOutlineTolerance,
    confirmOrderNumber,
    electricalTest,
    goldFingers,
    castellatedHoles,
    edgePlating,
    appearanceQuality,
    silkscreenTech,
    remark,
    unitPrice: pricing.unit,
    gerberFileSize: gerberFile?.size || 0,
  };

  const dbResult = await createPcbOrder({
    orderCode,
    customerName: customerName.trim(),
    customerPhone: customerPhone.trim(),
    customerEmail: customerEmail.trim(),
    gerberFileName,
    gerberBucketPath,
    layers: Number(layers) || 2,
    lengthMm: Number(lengthMm) || 100,
    widthMm: Number(widthMm) || 100,
    quantity: Number(quantity) || 5,
    specs: specsPayload,
    totalPrice: Number(pricing.total) || 0,
  });

  if (!dbResult.ok) {
    alert(dbResult.error || "Could not save PCB order to Supabase.");
    return;
  }

  addToCart({
    id: orderCode,
    sku: orderCode,
    name: `Custom PCB (${layers}-Layer, ${lengthMm}x${widthMm}mm, ${quantity} pcs, ${pcbColor})`,
    price: pricing.total,
    image_url:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=200&q=80",
  });

  setShowOrderModal(false);
  setOrderSubmitted({
    orderId: orderCode,
    totalPrice: pricing.total,
  } as any);
};


  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans pb-16">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-gray-200 px-6 sm:px-10 py-3">
        <div className="max-w-[1400px] mx-auto text-xs text-gray-500 flex items-center gap-1.5">
          <Link href="/" className="hover:text-[#ff6600]">
            Home
          </Link>
          <span>›</span>
          <Link href="/shop" className="hover:text-[#ff6600]">
            Shop
          </Link>
          <span>›</span>
          <span className="font-semibold text-gray-900">
            ElectroKart PCB Manufacturing Service
          </span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-10 pt-6">
        {/* Title & Reviews Header */}
        <div className="mb-5">
          <h1 className="text-2xl font-black text-gray-900">
            ElectroKart PCB Manufacturing Service
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-xs mt-1.5">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
              ))}
            </div>
            <span className="text-gray-600">(221 customer reviews)</span>
            <span className="text-gray-300">|</span>
            <span className="text-gray-500 font-mono">SKU: 1072389</span>
          </div>
        </div>

        {/* Success Confirmation Banner */}
        {orderSubmitted && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <div className="text-xs">
                <p className="font-bold text-green-900">
                  PCB Order{" "}
                  <span className="font-mono">{orderSubmitted.orderId}</span>{" "}
                  saved to Admin Tracker & added to your cart!
                </p>
                <p className="text-green-700 mt-0.5">
                  File: {orderSubmitted.gerberFileName} •{" "}
                  {orderSubmitted.layers}-Layer • {orderSubmitted.quantity} pcs
                  • Total: ₹{orderSubmitted.totalPrice.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="bg-[#ff6600] text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-[#e65c00] transition"
              >
                Open Cart & Checkout
              </button>
              <Link
                href="/admin/pcb-orders"
                className="bg-[#24007a] text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-[#1a0059] transition"
              >
                View in Admin
              </Link>
            </div>
          </div>
        )}

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ================= LEFT COLUMN: CONFIGURATOR (9 COLS) ================= */}
          <div className="lg:col-span-9 space-y-5">
            {/* Upload Gerber File Card */}
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-2xs">
              <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-sm font-black text-gray-900">
                  Upload Gerber File
                </h2>
                <span className="text-[11px] text-[#24007a] font-semibold">
                  File Preparation Guide
                </span>
              </div>
              <div className="p-6">
                <label className="border-2 border-dashed border-[#c4b5fd] bg-[#faf5ff]/60 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#24007a] transition">
                  <input
                    type="file"
                    accept=".zip,.rar"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <div className="bg-[#24007a] hover:bg-[#1a0059] text-white text-xs font-bold px-6 py-2.5 rounded-lg flex items-center gap-2 shadow-sm">
                    <Upload className="w-4 h-4" />
                    <span>
                      {gerberFile ? "Change Gerber File" : "Add Gerber File"}
                    </span>
                  </div>
                  {gerberFile ? (
                    <p className="text-xs font-bold text-green-700 mt-3 flex items-center gap-1.5">
                      <FileCode2 className="w-4 h-4" />
                      <span>
                        {gerberFile.name} ({gerberFile.size})
                      </span>
                    </p>
                  ) : (
                    <p className="text-[11px] text-gray-500 mt-2.5">
                      Only accept .zip / .rar • Max 100 MB
                    </p>
                  )}
                </label>
              </div>
            </div>

            {/* Section 1: PCB Details */}
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-2xs">
              <div className="bg-[#24007a] text-white px-5 py-2.5 flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-white text-[#24007a] text-[11px] font-black flex items-center justify-center">
                  1
                </span>
                <span className="text-sm font-bold">PCB Details</span>
                <span className="text-[11px] text-purple-200 ml-auto hidden sm:inline">
                  Click to know our Capabilities
                </span>
              </div>

              <div className="p-6 space-y-5 text-xs">
                {/* Base Material */}
                <div className="grid grid-cols-1 sm:grid-cols-4 items-center gap-3">
                  <label className="font-semibold text-gray-700">
                    Base Material
                  </label>
                  <div className="sm:col-span-3 flex items-center gap-2">
                    <div className="border-2 border-[#24007a] bg-purple-50/30 rounded-lg px-4 py-2 flex flex-col items-center">
                      <span className="text-lg">🟩</span>
                      <span className="text-[11px] font-bold text-[#24007a]">
                        FR-4
                      </span>
                    </div>
                  </div>
                </div>

                {/* Layers */}
                <div className="grid grid-cols-1 sm:grid-cols-4 items-center gap-3">
                  <label className="font-semibold text-gray-700">Layers</label>
                  <div className="sm:col-span-3 flex flex-wrap items-center gap-2">
                    {["1", "2", "4", "6", "High Precision PCB"].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setLayers(opt)}
                        className={`px-3.5 py-2 rounded-lg border font-bold transition ${
                          layers === opt
                            ? "border-[#24007a] bg-[#24007a] text-white"
                            : "border-gray-300 text-gray-700 hover:border-[#24007a]"
                        }`}
                      >
                        {opt === "High Precision PCB" ? opt : opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dimensions */}
                <div className="grid grid-cols-1 sm:grid-cols-4 items-center gap-3">
                  <label className="font-semibold text-gray-700">
                    Dimensions
                  </label>
                  <div className="sm:col-span-3 flex items-center gap-2 flex-wrap">
                    <input
                      type="number"
                      min={10}
                      max={1000}
                      value={lengthMm}
                      onChange={(e) =>
                        setLengthMm(Math.min(1000, Math.max(10, Number(e.target.value))))
                      }
                      className="w-24 border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                    <span className="text-gray-400 font-bold">×</span>
                    <input
                      type="number"
                      min={10}
                      max={1000}
                      value={widthMm}
                      onChange={(e) =>
                        setWidthMm(Math.min(1000, Math.max(10, Number(e.target.value))))
                      }
                      className="w-24 border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                    <span className="text-gray-500 font-semibold">mm</span>
                  </div>
                </div>

                {/* PCB Qty */}
                <div className="grid grid-cols-1 sm:grid-cols-4 items-center gap-3">
                  <label className="font-semibold text-gray-700">PCB Qty</label>
                  <div className="sm:col-span-3">
                    <select
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-32 border border-gray-300 rounded-lg px-3 py-2 bg-white outline-none focus:border-[#24007a]"
                    >
                      {QTY_OPTIONS.map((q) => (
                        <option key={q} value={q}>
                          {q}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Product Type */}
                <div className="grid grid-cols-1 sm:grid-cols-4 items-center gap-3">
                  <label className="font-semibold text-gray-700">
                    Product Type
                  </label>
                  <div className="sm:col-span-3 flex flex-wrap gap-2">
                    {[
                      "Industrial/Consumer Electronics",
                      "Aerospace",
                      "Medical",
                    ].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setProductType(type)}
                        className={`px-3.5 py-2 rounded-lg border font-semibold transition ${
                          productType === type
                            ? "border-[#24007a] bg-[#24007a] text-white"
                            : "border-gray-300 text-gray-700 hover:border-[#24007a]"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: PCB Specifications */}
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-2xs">
              <div className="bg-[#24007a] text-white px-5 py-2.5 flex items-center gap-3">
                <span className="text-sm font-bold">PCB Specifications</span>
              </div>

              <div className="p-6 space-y-5 text-xs">
                {/* Outer Edge Rounding */}
                <OptionRow
                  label="Outer Edge Rounding"
                  options={["No", "Yes"]}
                  value={outerEdgeRounding}
                  onChange={setOuterEdgeRounding}
                />

                {/* Different Design */}
                <div className="grid grid-cols-1 sm:grid-cols-4 items-center gap-3">
                  <label className="font-semibold text-gray-700">
                    Different Design
                  </label>
                  <div className="sm:col-span-3 flex flex-wrap gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setDifferentDesign(num)}
                        className={`w-9 py-2 rounded-lg border font-bold transition ${
                          differentDesign === num
                            ? "border-[#24007a] bg-purple-50 text-[#24007a]"
                            : "border-gray-300 text-gray-700 hover:border-[#24007a]"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Delivery Format */}
                <OptionRow
                  label="Delivery Format"
                  options={["Single PCB", "Panel by ElectroKart"]}
                  value={deliveryFormat}
                  onChange={setDeliveryFormat}
                />

                {/* PCB Thickness */}
                <OptionRow
                  label="PCB Thickness"
                  options={[
                    "0.6mm",
                    "0.8mm",
                    "1.0mm",
                    "1.2mm",
                    "1.6mm",
                    "2.0mm",
                    "2.4mm",
                  ]}
                  value={thickness}
                  onChange={setThickness}
                />

                {/* PCB Color with Swatches */}
                <div className="grid grid-cols-1 sm:grid-cols-4 items-center gap-3">
                  <label className="font-semibold text-gray-700">
                    PCB Color
                  </label>
                  <div className="sm:col-span-3 flex flex-wrap gap-2">
                    {PCB_COLORS.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setPcbColor(c.name)}
                        className={`px-3 py-1.5 rounded-lg border font-semibold flex items-center gap-2 transition ${
                          pcbColor === c.name
                            ? "border-[#24007a] bg-purple-50 text-[#24007a]"
                            : "border-gray-300 text-gray-700 hover:border-[#24007a]"
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-gray-300"
                          style={{ backgroundColor: c.hex }}
                        />
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Material Type */}
                <OptionRow
                  label="Material Type"
                  options={[
                    "FR4-TG150",
                    "FR4-TG170",
                    "FR-4 Standard TG 135-140",
                    "S1000-2M",
                  ]}
                  value={materialType}
                  onChange={setMaterialType}
                />

                {/* Silkscreen */}
                <OptionRow
                  label="Silkscreen"
                  options={["White", "Black"]}
                  value={silkscreen}
                  onChange={setSilkscreen}
                />

                {/* Surface Finish */}
                <OptionRow
                  label="Surface Finish"
                  options={[
                    "HASL(with lead)",
                    "LeadFree HASL-RoHS",
                    "ENIG-RoHS",
                  ]}
                  value={surfaceFinish}
                  onChange={setSurfaceFinish}
                />
              </div>

              {/* Collapsible High-spec Options */}
              <div className="border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setHighSpecOpen(!highSpecOpen)}
                  className="w-full px-5 py-3 flex items-center justify-between text-xs font-bold text-gray-900 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <span>High-spec Options</span>
                  {highSpecOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                {highSpecOpen && (
                  <div className="p-6 space-y-5 text-xs">
                    <OptionRow
                      label="Outer Copper Weight"
                      options={["1 oz", "2 oz"]}
                      value={outerCopperWeight}
                      onChange={setOuterCopperWeight}
                    />
                    <OptionRow
                      label="Via Covering"
                      options={[
                        "Tented",
                        "Untented",
                        "Plugged",
                        "Epoxy Filled & Capped",
                      ]}
                      value={viaCovering}
                      onChange={setViaCovering}
                    />
                    <OptionRow
                      label="Min Track/Spacing"
                      options={["6/6mil", "5/5mil", "4/4mil", "3.5/3.5mil"]}
                      value={minTrackSpacing}
                      onChange={setMinTrackSpacing}
                    />
                    <OptionRow
                      label="Min Hole Size"
                      options={[
                        "0.3mm/(0.4-0.45mm)",
                        "0.25mm",
                        "0.2mm",
                        "0.15mm",
                      ]}
                      value={minHoleSize}
                      onChange={setMinHoleSize}
                    />
                    <OptionRow
                      label="Board Outline Tolerance"
                      options={["±0.2mm (Regular)", "±0.1mm (Precision)"]}
                      value={boardOutlineTolerance}
                      onChange={setBoardOutlineTolerance}
                    />
                    <OptionRow
                      label="Confirm Order Number"
                      options={["No", "Yes"]}
                      value={confirmOrderNumber}
                      onChange={setConfirmOrderNumber}
                    />
                    <OptionRow
                      label="Electrical Test"
                      options={["Not Test", "Flying Probe Fully Test"]}
                      value={electricalTest}
                      onChange={setElectricalTest}
                    />
                    <OptionRow
                      label="Gold Fingers"
                      options={["No", "Yes"]}
                      value={goldFingers}
                      onChange={setGoldFingers}
                    />
                    <OptionRow
                      label="Castellated Holes"
                      options={["No", "Yes"]}
                      value={castellatedHoles}
                      onChange={setCastellatedHoles}
                    />
                    <OptionRow
                      label="Edge Plating"
                      options={["No", "Yes"]}
                      value={edgePlating}
                      onChange={setEdgePlating}
                    />
                  </div>
                )}
              </div>

              {/* Collapsible Advanced Options */}
              <div className="border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setAdvancedOpen(!advancedOpen)}
                  className="w-full px-5 py-3 flex items-center justify-between text-xs font-bold text-gray-900 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <span>Advanced Options</span>
                  {advancedOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                {advancedOpen && (
                  <div className="p-6 space-y-5 text-xs">
                    <OptionRow
                      label="Appearance Quality"
                      options={[
                        "IPC Class 2 Standard",
                        "IPC Class 3 Standard",
                      ]}
                      value={appearanceQuality}
                      onChange={setAppearanceQuality}
                    />
                    <OptionRow
                      label="Silkscreen Technology"
                      options={["Ink-jet/Screen Printing Silkscreen"]}
                      value={silkscreenTech}
                      onChange={setSilkscreenTech}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-4 items-start gap-3">
                      <label className="font-semibold text-gray-700 pt-2">
                        PCB Remark
                      </label>
                      <div className="sm:col-span-3">
                        <textarea
                          rows={3}
                          value={remark}
                          onChange={(e) => setRemark(e.target.value)}
                          placeholder="Add special instructions, panelization notes, or tolerances..."
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#24007a]"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Trust Icons Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 text-center">
              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <Package className="w-6 h-6 text-[#24007a] mx-auto mb-1.5" />
                <p className="text-xs font-bold text-gray-900">
                  Have a Bulk Order?
                </p>
                <Link
                  href="/bulk-enquiry"
                  className="text-[11px] text-[#ff6600] font-semibold hover:underline"
                >
                  Click Here
                </Link>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <Headphones className="w-6 h-6 text-[#24007a] mx-auto mb-1.5" />
                <p className="text-xs font-bold text-gray-900">Need Support?</p>
                <span className="text-[11px] text-[#ff6600] font-semibold">
                  {BUSINESS.phone}
                </span>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-4">
                <Truck className="w-6 h-6 text-[#24007a] mx-auto mb-1.5" />
                <p className="text-xs font-bold text-gray-900">
                  Free Delivery Above ₹999
                </p>
                <span className="text-[11px] text-gray-500">
                  Pan-India Courier
                </span>
              </div>
            </div>

            {/* Bottom Details Tabs */}
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-2xs">
              <div className="flex overflow-x-auto border-b border-gray-200 px-4">
                {[
                  { id: "description", label: "Description" },
                  { id: "specification", label: "Specification" },
                  { id: "reviews", label: "Reviews" },
                  { id: "terms", label: "Terms Of Services" },
                  { id: "other", label: "Other Info" },
                  { id: "qa", label: "Q&A" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 py-3 text-xs font-bold whitespace-nowrap border-b-2 transition ${
                      activeTab === tab.id
                        ? "border-[#24007a] text-[#24007a]"
                        : "border-transparent text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="p-6 text-xs text-gray-600 leading-relaxed">
                {activeTab === "description" && (
                  <div className="space-y-3">
                    <p>
                      Our PCB Manufacturing Service lets makers, students, and
                      engineers upload Gerber `.zip` / `.rar` files and get
                      high-precision FR-4 PCBs fabricated with industrial
                      quality standards.
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-gray-700">
                      <li>Easy step-by-step online order & instant quote</li>
                      <li>Lead time from 15–20 business days</li>
                      <li>Standard FR-4 TG150/TG170 substrate options</li>
                      <li>IP protection ensuring your Gerber designs stay safe</li>
                    </ul>
                  </div>
                )}
                {activeTab === "specification" && (
                  <p>
                    Layers: 1–6 | Thickness: 0.6mm–2.4mm | Min Track/Spacing:
                    3.5/3.5mil | Surface Finish: HASL, Lead-Free HASL, ENIG |
                    Max File Size: 100 MB (.zip / .rar).
                  </p>
                )}
                {activeTab === "reviews" && (
                  <p>
                    Average rating: <strong>4.6 / 5.0</strong> based on 100+
                    verified reviews from Indian robotics teams and hardware
                    startups.
                  </p>
                )}
                {activeTab === "terms" && (
                  <p>
                    All custom PCBs are fabricated strictly from the uploaded
                    Gerber files. Orders cannot be cancelled or refunded once
                    production begins.
                  </p>
                )}
                {activeTab === "other" && (
                  <p>
                    Extra engineering charges may apply for non-standard slots,
                    tiny PCB dimensions (&lt;1cm × 1.5cm), or high drill hole
                    counts.
                  </p>
                )}
                {activeTab === "qa" && (
                  <p>
                    Have a question about Gerber export from KiCad, Eagle, or
                    Altium? Contact our support team at {BUSINESS.phone}.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: STICKY PRICE SUMMARY (3 COLS) ================= */}
          <div className="lg:col-span-3 lg:sticky lg:top-6">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-md">
              <div className="bg-[#24007a] text-white px-5 py-3 text-sm font-black text-center">
                PCB Price Summary
              </div>
              <div className="p-5 space-y-4 text-center">
                <div>
                  <p className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                    Calculated Price
                  </p>
                  <p className="text-2xl font-black text-green-600 mt-1">
                    {priceCalculated
                      ? `₹${pricing.total.toLocaleString("en-IN")}`
                      : "₹" + pricing.total.toLocaleString("en-IN")}
                  </p>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    ₹{pricing.unit} / PCB ({quantity} pcs)
                  </p>
                </div>

                <div className="text-[11px] text-left bg-gray-50 border border-gray-100 rounded-lg p-3 space-y-1">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Layers:</span>
                    <span className="font-bold text-gray-800">{layers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Size:</span>
                    <span className="font-bold text-gray-800">
                      {lengthMm} × {widthMm} mm
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Color:</span>
                    <span className="font-bold text-gray-800">{pcbColor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Finish:</span>
                    <span className="font-bold text-gray-800">
                      {surfaceFinish}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setPriceCalculated(true)}
                  className="w-full border border-[#24007a] text-[#24007a] hover:bg-purple-50 text-xs font-bold py-2.5 rounded-lg transition"
                >
                  Calculate Price
                </button>

                <button
                  type="button"
                  onClick={() => setShowOrderModal(true)}
                  className="w-full bg-[#ff6600] hover:bg-[#e65c00] text-white text-xs font-black py-3 rounded-lg transition flex items-center justify-center gap-2 shadow-sm"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Place PCB Order</span>
                </button>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-[10px] text-amber-800 text-left flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>
                    The product has a 15–20 business days lead time. Orders will
                    be dispatched once the manufacturing process is completed.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Details Modal to Submit PCB Order */}
      {showOrderModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-black text-gray-900">
                Confirm Your PCB Order
              </h3>
              <button
                type="button"
                onClick={() => setShowOrderModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mb-4">
              This saves your full PCB specs & Gerber file to the Admin Orders
              tracker and adds the order to your cart.
            </p>
            <form onSubmit={handleConfirmPCBOrder} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-gray-700 block mb-1">
                  Full Name*
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                />
              </div>
              <div>
                <label className="font-bold text-gray-700 block mb-1">
                  Email*
                </label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                />
              </div>
              <div>
                <label className="font-bold text-gray-700 block mb-1">
                  Phone Number*
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#24007a] hover:bg-[#ff6600] text-white font-black py-3 rounded-xl transition mt-2"
              >
                Confirm & Add to Cart (₹{pricing.total.toLocaleString("en-IN")})
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function OptionRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 items-center gap-3">
      <label className="font-semibold text-gray-700">{label}</label>
      <div className="sm:col-span-3 flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`px-3 py-1.5 rounded-lg border font-semibold transition ${
              value === opt
                ? "border-[#24007a] bg-purple-50 text-[#24007a]"
                : "border-gray-300 text-gray-700 hover:border-[#24007a]"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
