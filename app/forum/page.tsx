"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, MessageSquare, Flame, CheckCircle, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ForumPage() {
  const topics = [
    { title: "ESP32-CAM brownout detector reset while capturing images on Wi-Fi", author: "MakerKiran", replies: 14, category: "ESP32 & Wireless", solved: true },
    { title: "Best PWM frequency for driving NEMA17 stepper motor with A4988 driver?", author: "RoboDev_99", replies: 8, category: "Motors & Actuators", solved: false },
    { title: "Connecting 4S LiPo battery directly to step-down buck converter", author: "Aakash_P", replies: 23, category: "Power & Batteries", solved: true },
    { title: "Calibrating MPU6050 accelerometer offset values in Arduino IDE 2.0", author: "CircuitGuru", replies: 19, category: "Sensors & Modules", solved: true }
  ];

  return (
    <main className="min-h-screen bg-[#f8f9fa] flex flex-col justify-between font-sans">
      <Navbar />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-8 flex-1 w-full">
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#ff6600]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-bold">Community Forum</span>
        </div>

        <div className="bg-white border rounded-2xl p-6 sm:p-8 mb-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-[#ff6600]" />
              <h1 className="text-2xl font-black text-gray-900">ElectroKart Maker Community Forum</h1>
            </div>
            <p className="text-xs text-gray-500 mt-1">Ask questions, share code snippets, and get troubleshooting advice from 30,000+ hardware makers.</p>
          </div>
          <button className="bg-[#24007a] hover:bg-[#1a0059] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition shrink-0">
            + Start Discussion
          </button>
        </div>

        <div className="bg-white border rounded-xl overflow-hidden shadow-2xs divide-y divide-gray-100">
          {topics.map((t, idx) => (
            <div key={idx} className="p-4 sm:p-5 flex items-center justify-between hover:bg-orange-50/40 transition gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded">{t.category}</span>
                  {t.solved && (
                    <span className="text-[10px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded flex items-center gap-0.5">
                      <CheckCircle className="w-3 h-3" /> Solved
                    </span>
                  )}
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-gray-900 hover:text-[#ff6600] cursor-pointer">
                  {t.title}
                </h3>
                <p className="text-[11px] text-gray-500">Started by <span className="font-semibold text-gray-700">{t.author}</span></p>
              </div>

              <div className="flex items-center gap-4 shrink-0 text-xs">
                <span className="flex items-center gap-1 text-gray-500 font-mono">
                  <MessageSquare className="w-3.5 h-3.5" /> {t.replies}
                </span>
                <ArrowRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}