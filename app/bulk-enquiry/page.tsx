"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, Award, ShieldCheck, Users, Headphones, PackageCheck, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function BulkEnquiryPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", details: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const reasons = [
    { title: "Direct Tier 1 Sourcing", icon: Award, desc: "Original genuine manufacturer stock" },
    { title: "GST Invoicing", icon: ShieldCheck, desc: "Input tax credit compliant invoices" },
    { title: "Dedicated Key Accounts", icon: Users, desc: "Special pricing for colleges & industries" },
    { title: "Priority Support", icon: Headphones, desc: "Engineers on call for technical BOM sizing" },
    { title: "Fast Lead Times", icon: PackageCheck, desc: "Bulk dispatches in 24-48 business hours" },
  ];

  const industries = ["IoT / Robotics", "Industrial Automation", "Medical Devices", "Renewable Energy", "Drone Manufacturers", "Defence / Aerospace"];

  return (
    <main className="min-h-screen bg-[#f8f9fa] flex flex-col justify-between font-sans">
      <Navbar />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-8 flex-1 w-full">
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#ff6600]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-bold">Bulk Enquiry (B2B)</span>
        </div>

        {/* Top Banner */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 mb-8 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-[10px] font-bold text-[#ff6600] uppercase tracking-widest bg-orange-50 px-2 py-0.5 rounded">
              BUSINESS TO BUSINESS
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mt-2">
              Power Your Innovation with Bulk Component Supply
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
              We are India's fast-growing electronics hardware distributor with pan-India delivery capability and dedicated institutional account management.
            </p>
          </div>
          <div className="w-full max-w-sm rounded-xl overflow-hidden border">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80"
              alt="B2B team"
              className="w-full h-44 object-cover"
            />
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-10">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Why Procure via ElectroKart B2B?</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <div key={i} className="bg-white border rounded-xl p-4 text-center flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-[#ff6600] mb-2">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-gray-900">{r.title}</h4>
                  <p className="text-[10px] text-gray-500 mt-1">{r.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Industries Served Strip */}
        <div className="bg-white border rounded-xl p-6 mb-10">
          <h3 className="text-xs font-bold uppercase text-gray-500 tracking-wider mb-3">Key Industries We Serve</h3>
          <div className="flex flex-wrap gap-2">
            {industries.map((ind, i) => (
              <span key={i} className="text-xs bg-gray-100 text-gray-800 font-semibold px-3 py-1.5 rounded-full border border-gray-200">
                {ind}
              </span>
            ))}
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="bg-white border rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto shadow-xs">
          <h3 className="text-base font-bold text-gray-900 mb-1">Submit Your Bill of Materials (BOM)</h3>
          <p className="text-xs text-gray-500 mb-5">Our B2B technical sales rep will respond within 2-4 business hours.</p>

          {sent ? (
            <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl text-xs font-medium text-center">
              Thank you! Your quotation request has been received. Our B2B coordinator will email you shortly.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Contact Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:border-[#ff6600]"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Official Work Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="rahul@company.com"
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:border-[#ff6600]"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 9876543210"
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:border-[#ff6600]"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Company / College Name</label>
                  <input
                    type="text"
                    placeholder="Institution name"
                    className="w-full border rounded-lg px-3 py-2 outline-none focus:border-[#ff6600]"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-1">Required Parts & Quantities *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Paste your part list, SKU numbers and target volumes (e.g. 50x ESP32, 100x Ultrasonic Sensors, 20x 3S LiPo batteries)"
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:border-[#ff6600]"
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#ff6600] hover:bg-[#e65c00] text-white font-bold py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition"
              >
                <Send className="w-4 h-4" /> Submit Bulk Quotation Request
              </button>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}