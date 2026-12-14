"use client";

import React from "react";
import Link from "next/link";
import { Cpu, Radio, Cog, Zap, Wifi, Plane, Printer, BatteryCharging, Monitor, Wrench, Package, Car, Layers, Compass } from "lucide-react";

const CATEGORY_CARDS = [
  {
    name: "Development Boards",
    slug: "development-boards",
    img: "https://images.unsplash.com/photo-1608555855762-2b657eb1c348?w=400&auto=format&fit=crop&q=80",
    icon: Cpu,
  },
  {
    name: "Sensors",
    slug: "sensors",
    img: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&auto=format&fit=crop&q=80",
    icon: Radio,
  },
  {
    name: "Motors | Drivers | Pumps | Actuators",
    slug: "motors-drivers",
    img: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=400&auto=format&fit=crop&q=80",
    icon: Cog,
  },
  {
    name: "Electronic Components",
    slug: "electronic-components",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&auto=format&fit=crop&q=80",
    icon: Zap,
  },
  {
    name: "IoT and Wireless Modules",
    slug: "iot-wireless",
    img: "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=400&auto=format&fit=crop&q=80",
    icon: Wifi,
  },
  {
    name: "Drone Parts",
    slug: "drone-parts",
    img: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=400&auto=format&fit=crop&q=80",
    icon: Plane,
  },
  {
    name: "3D Printers and Parts",
    slug: "3d-printers-parts",
    img: "https://images.unsplash.com/photo-1631541909061-71e349d1f203?w=400&auto=format&fit=crop&q=80",
    icon: Printer,
  },
  {
    name: "Batteries, Power Supply and Accessories",
    slug: "batteries-power",
    img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&auto=format&fit=crop&q=80",
    icon: BatteryCharging,
  },
  {
    name: "Electronic Modules and Displays",
    slug: "electronic-modules-displays",
    img: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=400&auto=format&fit=crop&q=80",
    icon: Monitor,
  },
  {
    name: "Mechanical Parts, Measurement & Workbench Tools",
    slug: "mechanical-parts",
    img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&auto=format&fit=crop&q=80",
    icon: Wrench,
  },
  {
    name: "DIY and Maker Kits",
    slug: "diy-maker-kits",
    img: "https://images.unsplash.com/photo-1608555855762-2b657eb1c348?w=400&auto=format&fit=crop&q=80",
    icon: Package,
  },
  {
    name: "Electric Vehicle Parts",
    slug: "ev-parts",
    img: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=400&auto=format&fit=crop&q=80",
    icon: Car,
  },
  {
    name: "SmartElex",
    slug: "smartelex",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&auto=format&fit=crop&q=80",
    icon: Layers,
  },
  {
    name: "SimpliFly",
    slug: "simplifly",
    img: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=400&auto=format&fit=crop&q=80",
    icon: Compass,
  },
];

export default function CategoryGrid() {
  return (
    <section className="max-w-[1440px] mx-auto px-6 sm:px-10 py-6 font-sans">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg sm:text-xl font-black text-gray-900">Categories</h2>
        <Link href="/shop" className="text-xs font-bold text-[#ff6600] hover:underline">
          View All &gt;
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
        {CATEGORY_CARDS.map((cat) => {
          const Icon = cat.icon;
          return (
            <Link
              key={cat.slug}
              href={`/shop?cat=${cat.slug}`}
              className="bg-white border border-gray-200 rounded-xl p-3 flex flex-col items-center text-center hover:border-[#ff6600] hover:shadow-md transition group"
            >
              <div className="w-full h-28 bg-gray-50 rounded-lg overflow-hidden mb-2.5 flex items-center justify-center relative">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <Icon className="w-8 h-8 text-[#24007a] opacity-20 absolute pointer-events-none" />
              </div>
              <span className="text-xs font-bold text-gray-800 group-hover:text-[#ff6600] line-clamp-2 leading-tight">
                {cat.name}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}