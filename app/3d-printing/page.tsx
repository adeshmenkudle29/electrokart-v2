"use client";
import { create3DPrintOrder } from "@/lib/orders";
import { supabase } from "@/lib/supabase";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Upload,
  Star,
  Box,
  CheckCircle2,
  Package,
  Headphones,
  Truck,
  ShieldCheck,
  ShoppingCart,
  X,
  RotateCw,
  Layers,
  Info,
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

export interface Print3DOrderRecord {
  orderId: string;
  createdAt: string;
  status: "Pending" | "In Review" | "Printing" | "Quality Check" | "Shipped" | "Delivered";
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  fileName: string;
  fileSize: string;
  unit: "mm" | "Inch";
  rotation: { x: number; y: number; z: number };
  printerQuality: string;
  material: string;
  color: string;
  infillDensity: string;
  infillPattern: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

const PRINTER_QUALITIES = [
  { id: "0.2mm-std", label: "0.2 mm Standard Quality", multiplier: 1.0 },
  { id: "0.15mm-med", label: "0.15 mm Medium Quality", multiplier: 1.25 },
  { id: "0.1mm-high", label: "0.1 mm High Quality", multiplier: 1.6 },
  {
    id: "0.2mm-0.6nozzle",
    label: "0.2 mm Standard Quality + 0.6mm Nozzle",
    multiplier: 0.9,
  },
];

const MATERIALS = [
  { id: "PLA", label: "PLA", desc: "Best for prototypes & display models", rate: 120 },
  { id: "PETG", label: "PETG", desc: "Strong, flexible & weather resistant", rate: 150 },
  { id: "ABS", label: "ABS", desc: "Durable, heat-resistant enclosures", rate: 170 },
  { id: "ASA", label: "ASA", desc: "UV & outdoor weatherproof", rate: 210 },
  { id: "TPU", label: "TPU", desc: "Flexible rubber-like parts", rate: 230 },
  { id: "PA-CF", label: "PA-CF", desc: "Carbon-fiber reinforced nylon", rate: 340 },
];

const FILAMENT_COLORS = [
  { name: "White", hex: "#f8fafc" },
  { name: "Black", hex: "#111827" },
  { name: "Orange", hex: "#ff6600" },
  { name: "Blue", hex: "#2563eb" },
  { name: "Red", hex: "#dc2626" },
  { name: "Green", hex: "#16a34a" },
  { name: "Yellow", hex: "#eab308" },
  { name: "Grey", hex: "#64748b" },
];

const INFILL_DENSITIES = [
  { id: "15%", label: "15% (Standard Draft)", mult: 1.0 },
  { id: "20%", label: "20% (Everyday Strong)", mult: 1.15 },
  { id: "30%", label: "30% (Functional)", mult: 1.3 },
  { id: "50%", label: "50% (Heavy Duty)", mult: 1.55 },
  { id: "100%", label: "100% (Solid)", mult: 2.0 },
];

const INFILL_PATTERNS = ["Gyroid", "Rectilinear", "Grid"];

export default function ThreeDPrintingPage() {
  const { addToCart, setIsCartOpen } = useShop();

  // Model Upload State
  const [modelFile, setModelFile] = useState<{
    name: string;
    size: string;
  } | null>(null);
  const [modelRaw, setModelRaw] = useState<File | null>(null);
  const [fileUnit, setFileUnit] = useState<"mm" | "Inch">("mm");
  const [rotX, setRotX] = useState(0);
  const [rotY, setRotY] = useState(0);
  const [rotZ, setRotZ] = useState(0);
  const [appliedRot, setAppliedRot] = useState({ x: 0, y: 0, z: 0 });

  // 4-Step Accordion State
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4>(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  // Configuration Options
  const [printerQuality, setPrinterQuality] = useState(PRINTER_QUALITIES[0].label);
  const [material, setMaterial] = useState("PLA");
  const [color, setColor] = useState("White");
  const [infillDensity, setInfillDensity] = useState("20% (Everyday Strong)");
  const [infillPattern, setInfillPattern] = useState("Gyroid");
  const [quantity, setQuantity] = useState(1);

  // E-Book & Tabs & Order Modal
  const [ebookEmail, setEbookEmail] = useState("");
  const [ebookSent, setEbookSent] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "description" | "reviews" | "articles" | "terms" | "other" | "qa" | "faq"
  >("description");
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderSubmitted, setOrderSubmitted] =
    useState<Print3DOrderRecord | null>(null);

  const percentComplete = Math.round((completedSteps.length / 4) * 100);

  const markStepCompleteAndNext = (step: 1 | 2 | 3 | 4) => {
    if (!completedSteps.includes(step)) {
      setCompletedSteps((prev) => [...prev, step]);
    }
    if (step < 4) {
      setActiveStep((step + 1) as 1 | 2 | 3 | 4);
    }
  };

  // Dynamic Price Calculation
  const pricing = useMemo(() => {
    const qObj =
      PRINTER_QUALITIES.find((q) => q.label === printerQuality) ||
      PRINTER_QUALITIES[0];
    const mObj = MATERIALS.find((m) => m.id === material) || MATERIALS[0];
    const iObj =
      INFILL_DENSITIES.find((i) => i.label === infillDensity) ||
      INFILL_DENSITIES[1];

    const unitScale = fileUnit === "Inch" ? 1.45 : 1.0;
    const baseModelFee = modelFile ? 180 : 120;
    const unit = Math.round(
      (baseModelFee + mObj.rate) * qObj.multiplier * iObj.mult * unitScale
    );
    const total = unit * quantity;
    return { unit, total };
  }, [printerQuality, material, infillDensity, fileUnit, modelFile, quantity]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
    setModelFile({ name: file.name, size: `${sizeMB} MB` });
    setModelRaw(file);
  };

  const handleTrySample = () => {
    setModelFile({ name: "enclosure_sample_v2.3mf", size: "1.84 MB" });
    setModelRaw(null);
  };

  const handleApplyRotation = () => {
    setAppliedRot({ x: rotX, y: rotY, z: rotZ });
  };

  const handleConfirmOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const newOrder: Print3DOrderRecord = {
      orderId: `3DP-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
      status: "Pending",
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      fileName: modelFile?.name || "enclosure_sample_v2.3mf",
      fileSize: modelFile?.size || "1.84 MB",
      unit: fileUnit,
      rotation: appliedRot,
      printerQuality,
      material,
      color,
      infillDensity,
      infillPattern,
      quantity,
      unitPrice: pricing.unit,
      totalPrice: pricing.total,
    };

    // Save to Supabase (file upload + order row) so it appears in the admin dashboard
    let cadBucketPath: string | undefined = undefined;
    if (modelRaw) {
      const up = await uploadCustomerFile(modelRaw, "3d", newOrder.orderId);
      if (up.error) {
        alert(`Model file upload failed: ${up.error}`);
        return;
      }
      cadBucketPath = up.path;
    }

    const dbResult = await create3DPrintOrder({
      orderCode: newOrder.orderId,
      customerName: newOrder.customerName,
      customerPhone: newOrder.customerPhone,
      customerEmail: newOrder.customerEmail,
      cadFileName: newOrder.fileName,
      cadBucketPath,
      material: newOrder.material,
      color: newOrder.color,
      infillPct: parseInt(newOrder.infillDensity, 10) || 0,
      quantity: newOrder.quantity,
      specs: {
        unit: newOrder.unit,
        rotation: newOrder.rotation,
        printerQuality: newOrder.printerQuality,
        infillDensity: newOrder.infillDensity,
        infillPattern: newOrder.infillPattern,
        unitPrice: newOrder.unitPrice,
        fileSize: newOrder.fileSize,
      },
      totalPrice: Number(newOrder.totalPrice) || 0,
    });

    if (!dbResult.ok) {
      alert(dbResult.error || "Could not save 3D print order to Supabase.");
      return;
    }

    try {
      const existing = JSON.parse(
        localStorage.getItem("electrokart_3d_orders") || "[]"
      );
      localStorage.setItem(
        "electrokart_3d_orders",
        JSON.stringify([newOrder, ...existing])
      );
    } catch (_) {}

    addToCart({
      id: newOrder.orderId,
      sku: newOrder.orderId,
      name: `3D Print (${material}, ${color}, ${printerQuality}, Qty: ${quantity})`,
      price: pricing.total,
      image_url:
        "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=200&q=80",
    });

    setShowOrderModal(false);
    setOrderSubmitted(newOrder);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans pb-16">
      {/* Breadcrumb */}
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
            ElectroKart Online FDM 3D Printing Service
          </span>
        </div>
      </div>

      {/* Hero Service Banner */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-10 pt-6">
        <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#1e1b4b] via-[#24007a] to-[#0f172a] text-white shadow-lg">
          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block text-[10px] font-black tracking-widest uppercase bg-white/15 px-3 py-1 rounded-full">
                ELECTROKART SERVICES
              </span>
              <h1 className="text-3xl sm:text-4xl font-black leading-tight">
                ElectroKart Online FDM 3D Printing Service
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="text-purple-200">(193 customer reviews)</span>
                <span className="bg-green-500/20 text-green-300 border border-green-400/30 px-2.5 py-0.5 rounded-full font-bold">
                  Available: In Stock
                </span>
                <span className="font-mono text-purple-200">SKU: 1183845</span>
              </div>

              {/* Badges Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-white/10 border border-white/15 rounded-xl p-3">
                  <p className="text-[10px] uppercase text-purple-200 font-bold">
                    Price
                  </p>
                  <p className="text-xs font-black mt-0.5">Instant, online</p>
                </div>
                <div className="bg-white/10 border border-white/15 rounded-xl p-3">
                  <p className="text-[10px] uppercase text-purple-200 font-bold">
                    Files
                  </p>
                  <p className="text-xs font-black mt-0.5">
                    STL • OBJ • STEP • IGES • 3MF
                  </p>
                </div>
                <div className="bg-white/10 border border-white/15 rounded-xl p-3">
                  <p className="text-[10px] uppercase text-purple-200 font-bold">
                    Color
                  </p>
                  <p className="text-xs font-black mt-0.5">
                    Multicolour from 3MF
                  </p>
                </div>
              </div>

              <p className="text-[11px] text-purple-200 pt-1">
                For bulk orders or B2B inquiries, email:{" "}
                <strong className="text-white">{BUSINESS.email}</strong>
              </p>
            </div>

            {/* Decorative Right Illustration Card */}
            <div className="lg:col-span-4 hidden lg:flex justify-center">
              <div className="bg-white/10 border border-white/20 rounded-2xl p-6 text-center backdrop-blur-xs">
                <Layers className="w-16 h-16 text-[#ff6600] mx-auto mb-3" />
                <p className="text-xs font-black tracking-widest uppercase">
                  Every Layer, A Different Filament
                </p>
                <p className="text-[11px] text-purple-200 mt-1">
                  Up to 8 colours • 35×35×35 cm build volume
                </p>
              </div>
            </div>
          </div>

          {/* E-Book Strip */}
          <div className="bg-[#16133a] border-t border-white/10 px-6 sm:px-10 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs font-bold text-purple-100">
              Get your free 3D Print E-Book
            </span>
            {ebookSent ? (
              <span className="text-xs font-bold text-green-400">
                Sent! Check your inbox for the download link.
              </span>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (ebookEmail.trim()) setEbookSent(true);
                }}
                className="flex items-center gap-2 w-full sm:w-auto"
              >
                <input
                  type="email"
                  required
                  value={ebookEmail}
                  onChange={(e) => setEbookEmail(e.target.value)}
                  placeholder="Enter Email"
                  className="bg-white text-gray-900 text-xs rounded-lg px-3 py-1.5 outline-none w-full sm:w-56"
                />
                <button
                  type="submit"
                  className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold px-4 py-1.5 rounded-lg whitespace-nowrap transition"
                >
                  Get e-Book
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Success Confirmation Banner */}
        {orderSubmitted && (
          <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <div className="text-xs">
                <p className="font-bold text-green-900">
                  3D Print Order{" "}
                  <span className="font-mono">{orderSubmitted.orderId}</span>{" "}
                  added to your cart!
                </p>
                <p className="text-green-700 mt-0.5">
                  File: {orderSubmitted.fileName} • {orderSubmitted.material} (
                  {orderSubmitted.color}) • Qty: {orderSubmitted.quantity} •
                  Total: ₹{orderSubmitted.totalPrice.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="bg-[#ff6600] text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-[#e65c00] transition shrink-0"
            >
              Open Cart & Checkout
            </button>
          </div>
        )}

        {/* 4-Step Progress Bar */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 mt-6 shadow-2xs">
          <div className="flex items-center justify-between text-[11px] font-bold mb-3">
            <span className="text-gray-500 uppercase tracking-wider">
              4 STEPS
            </span>
            <span className="text-[#24007a]">{percentComplete}% COMPLETE</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 1, label: "Printer" },
              { id: 2, label: "Material" },
              { id: 3, label: "Infill" },
              { id: 4, label: "Finalize" },
            ].map((s) => {
              const isDone = completedSteps.includes(s.id);
              const isCurrent = activeStep === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveStep(s.id as 1 | 2 | 3 | 4)}
                  className={`flex items-center gap-2.5 p-2 rounded-lg border text-left transition ${
                    isCurrent
                      ? "border-[#24007a] bg-purple-50/40"
                      : isDone
                      ? "border-green-300 bg-green-50/40"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center shrink-0 ${
                      isDone
                        ? "bg-green-600 text-white"
                        : isCurrent
                        ? "bg-[#24007a] text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {isDone ? "✓" : s.id}
                  </span>
                  <span
                    className={`text-xs font-bold ${
                      isCurrent ? "text-[#24007a]" : "text-gray-700"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Configurator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-start">
          {/* ================= LEFT COLUMN: MODEL UPLOADER (5 COLS) ================= */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-2xs">
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                <span
                  className={`w-2 h-2 rounded-full ${
                    modelFile ? "bg-green-500" : "bg-amber-400"
                  }`}
                />
                <span>
                  {modelFile
                    ? `Model loaded: ${modelFile.name}`
                    : "Awaiting your model"}
                </span>
              </div>

              <div className="border-2 border-dashed border-blue-200 bg-blue-50/30 rounded-xl p-8 text-center flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl bg-[#2563eb] text-white flex items-center justify-center mb-3 shadow-sm">
                  <Box className="w-6 h-6" />
                </div>
                <h2 className="text-base font-black text-gray-900">
                  Drop your 3D model here
                </h2>
                <p className="text-[11px] text-gray-500 mt-1">
                  or choose a file from your computer
                </p>

                <div className="flex flex-wrap justify-center gap-1.5 my-4">
                  {["STL", "OBJ", "STEP", "IGES"].map((ext) => (
                    <span
                      key={ext}
                      className="text-[10px] font-bold bg-white border border-gray-200 text-gray-700 px-2 py-0.5 rounded"
                    >
                      {ext}
                    </span>
                  ))}
                  <span className="text-[10px] font-bold bg-[#2563eb] text-white px-2 py-0.5 rounded">
                    3MF multicolour
                  </span>
                </div>

                <label className="cursor-pointer bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold px-6 py-2.5 rounded-lg flex items-center gap-2 shadow-sm transition">
                  <Upload className="w-4 h-4" />
                  <span>{modelFile ? "Replace Model" : "Upload Model"}</span>
                  <input
                    type="file"
                    accept=".stl,.obj,.step,.stp,.iges,.igs,.3mf,.zip,.rar"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                <p className="text-[10px] text-gray-400 mt-3">
                  .zip and .rar are accepted too • One model per file
                </p>

                <button
                  type="button"
                  onClick={handleTrySample}
                  className="text-xs font-bold text-[#2563eb] hover:underline mt-3"
                >
                  Try a sample model
                </button>
              </div>

              {/* File Unit Selector */}
              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-6 text-xs">
                <span className="font-bold text-gray-500 uppercase text-[11px]">
                  File Unit
                </span>
                <label className="flex items-center gap-2 cursor-pointer font-semibold text-gray-800">
                  <input
                    type="radio"
                    name="fileUnit"
                    checked={fileUnit === "mm"}
                    onChange={() => setFileUnit("mm")}
                    className="accent-[#2563eb]"
                  />
                  mm
                </label>
                <label className="flex items-center gap-2 cursor-pointer font-semibold text-gray-800">
                  <input
                    type="radio"
                    name="fileUnit"
                    checked={fileUnit === "Inch"}
                    onChange={() => setFileUnit("Inch")}
                    className="accent-[#2563eb]"
                  />
                  Inch
                </label>
              </div>

              {/* Rotation Controls */}
              <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap items-center gap-3 text-xs">
                <span className="font-bold text-gray-500 uppercase text-[11px] flex items-center gap-1">
                  <RotateCw className="w-3.5 h-3.5" /> Rotation
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-gray-500 font-bold">X</span>
                  <input
                    type="number"
                    value={rotX}
                    onChange={(e) => setRotX(Number(e.target.value))}
                    className="w-12 border border-gray-300 rounded px-2 py-1 text-center outline-none focus:border-[#2563eb]"
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-gray-500 font-bold">Y</span>
                  <input
                    type="number"
                    value={rotY}
                    onChange={(e) => setRotY(Number(e.target.value))}
                    className="w-12 border border-gray-300 rounded px-2 py-1 text-center outline-none focus:border-[#2563eb]"
                  />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-gray-500 font-bold">Z</span>
                  <input
                    type="number"
                    value={rotZ}
                    onChange={(e) => setRotZ(Number(e.target.value))}
                    className="w-12 border border-gray-300 rounded px-2 py-1 text-center outline-none focus:border-[#2563eb]"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleApplyRotation}
                  className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold px-3.5 py-1.5 rounded-lg transition"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: 4-STEP ACCORDION (7 COLS) ================= */}
          <div className="lg:col-span-7 space-y-4">
            {/* STEP 1: PRINTER */}
            <AccordionCard
              step={1}
              title="Printer"
              summary={printerQuality}
              isOpen={activeStep === 1}
              isCompleted={completedSteps.includes(1)}
              onToggle={() => setActiveStep(1)}
            >
              <p className="text-xs font-semibold text-gray-700 mb-3">
                Printer:{" "}
                <span className="text-[#24007a] font-bold">
                  {printerQuality}
                </span>
              </p>
              <div className="space-y-2.5">
                {PRINTER_QUALITIES.map((q) => (
                  <label
                    key={q.id}
                    onClick={() => setPrinterQuality(q.label)}
                    className={`flex items-center gap-3 p-3 border rounded-xl cursor-pointer text-xs font-semibold transition ${
                      printerQuality === q.label
                        ? "border-[#2563eb] bg-blue-50/40 text-[#1d4ed8]"
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    }`}
                  >
                    <input
                      type="radio"
                      checked={printerQuality === q.label}
                      onChange={() => setPrinterQuality(q.label)}
                      className="accent-[#2563eb]"
                    />
                    {q.label}
                  </label>
                ))}
              </div>
              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => markStepCompleteAndNext(1)}
                  className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold px-6 py-2.5 rounded-lg transition"
                >
                  Next
                </button>
              </div>
            </AccordionCard>

            {/* STEP 2: MATERIAL */}
            <AccordionCard
              step={2}
              title="Material"
              summary={`${material} • ${color}`}
              isOpen={activeStep === 2}
              isCompleted={completedSteps.includes(2)}
              onToggle={() => setActiveStep(2)}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                {MATERIALS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMaterial(m.id)}
                    className={`p-3 border rounded-xl text-left transition ${
                      material === m.id
                        ? "border-[#2563eb] bg-blue-50/40"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <p className="text-xs font-black text-gray-900">
                      {m.label}
                    </p>
                    <p className="text-[11px] text-gray-500 mt-0.5">{m.desc}</p>
                  </button>
                ))}
              </div>

              <p className="text-xs font-bold text-gray-700 mb-2">
                Filament Color:{" "}
                <span className="text-[#24007a]">{color}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {FILAMENT_COLORS.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setColor(c.name)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-2 transition ${
                      color === c.name
                        ? "border-[#2563eb] bg-blue-50/40 text-[#1d4ed8]"
                        : "border-gray-200 text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-gray-300"
                      style={{ backgroundColor: c.hex }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => markStepCompleteAndNext(2)}
                  className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold px-6 py-2.5 rounded-lg transition"
                >
                  Next
                </button>
              </div>
            </AccordionCard>

            {/* STEP 3: INFILL */}
            <AccordionCard
              step={3}
              title="Infill"
              summary={`${infillDensity} • ${infillPattern}`}
              isOpen={activeStep === 3}
              isCompleted={completedSteps.includes(3)}
              onToggle={() => setActiveStep(3)}
            >
              <p className="text-xs font-bold text-gray-700 mb-2">
                Infill Density
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                {INFILL_DENSITIES.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setInfillDensity(d.label)}
                    className={`px-3.5 py-2.5 rounded-xl border text-xs font-semibold text-left transition ${
                      infillDensity === d.label
                        ? "border-[#2563eb] bg-blue-50/40 text-[#1d4ed8]"
                        : "border-gray-200 text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>

              <p className="text-xs font-bold text-gray-700 mb-2">
                Infill Pattern
              </p>
              <div className="flex flex-wrap gap-2">
                {INFILL_PATTERNS.map((pat) => (
                  <button
                    key={pat}
                    type="button"
                    onClick={() => setInfillPattern(pat)}
                    className={`px-4 py-2 rounded-lg border text-xs font-bold transition ${
                      infillPattern === pat
                        ? "border-[#2563eb] bg-[#2563eb] text-white"
                        : "border-gray-200 text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    {pat}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => markStepCompleteAndNext(3)}
                  className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold px-6 py-2.5 rounded-lg transition"
                >
                  Next
                </button>
              </div>
            </AccordionCard>

            {/* STEP 4: FINALIZE */}
            <AccordionCard
              step={4}
              title="Finalize"
              summary={`Qty: ${quantity} • ₹${pricing.total.toLocaleString("en-IN")}`}
              isOpen={activeStep === 4}
              isCompleted={completedSteps.includes(4)}
              onToggle={() => setActiveStep(4)}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-gray-700">Quantity</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-8 h-8 border border-gray-300 rounded-lg font-black text-gray-700 hover:border-[#24007a]"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-bold">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="w-8 h-8 border border-gray-300 rounded-lg font-black text-gray-700 hover:border-[#24007a]"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Model:</span>
                    <span className="font-bold text-gray-900">
                      {modelFile?.name || "enclosure_sample_v2.3mf"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Quality:</span>
                    <span className="font-bold text-gray-900">
                      {printerQuality}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Material & Color:</span>
                    <span className="font-bold text-gray-900">
                      {material} ({color})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Infill:</span>
                    <span className="font-bold text-gray-900">
                      {infillDensity} • {infillPattern}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-black text-green-600 border-t border-gray-200 pt-2 mt-2">
                    <span>Estimated Total:</span>
                    <span>₹{pricing.total.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowOrderModal(true)}
                  className="w-full bg-[#ff6600] hover:bg-[#e65c00] text-white text-xs font-black py-3.5 rounded-xl flex items-center justify-center gap-2 transition shadow-sm"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>
                    Place 3D Print Order (₹
                    {pricing.total.toLocaleString("en-IN")})
                  </span>
                </button>
              </div>
            </AccordionCard>
          </div>
        </div>

        {/* Trust Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 text-center">
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <Package className="w-6 h-6 text-[#24007a] mx-auto mb-1.5" />
            <p className="text-xs font-bold text-gray-900">
              Have a Bulk Order?
            </p>
            <Link
              href="/bulk-enquiry"
              className="text-[11px] text-[#ff6600] font-semibold hover:underline"
            >
              CLICK HERE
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
            <span className="text-[11px] text-gray-500">Pan-India Courier</span>
          </div>
        </div>

        {/* Bottom Info Tabs */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-2xs mt-8">
          <div className="flex overflow-x-auto border-b border-gray-200 px-4">
            {[
              { id: "description", label: "Description" },
              { id: "reviews", label: "Reviews" },
              { id: "articles", label: "Related Articles" },
              { id: "terms", label: "Terms Of Services" },
              { id: "other", label: "Other Info" },
              { id: "qa", label: "Q&A" },
              { id: "faq", label: "FAQ" },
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
          <div className="p-6 text-xs text-gray-600 space-y-4">
            {activeTab === "description" && (
              <div className="space-y-4">
                <p className="text-sm font-black text-gray-900">
                  Our Printer Specification:
                </p>
                <ol className="list-decimal pl-5 space-y-1.5 text-gray-700">
                  <li>
                    <strong>Build Volume:</strong> 35×35×35 cm (13.77″ × 13.77″
                    × 13.77″)
                  </li>
                  <li>
                    <strong>Filament Diameter:</strong> 1.75 mm
                  </li>
                  <li>
                    <strong>Nozzle Diameter:</strong> 0.6mm & 0.4mm
                  </li>
                  <li>
                    <strong>Infill Pattern:</strong> Gyroid or Rectilinear or
                    Grid
                  </li>
                  <li>
                    <strong>Supported Materials:</strong> PLA, PETG, ABS, ASA,
                    TPU, PA-CF
                  </li>
                </ol>
                <div className="bg-purple-50/70 border border-purple-200 rounded-xl p-4 flex items-center gap-3">
                  <ShieldCheck className="w-8 h-8 text-[#24007a] shrink-0" />
                  <div>
                    <p className="text-sm font-black text-[#24007a]">
                      IP Protection
                    </p>
                    <p className="text-xs text-gray-600">
                      To ensure your 3D CAD designs and STL/3MF files stay safe.
                    </p>
                  </div>
                </div>
              </div>
            )}
            {activeTab !== "description" && (
              <p className="text-gray-600 flex items-center gap-2">
                <Info className="w-4 h-4 text-[#24007a]" />
                Standard FDM 3D printing terms, tolerances (±0.2mm), and
                customer support apply. Contact {BUSINESS.phone} for custom B2B
                quotes.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Customer Details Modal */}
      {showOrderModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-black text-gray-900">
                Confirm Your 3D Print Order
              </h3>
              <button
                type="button"
                onClick={() => setShowOrderModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleConfirmOrder} className="space-y-3 text-xs">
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

function AccordionCard({
  step,
  title,
  summary,
  isOpen,
  isCompleted,
  onToggle,
  children,
}: {
  step: number;
  title: string;
  summary: string;
  isOpen: boolean;
  isCompleted: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-2xs">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-gray-50 transition"
      >
        <div className="flex items-center gap-3">
          <span
            className={`w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center ${
              isCompleted
                ? "bg-green-600 text-white"
                : isOpen
                ? "bg-[#2563eb] text-white"
                : "bg-gray-100 text-gray-500"
            }`}
          >
            {isCompleted ? "✓" : step}
          </span>
          <span className="text-sm font-black text-gray-900">{title}</span>
        </div>
        <span className="text-[11px] font-semibold text-gray-500 truncate max-w-[200px]">
          {summary}
        </span>
      </button>
      {isOpen && (
        <div className="px-5 pb-5 pt-2 border-t border-gray-100">
          {children}
        </div>
      )}
    </div>
  );
}