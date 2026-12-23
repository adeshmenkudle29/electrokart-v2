"use client";
import { createBatteryQuote } from "@/lib/orders";

import React, { useState } from "react";
import Link from "next/link";
import {
  BatteryCharging,
  Package,
  Headphones,
  ShieldCheck,
  Truck,
  Banknote,
  CheckCircle2,
  Paperclip,
} from "lucide-react";

export interface CustomBatteryRequest {
  requestId: string;
  createdAt: string;
  status: "Pending Review" | "Quoted" | "Confirmed" | "In Assembly" | "Shipped";
  batteryChemistry: string;
  maxCapacityMah: string;
  preferredCellModel: string;
  nominalVoltage: string;
  continuousCurrentAmp: string;
  peakCurrentAmp: string;
  needBms: "Yes" | "No";
  dimensions: { length: string; width: string; height: string };
  email: string;
  fullName: string;
  companyName: string;
  gstNumber: string;
  address: string;
  contactNumber: string;
  connectorType: string;
  quantity: number;
  attachmentName: string;
  note: string;
}

const CELL_MODELS = [
  "Orange 18650 & ICR BSR Cells",
  "BAK 18650 & 21700 NMC Cells",
  "Panasonic 18650 & 21700 INR Cells",
  "LG 18650 & 21700 INR Cells",
  "Lishen 18650 & 21700 INR Cells",
  "Molicel 18650 & 21700 INR Cells",
  "Samsung 18650 & 21700 INR Cells",
  "Sony 18650 & 21700 INR Cells",
];

