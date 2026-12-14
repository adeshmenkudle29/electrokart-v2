"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { Star, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";

export default function ServicesAndTrust() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      title: "ElectroKart Online FDM 3D Printing Service",
      href: "/shop?cat=3d-printing",
      iconSvg: (
        <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-white fill-none stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="25" width="60" height="55" rx="4" />
          <path d="M30 40h40M50 40v25" />
          <rect x="44" y="65" width="12" height="6" fill="white" />
          <path d="M40 80h20" />
          <circle cx="50" cy="18" r="3" fill="white" />
          <path d="M35 18h30" />
        </svg>
      ),
    },
    {
      title: "ElectroKart Metal Laser Cutting",
      href: "/shop?cat=laser-cutting",
      iconSvg: (
        <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-white fill-none stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round">
          <path d="M35 25h30v20l-15 15-15-15z" />
          <path d="M50 60v10" strokeDasharray="3 3" />
          <path d="M30 80l40-10-15-20-40 15z" />
          <path d="M45 75l5 2 2-5" />
        </svg>
      ),
    },
    {
      title: "ElectroKart Customized Lithium ion Battery Pack",
      href: "/shop?cat=battery-packs",
      iconSvg: (
        <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-white fill-none stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round">
          <rect x="15" y="45" width="30" height="35" rx="3" />
          <rect x="55" y="45" width="30" height="35" rx="3" />
          <path d="M25 40v5M35 40v5M65 40v5M75 40v5" />
          <path d="M30 55l-3 8h6l-3 9M70 55l-3 8h6l-3 9" />
          <circle cx="20" cy="90" r="4" />
          <circle cx="35" cy="90" r="4" />
          <circle cx="50" cy="90" r="4" />
          <circle cx="65" cy="90" r="4" />
          <circle cx="80" cy="90" r="4" />
        </svg>
      ),
    },
    {
      title: "ElectroKart Industrial 3D Print Services",
      href: "/shop?cat=industrial-3d",
      iconSvg: (
        <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-white fill-none stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round">
          <rect x="25" y="20" width="50" height="65" rx="8" />
          <line x1="25" y1="52" x2="75" y2="52" />
          <path d="M42 32h16v12H42z" />
          <circle cx="50" cy="68" r="3" fill="white" />
        </svg>
      ),
    },
    {
      title: "ElectroKart Non-Metal Laser Cutting Service",
      href: "/shop?cat=laser-cutting",
      iconSvg: (
        <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-white fill-none stroke-[2.5]" strokeLinecap="round" strokeLinejoin="round">
          <rect x="42" y="22" width="16" height="32" rx="2" />
          <line x1="50" y1="54" x2="50" y2="68" strokeDasharray="3 2" />
          <path d="M28 78h44l-6-10H34z" />
        </svg>
      ),
    },
    {
      title: "ElectroKart PCB Manufacturing Service",
      href: "/shop?cat=pcb-service",
      iconSvg: (
        <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-white fill-none stroke-[2.2]" strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="20" width="60" height="60" rx="4" />
          <circle cx="32" cy="32" r="3" fill="white" />
          <circle cx="68" cy="32" r="3" fill="white" />
          <circle cx="32" cy="68" r="3" fill="white" />
          <circle cx="68" cy="68" r="3" fill="white" />
          <path d="M35 32h15l8 8v16h10" />
          <path d="M32 45v15l8 8" />
          <circle cx="58" cy="40" r="2.5" fill="white" />
        </svg>
      ),
    },
  ];

  const reviews = [
    {
      name: "Samuel",
      initial: "S",
      date: "2026-04-23",
      rating: 5,
      comment: "Great and reliable guys. Genuine sensors and quick delivery for our university robotics project.",
      bgColor: "bg-purple-600",
    },
    {
      name: "Sashant Sankar",
      initial: "S",
      date: "2026-04-22",
      rating: 5,
      comment: "The service was prompt and the issue was resolved quickly. Very satisfied with genuine Arduino boards.",
      bgColor: "bg-amber-600",
    },
    {
      name: "Niraj Kumar Maurya",
      initial: "N",
      date: "2026-04-21",
      rating: 5,
      comment: "Better service and well-packaged components. Will order again for custom battery spot welding.",
      bgColor: "bg-emerald-600",
    },
    {
      name: "Gourav Sharma",
      initial: "G",
      date: "2026-04-18",
      rating: 5,
      comment: "Ordered drone ESC and BLDC motors. Working perfectly out of the box with quick turn-around.",
      bgColor: "bg-blue-600",
    },
    {
      name: "Anuj Agrahari",
      initial: "A",
      date: "2026-04-15",
      rating: 5,
      comment: "Good fast delivery and good customer support response on WhatsApp.",
      bgColor: "bg-red-500",
    },
  ];

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const offset = direction === "left" ? -320 : 320;
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-8 font-sans">
      
      {/* 1. Services Section */}
      <div className="mb-14">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight mb-5">
          ElectroKart Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, idx) => (
            <div
              key={idx}
              className="bg-[#f6f7f9] border border-gray-200 rounded-xl overflow-hidden flex items-stretch justify-between shadow-2xs hover:shadow-md hover:border-[#ff6600] transition group min-h-[140px]"
            >
              {/* Left Content */}
              <div className="p-5 flex flex-col justify-between flex-1 pr-3">
                <h3 className="text-sm font-bold text-gray-900 leading-snug group-hover:text-[#ff6600] transition">
                  {s.title}
                </h3>
                <Link
                  href={s.href}
                  className="mt-4 inline-block w-max bg-[#24007a] hover:bg-[#1a0059] text-white text-[11px] font-bold px-4 py-2 rounded-md transition shadow-2xs"
                >
                  Order Now
                </Link>
              </div>

              {/* Right Orange Icon Tile */}
              <div className="w-28 sm:w-32 bg-[#ff6600] flex items-center justify-center p-3 shrink-0 group-hover:brightness-105 transition">
                {s.iconSvg}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Google Backed Trust Reviews Section */}
      <div className="pt-4">
        
        {/* Title Strip */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center gap-1 font-bold text-lg sm:text-xl text-gray-800">
            <span className="text-blue-500 font-black">G</span>
            <span className="text-red-500 font-black">o</span>
            <span className="text-amber-500 font-black">o</span>
            <span className="text-blue-500 font-black">g</span>
            <span className="text-green-500 font-black">l</span>
            <span className="text-red-500 font-black">e</span>
            <span className="text-gray-900 ml-1.5 font-bold">Backed Trust in Every Order</span>
          </div>
          <div className="flex-1 h-[1px] bg-gray-200 hidden sm:block"></div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          
          {/* Left Arrow Button */}
          <button
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-gray-300 shadow-md flex items-center justify-center text-gray-700 hover:bg-gray-50 transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Scrollable Track */}
          <div
            ref={scrollRef}
            className="flex items-stretch gap-4 overflow-x-auto scrollbar-none scroll-smooth pb-2"
            style={{ scrollbarWidth: "none" }}
          >
            {/* Left Google Badge Card */}
            <div className="min-w-[220px] bg-white border border-gray-200 rounded-xl p-5 flex flex-col justify-between shadow-2xs shrink-0 text-center">
              <div>
                <div className="flex items-center justify-center gap-1 font-black text-2xl mb-1">
                  <span className="text-blue-500">G</span>
                  <span className="text-red-500">o</span>
                  <span className="text-amber-500">o</span>
                  <span className="text-blue-500">g</span>
                  <span className="text-green-500">l</span>
                  <span className="text-red-500">e</span>
                </div>
                <p className="text-xs font-bold text-gray-800">Customer Reviews</p>
                
                <div className="flex items-center justify-center gap-1 text-amber-400 my-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm font-black text-gray-900">4.8 / 5.0</p>
              </div>
              <p className="text-[10px] text-gray-400">Based on 14,200+ verified customer ratings</p>
            </div>

            {/* Testimonial Cards */}
            {reviews.map((r, i) => (
              <div
                key={i}
                className="min-w-[280px] max-w-[320px] bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between shadow-2xs shrink-0"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-full ${r.bgColor} text-white flex items-center justify-center text-xs font-bold`}>
                        {r.initial}
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <h4 className="text-xs font-bold text-gray-900">{r.name}</h4>
                          <CheckCircle2 className="w-3 h-3 text-blue-500 fill-blue-500 text-white" />
                        </div>
                        <span className="text-[10px] text-gray-400">{r.date}</span>
                      </div>
                    </div>
                    {/* Google G icon */}
                    <span className="text-xs font-bold text-blue-500 border border-gray-100 rounded-full w-5 h-5 flex items-center justify-center">
                      G
                    </span>
                  </div>

                  <div className="flex text-amber-400 mb-2">
                    {[...Array(r.rating)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                    "{r.comment}"
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-white border border-gray-300 shadow-md flex items-center justify-center text-gray-700 hover:bg-gray-50 transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

        </div>
      </div>

    </div>
  );
}