"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cpu, Printer, Scissors, BatteryCharging, ChevronLeft, ChevronRight } from "lucide-react";

export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  bgGradient: string;
}

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    badge: "NEXT GEN ROBOTICS 2026",
    title: "Industrial Grade Components Delivered Fast",
    description: "Over 15,000+ original sensors, drone electronics, microcontrollers, and precision hardware.",
    buttonText: "Explore Components",
    buttonLink: "/shop",
    bgGradient: "from-[#24007a] via-[#3b0b8c] to-[#ff6600]",
  },
  {
    id: "slide-2",
    badge: "PRECISION RAPID PROTOTYPING",
    title: "Custom SLA & FDM 3D Printing Service",
    description: "High-resolution functional parts printed and dispatched in 24 hours.",
    buttonText: "Get Instant Quote",
    buttonLink: "/bulk-enquiry",
    bgGradient: "from-[#0f172a] via-[#1e293b] to-[#ff6600]",
  },
  {
    id: "slide-3",
    badge: "BATTERY PACK DESIGN",
    title: "Custom Lithium-Ion & LiFePO4 Battery Assembly",
    description: "Spot welded certified battery packs tailored with BMS protection for EV and drones.",
    buttonText: "Order Custom Pack",
    buttonLink: "/bulk-enquiry",
    bgGradient: "from-[#14532d] via-[#15803d] to-[#ff6600]",
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const sideServices = [
    { title: "PCB Manufacturing", icon: Cpu, desc: "Quick Turn Prototypes" },
    { title: "3D Printing", icon: Printer, desc: "SLA, FDM & Industrial" },
    { title: "Laser Cutting", icon: Scissors, desc: "Metal & Non-Metal" },
    { title: "Custom Battery Pack", icon: BatteryCharging, desc: "Li-ion & LiFePO4" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % DEFAULT_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + DEFAULT_SLIDES.length) % DEFAULT_SLIDES.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % DEFAULT_SLIDES.length);
  };

  const active = DEFAULT_SLIDES[currentSlide];

  return (
    <section className="max-w-[1440px] mx-auto px-6 sm:px-10 py-5 font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Left Side Service Tiles */}
        <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-2.5">
          {sideServices.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-xl p-3.5 flex items-center gap-3 hover:border-[#ff6600] hover:shadow-xs transition group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-[#ff6600] group-hover:bg-[#ff6600] group-hover:text-white transition shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 group-hover:text-[#ff6600] transition">
                    {s.title}
                  </h4>
                  <p className="text-[10px] text-gray-500">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Center Main Carousel Banner */}
        <div
          className={`lg:col-span-9 rounded-2xl bg-gradient-to-r ${active.bgGradient} p-8 text-white flex flex-col justify-between relative overflow-hidden shadow-sm min-h-[300px] transition-all duration-500`}
        >
          {/* Controls */}
          <button
            onClick={prevSlide}
            aria-label="Previous Slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next Slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Slide Content */}
          <div className="relative z-10 max-w-xl pr-6">
            <span className="bg-white/20 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full">
              {active.badge}
            </span>
            <h1 className="text-2xl sm:text-4xl font-black mt-3 leading-tight">
              {active.title}
            </h1>
            <p className="text-xs sm:text-sm text-white/80 mt-2">
              {active.description}
            </p>
            <Link
              href={active.buttonLink}
              className="mt-6 inline-block bg-[#ff6600] hover:bg-[#e65c00] text-white text-xs font-bold px-6 py-2.5 rounded-lg transition shadow-xs"
            >
              {active.buttonText}
            </Link>
          </div>

          {/* Pagination Indicators */}
          <div className="flex items-center gap-2 mt-4 z-10">
            {DEFAULT_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === currentSlide ? "w-6 bg-white" : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}