export default function CustomBatteryPackPage() {
  // Left Column Fields
  const [batteryChemistry, setBatteryChemistry] = useState("");
  const [maxCapacityMah, setMaxCapacityMah] = useState("");
  const [preferredCellModel, setPreferredCellModel] = useState("");
  const [nominalVoltage, setNominalVoltage] = useState("");
  const [continuousCurrentAmp, setContinuousCurrentAmp] = useState("");
  const [peakCurrentAmp, setPeakCurrentAmp] = useState("");
  const [needBms, setNeedBms] = useState<"Yes" | "No">("Yes");
  const [lengthMm, setLengthMm] = useState("");
  const [widthMm, setWidthMm] = useState("");
  const [heightMm, setHeightMm] = useState("");

  // Right Column Fields
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [address, setAddress] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [connectorType, setConnectorType] = useState("");
  const [quantity, setQuantity] = useState<number>(1);
  const [attachment, setAttachment] = useState<File | null>(null);
  const [note, setNote] = useState("");

  const [submittedRequest, setSubmittedRequest] =
    useState<CustomBatteryRequest | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newRequest: CustomBatteryRequest = {
      requestId: `BAT-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
      status: "Pending Review",
      batteryChemistry,
      maxCapacityMah,
      preferredCellModel,
      nominalVoltage,
      continuousCurrentAmp,
      peakCurrentAmp,
      needBms,
      dimensions: { length: lengthMm, width: widthMm, height: heightMm },
      email: email.trim(),
      fullName: fullName.trim(),
      companyName: companyName.trim(),
      gstNumber: gstNumber.trim().toUpperCase(),
      address: address.trim(),
      contactNumber: contactNumber.trim(),
      connectorType: connectorType.trim(),
      quantity,
      attachmentName: attachment?.name || "None",
      note: note.trim(),
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem("electrokart_battery_orders") || "[]"
      );
      localStorage.setItem(
        "electrokart_battery_orders",
        JSON.stringify([newRequest, ...existing])
      );
    } catch (_) {}

    setSubmittedRequest(newRequest);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans pb-16">
      {/* Header & Breadcrumb */}
      <div className="bg-white border-b border-gray-200 px-6 sm:px-10 py-4">
        <div className="max-w-[1400px] mx-auto">
          <h1 className="text-xl font-black text-gray-900">Service Details</h1>
          <div className="text-xs text-gray-500 mt-1 flex items-center gap-1.5">
            <Link href="/" className="hover:text-[#ff6600]">
              Home
            </Link>
            <span>›</span>
            <Link href="/shop" className="hover:text-[#ff6600]">
              Shop
            </Link>
            <span>›</span>
            <span className="font-semibold text-gray-900">
              ElectroKart Customized Lithium Ion Battery Pack
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-10 pt-8">
        {/* Confirmation Banner */}
        {submittedRequest && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-5 flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <p className="text-sm font-black text-green-900">
                Custom Battery Pack Request Submitted! (ID:{" "}
                <span className="font-mono">{submittedRequest.requestId}</span>)
              </p>
              <p className="text-green-800">
                Specs: {submittedRequest.batteryChemistry} •{" "}
                {submittedRequest.nominalVoltage}V •{" "}
                {submittedRequest.maxCapacityMah}mAh • BMS:{" "}
                {submittedRequest.needBms} • Qty: {submittedRequest.quantity}
              </p>
              <p className="text-green-700">
                Our engineering team will review your requirements and send a
                custom quotation to{" "}
                <strong>{submittedRequest.email}</strong>.
              </p>
            </div>
          </div>
        )}

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side Visual Preview Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[320px] shadow-2xs">
              <div className="w-24 h-24 rounded-2xl bg-purple-50 text-[#24007a] flex items-center justify-center mb-4 border border-purple-100">
                <BatteryCharging className="w-12 h-12" />
              </div>
              <p className="text-sm font-black text-gray-900 text-center">
                PACKS BUILT TO YOUR SPEC
              </p>
              <p className="text-xs text-gray-500 mt-1 text-center max-w-xs">
                Custom Li-ion & LiFePO4 battery packs spot-welded with optional
                smart BMS protection and industrial connectors.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2 text-[10px] font-bold">
                <span className="bg-orange-50 text-[#ff6600] border border-orange-200 px-2.5 py-1 rounded">
                  Li-ion
                </span>
                <span className="bg-purple-50 text-[#24007a] border border-purple-200 px-2.5 py-1 rounded">
                  LiFePO4
                </span>
                <span className="bg-green-50 text-green-700 border border-green-200 px-2.5 py-1 rounded">
                  With / Without BMS
                </span>
              </div>
            </div>
          </div>

          {/* Right Side Service Info + Form */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <span className="text-[11px] font-bold text-[#24007a] uppercase tracking-wider">
                ElectroKart Services
              </span>
              <h2 className="text-2xl font-black text-gray-900 mt-0.5">
                ElectroKart Customized Lithium Ion Battery Pack
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                (0 customer reviews)
              </p>
              <p className="text-xs text-gray-600 mt-2">
                For bulk orders or B2B inquiries, email:{" "}
                <strong className="text-gray-900">support@electrokart.online</strong>
              </p>
              <p className="text-xs font-mono text-gray-500 mt-0.5">
                SKU: 1424097
              </p>
            </div>

            {/* Form Card */}
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-2xs">
              <div className="bg-[#24007a] text-white px-5 py-3 flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-white text-[#24007a] text-[11px] font-black flex items-center justify-center">
                  1
                </span>
                <span className="text-sm font-bold">
                  Custom Battery Details
                </span>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Battery Chemistry */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Battery Chemistry<span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      value={batteryChemistry}
                      onChange={(e) => setBatteryChemistry(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white outline-none focus:border-[#24007a]"
                    >
                      <option value="">Please select</option>
                      <option value="Li-ion (NMC)">Li-ion (NMC)</option>
                      <option value="LiFePO4 (LFP)">LiFePO4 (LFP)</option>
                      <option value="LiPo">LiPo</option>
                    </select>
                  </div>

                  {/* Email Id */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Email Id<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email Id"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                  </div>

                  {/* Max Capacity */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Max Battery Pack capacity(mAh)
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      required
                      min={100}
                      value={maxCapacityMah}
                      onChange={(e) => setMaxCapacityMah(e.target.value)}
                      placeholder="Enter maximum capacity"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                  </div>

                  {/* Full Name */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Full Name<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                  </div>

                  {/* Preferred Cell Model */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Preferred Cell Model
                    </label>
                    <select
                      value={preferredCellModel}
                      onChange={(e) => setPreferredCellModel(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white outline-none focus:border-[#24007a]"
                    >
                      <option value="">---Select---</option>
                      {CELL_MODELS.map((model) => (
                        <option key={model} value={model}>
                          {model}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Company Name */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Enter company name"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                  </div>

                  {/* Nominal Voltage */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Nominal Battery pack voltage(V)
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={nominalVoltage}
                      onChange={(e) => setNominalVoltage(e.target.value)}
                      placeholder="Enter nominal voltage"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                  </div>

                  {/* GST Number */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      GST Number
                    </label>
                    <input
                      type="text"
                      value={gstNumber}
                      onChange={(e) =>
                        setGstNumber(e.target.value.toUpperCase())
                      }
                      placeholder="GSTIN (OPTIONAL)"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                  </div>

                  {/* Continuous Current */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Current Consumption Continuous(Amp)
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={continuousCurrentAmp}
                      onChange={(e) => setContinuousCurrentAmp(e.target.value)}
                      placeholder="Enter current consumption(Continuous)"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Address
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Enter your billing address"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                  </div>

                  {/* Peak Current */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Current consumption Peak(Amp)
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      required
                      value={peakCurrentAmp}
                      onChange={(e) => setPeakCurrentAmp(e.target.value)}
                      placeholder="Enter current consumption(Peak)"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                  </div>

                  {/* Contact Number */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Contact Number<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      placeholder="Enter your Mobile Number"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                  </div>

                  {/* Need BMS? */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-2">
                      Need BMS?<span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center gap-6">
                      <label className="flex items-center gap-2 cursor-pointer font-semibold text-gray-800">
                        <input
                          type="radio"
                          name="needBms"
                          checked={needBms === "Yes"}
                          onChange={() => setNeedBms("Yes")}
                          className="accent-[#24007a]"
                        />
                        Yes
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer font-semibold text-gray-800">
                        <input
                          type="radio"
                          name="needBms"
                          checked={needBms === "No"}
                          onChange={() => setNeedBms("No")}
                          className="accent-[#24007a]"
                        />
                        No
                      </label>
                    </div>
                  </div>

                  {/* Connector Type */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Connector Type
                    </label>
                    <input
                      type="text"
                      value={connectorType}
                      onChange={(e) => setConnectorType(e.target.value)}
                      placeholder="Charge / Discharge Connector Type"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                  </div>

                  {/* Battery Dimensions */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Battery Dimension(mm)
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="number"
                        value={lengthMm}
                        onChange={(e) => setLengthMm(e.target.value)}
                        placeholder="length"
                        className="w-full border border-gray-300 rounded-lg px-2.5 py-2 outline-none focus:border-[#24007a]"
                      />
                      <input
                        type="number"
                        value={widthMm}
                        onChange={(e) => setWidthMm(e.target.value)}
                        placeholder="width"
                        className="w-full border border-gray-300 rounded-lg px-2.5 py-2 outline-none focus:border-[#24007a]"
                      />
                      <input
                        type="number"
                        value={heightMm}
                        onChange={(e) => setHeightMm(e.target.value)}
                        placeholder="height"
                        className="w-full border border-gray-300 rounded-lg px-2.5 py-2 outline-none focus:border-[#24007a]"
                      />
                    </div>
                  </div>

                  {/* Quantity */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={quantity}
                      onChange={(e) =>
                        setQuantity(Math.max(1, Number(e.target.value)))
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                  </div>

                  {/* Reference Attachment */}
                  <div className="sm:col-span-2">
                    <label className="block font-bold text-gray-700 mb-1">
                      Reference Attachment
                    </label>
                    <div className="flex items-center gap-3">
                      <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-lg px-3 py-2 text-xs font-semibold text-gray-700 flex items-center gap-1.5 transition">
                        <Paperclip className="w-3.5 h-3.5" />
                        <span>Choose file</span>
                        <input
                          type="file"
                          onChange={(e) =>
                            setAttachment(e.target.files?.[0] || null)
                          }
                          className="hidden"
                        />
                      </label>
                      <span className="text-[11px] text-gray-500">
                        {attachment ? attachment.name : "No file chosen"}
                      </span>
                    </div>
                  </div>

                  {/* Your note */}
                  <div className="sm:col-span-2">
                    <label className="block font-bold text-gray-700 mb-1">
                      Your note
                    </label>
                    <textarea
                      rows={4}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Your note"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#24007a]"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-[#24007a] hover:bg-[#ff6600] text-white text-xs font-black px-8 py-3 rounded-lg transition shadow-sm"
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>

            {/* Trust Icons Row */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2 text-center">
              <div className="bg-white border border-gray-200 rounded-xl p-3">
                <Package className="w-5 h-5 text-[#24007a] mx-auto mb-1" />
                <p className="text-[11px] font-bold text-gray-800">
                  Have a Bulk Order?
                </p>
                <Link
                  href="/bulk-enquiry"
                  className="text-[10px] text-[#ff6600] font-semibold hover:underline"
                >
                  Click Here
                </Link>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-3">
                <Headphones className="w-5 h-5 text-[#24007a] mx-auto mb-1" />
                <p className="text-[11px] font-bold text-gray-800">
                  Need Support?
                </p>
                <span className="text-[10px] text-[#ff6600] font-semibold">
                  Click Here
                </span>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-3">
                <ShieldCheck className="w-5 h-5 text-[#24007a] mx-auto mb-1" />
                <p className="text-[10px] font-bold text-gray-800 leading-tight">
                  2-Day Claim Window for DOA / Damaged Items
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-3">
                <Truck className="w-5 h-5 text-[#24007a] mx-auto mb-1" />
                <p className="text-[11px] font-bold text-gray-800">
                  Free Delivery Above ₹999
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-3 col-span-2 sm:col-span-1">
                <Banknote className="w-5 h-5 text-[#24007a] mx-auto mb-1" />
                <p className="text-[11px] font-bold text-gray-800">
                  COD with Advance Payment*
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}