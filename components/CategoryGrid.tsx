"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Cpu,
  Radio,
  Cog,
  Zap,
  Wifi,
  Plane,
  Printer,
  BatteryCharging,
  Monitor,
  Wrench,
  Package,
  Car,
  Layers,
  Compass,
} from "lucide-react";

type IconType = React.ComponentType<{ className?: string; strokeWidth?: number }>;

interface Category {
  name: string;
  slug: string;
  icon: IconType;
  img: string; // photo link. Leave "" to show the coloured icon tile instead.
  tile: string; // colours of the icon tile (shown when there is no photo or the photo fails)
}

// Photos are the same ones you had before. If a photo link is empty or stops working, the card
// automatically shows a coloured icon tile instead of a broken picture.
// To change a photo, replace the link in "img". Tile classes are written in full on purpose,
// because Tailwind only creates the styles it can see in the code.
const CATEGORY_CARDS: Category[] = [
  {
    name: "Development Boards",
    slug: "development-boards",
    icon: Cpu,
    img: "https://images.unsplash.com/photo-1608555855762-2b657eb1c348?w=400&auto=format&fit=crop&q=80",
    tile: "from-[#24007a] to-[#6d28d9]",
  },
  {
    name: "Sensors",
    slug: "sensors",
    icon: Radio,
    img: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&auto=format&fit=crop&q=80",
    tile: "from-[#0369a1] to-[#38bdf8]",
  },
  {
    name: "Motors | Drivers | Pumps | Actuators",
    slug: "motors-drivers",
    icon: Cog,
    img: "", // the old photo link for this card was broken
    tile: "from-[#b45309] to-[#f59e0b]",
  },
  {
    name: "Electronic Components",
    slug: "electronic-components",
    icon: Zap,
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&auto=format&fit=crop&q=80",
    tile: "from-[#047857] to-[#34d399]",
  },
  {
    name: "IoT and Wireless Modules",
    slug: "iot-wireless",
    icon: Wifi,
    img: "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=400&auto=format&fit=crop&q=80",
    tile: "from-[#0e7490] to-[#22d3ee]",
  },
  {
    name: "Drone Parts",
    slug: "drone-parts",
    icon: Plane,
    img: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=400&auto=format&fit=crop&q=80",
    tile: "from-[#1e293b] to-[#64748b]",
  },
  {
    name: "3D Printers and Parts",
    slug: "3d-printers-parts",
    icon: Printer,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwVN3bp1If0eHoQQHb-v_Yb26yZMX-xF52bq5Bgxajqsdipc-DijHR7NRq&s=10",
    tile: "from-[#be123c] to-[#fb7185]",
  },
  {
    name: "Batteries, Power Supply and Accessories",
    slug: "batteries-power",
    icon: BatteryCharging,
    img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&auto=format&fit=crop&q=80",
    tile: "from-[#166534] to-[#4ade80]",
  },
  {
    name: "Electronic Modules and Displays",
    slug: "electronic-modules-displays",
    icon: Monitor,
    img: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=400&auto=format&fit=crop&q=80",
    tile: "from-[#7c3aed] to-[#c084fc]",
  },
  {
    name: "Mechanical Parts, Measurement & Workbench Tools",
    slug: "mechanical-parts",
    icon: Wrench,
    img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&auto=format&fit=crop&q=80",
    tile: "from-[#92400e] to-[#d97706]",
  },
  {
    name: "DIY and Maker Kits",
    slug: "diy-maker-kits",
    icon: Package,
    img: "https://images.unsplash.com/photo-1608555855762-2b657eb1c348?w=400&auto=format&fit=crop&q=80",
    tile: "from-[#c2410c] to-[#fb923c]",
  },
  {
    name: "Electric Vehicle Parts",
    slug: "ev-parts",
    icon: Car,
    img: "", // the old photo link for this card was broken
    tile: "from-[#0f766e] to-[#2dd4bf]",
  },
  {
    name: "SmartElex",
    slug: "smartelex",
    icon: Layers,
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&auto=format&fit=crop&q=80",
    tile: "from-[#4338ca] to-[#818cf8]",
  },
  {
    name: "SimpliFly",
    slug: "simplifly",
    icon: Compass,
    img: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=400&auto=format&fit=crop&q=80",
    tile: "from-[#0c4a6e] to-[#0ea5e9]",
  },
];

function CategoryImage({ cat }: { cat: Category }) {
  const Icon = cat.icon;
  const [failed, setFailed] = useState(!cat.img);
  const imgRef = useRef<HTMLImageElement>(null);

  // If the photo already failed before the page finished loading, catch that too
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    return (
      <div
        className={`w-full h-28 rounded-lg overflow-hidden mb-2.5 flex items-center justify-center relative bg-gradient-to-br ${cat.tile}`}
      >
        <span className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10" />
        <span className="absolute -bottom-8 -left-6 w-24 h-24 rounded-full bg-white/10" />
        <Icon
          className="relative w-12 h-12 text-white drop-shadow-sm group-hover:scale-110 transition duration-300"
          strokeWidth={1.6}
        />
      </div>
    );
  }

  return (
    <div className="w-full h-28 bg-gray-50 rounded-lg overflow-hidden mb-2.5 flex items-center justify-center relative">
      <img
        ref={imgRef}
        src={cat.img}
        alt={cat.name}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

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
        {CATEGORY_CARDS.map((cat) => (
          <Link
            key={cat.slug}
            href={`/shop?cat=${cat.slug}`}
            className="bg-white border border-gray-200 rounded-xl p-3 flex flex-col items-center text-center hover:border-[#ff6600] hover:shadow-md transition group"
          >
            <CategoryImage cat={cat} />
            <span className="text-xs font-bold text-gray-800 group-hover:text-[#ff6600] line-clamp-2 leading-tight">
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
