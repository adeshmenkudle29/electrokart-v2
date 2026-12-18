"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Cpu,
  Box,
  Scissors,
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const SERVICES = [
  {
    id: "pcb",
    title: "PCB Manufacturing",
    subtitle: "Quick Turn Prototypes",
    icon: Cpu,
    href: "/pcb-manufacturing",
  },
  {
    id: "3d",
    title: "3D Printing",
    subtitle: "SLA, FDM & Industrial",
    icon: Box,
    href: "/3d-printing",
  },
  {
    id: "laser",
    title: "Laser Cutting",
    subtitle: "Metal & Non-Metal",
    icon: Scissors,
    href: "/shop?category=laser-cutting",
  },
  {
    id: "battery",
    title: "Custom Battery Pack",
    subtitle: "Li-ion & LiFePO4",
    icon: BatteryCharging,
    href: "/custom-battery-pack",
  },
];

const SLIDES = [
  {
    badge: "PRECISION RAPID PROTOTYPING",
    title: "Custom SLA & FDM 3D Printing Service",
    description:
      "High-resolution functional parts printed and dispatched in 24 hours.",
    cta: "Get Instant Quote",
    href: "/shop?category=3d-printing",
    gradient: "from-[#1e293b] via-[#0f172a] to-[#ff6600]",
  },
  {
    badge: "FAST TURNAROUND FR-4",
    title: "Online PCB Manufacturing Service",
    description:
      "Upload your Gerber .zip/.rar file and get industrial-grade 1–6 layer PCBs fabricated.",
    cta: "Get Instant Quote",
    href: "/pcb-manufacturing",
    gradient: "from-[#24007a] via-[#1a0059] to-[#ff6600]",
  },
  {
    badge: "ROBOTICS & IOT ESSENTIALS",
    title: "Sensors, ESP32 & Arduino Modules",
    description:
      "Genuine development boards and components ready for same-day dispatch.",
    cta: "Shop Components",
    href: "/shop",
    gradient: "from-[#0f172a] via-[#1e1b4b] to-[#24007a]",
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = SLIDES[activeSlide];

  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Sidebar Service Cards */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            const isPCB = service.id === "pcb";
            return (
              <Link
                key={service.id}
                href={service.href}
                className={`group flex items-center gap-3.5 p-4 rounded-xl border transition shadow-2xs ${
                  isPCB
                    ? "bg-white border-orange-200 hover:border-[#ff6600] hover:shadow-sm"
                    : "bg-white border-gray-200 hover:border-[#ff6600] hover:shadow-sm"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition ${
                    isPCB
                      ? "bg-[#ff6600] text-white"
                      : "bg-orange-50 text-[#ff6600] group-hover:bg-[#ff6600] group-hover:text-white"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p
                    className={`text-sm font-black truncate ${
                      isPCB
                        ? "text-[#ff6600]"
                        : "text-gray-900 group-hover:text-[#ff6600]"
                    }`}
                  >
                    {service.title}
                  </p>
                  <p className="text-[11px] text-gray-500 truncate">
                    {service.subtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Right Hero Banner Carousel */}
        <div
          className={`lg:col-span-9 relative rounded-2xl overflow-hidden bg-gradient-to-r ${currentSlide.gradient} text-white p-8 sm:p-12 flex flex-col justify-center min-h-[300px] shadow-md transition-all duration-500`}
        >
          <span className="inline-block self-start bg-white/15 backdrop-blur-xs text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full mb-4">
            {currentSlide.badge}
          </span>

          <h2 className="text-3xl sm:text-4xl font-black leading-tight max-w-xl">
            {currentSlide.title}
          </h2>

          <p className="text-xs sm:text-sm text-gray-200 mt-3 max-w-lg">
            {currentSlide.description}
          </p>

          <div className="mt-6">
            <Link
              href={currentSlide.href}
              className="inline-block bg-[#ff6600] hover:bg-[#e65c00] text-white text-xs sm:text-sm font-black px-6 py-3 rounded-xl transition shadow-sm"
            >
              {currentSlide.cta}
            </Link>
          </div>

          {/* Left / Right Arrows */}
          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) =>
                prev === 0 ? SLIDES.length - 1 : prev - 1
              )
            }
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 flex items-center justify-center transition"
          >
            <ChevronLeft className="w-4 h-4 text-white" />
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) => (prev + 1) % SLIDES.length)
            }
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 flex items-center justify-center transition"
          >
            <ChevronRight className="w-4 h-4 text-white" />
          </button>

          {/* Pagination Dots */}
          <div className="absolute bottom-5 left-8 flex items-center gap-2">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  activeSlide === idx
                    ? "w-7 bg-white"
                    : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}