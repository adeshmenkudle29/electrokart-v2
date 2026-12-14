"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { 
  Menu, Search, Shuffle, Package, MapPin, 
  User, Heart, ShoppingBag, ChevronDown, ChevronRight, Phone, X, ShoppingCart 
} from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { INITIAL_PRODUCTS, ProductItem } from "@/lib/catalogData";

interface SubChild {
  name: string;
  href: string;
}

interface SubCategory {
  name: string;
  href: string;
  children?: SubChild[];
}

interface MainCategory {
  id: string;
  name: string;
  slug: string;
  subcategories: SubCategory[];
}

const megaMenuCatalog: MainCategory[] = [
  {
    id: "smartelex",
    name: "SmartElex",
    slug: "smartelex",
    subcategories: [
      {
        name: "SmartElex Sensor Modules",
        href: "/shop?cat=sensors",
        children: [
          { name: "PIR Motion Sensor Module", href: "/shop?cat=sensors" },
          { name: "SmartElex Environmental Sensors", href: "/shop?cat=sensors" },
          { name: "SmartElex Capacitive Sensors", href: "/shop?cat=sensors" },
          { name: "SmartElex Current Sensors", href: "/shop?cat=sensors" },
          { name: "SmartElex Distance Sensors", href: "/shop?cat=sensors" },
          { name: "SmartElex FlexForce Sensors", href: "/shop?cat=sensors" },
          { name: "SmartElex Imaging Sensors", href: "/shop?cat=sensors" },
          { name: "SmartElex IR Sensors", href: "/shop?cat=sensors" },
          { name: "SmartElex Movement Sensors", href: "/shop?cat=sensors" },
          { name: "SmartElex RFID Sensors", href: "/shop?cat=sensors" },
          { name: "SmartElex Line Tracking Sensors", href: "/shop?cat=sensors" },
          { name: "SmartElex Air Quality Sensors", href: "/shop?cat=sensors" },
          { name: "SmartElex IMU Sensors", href: "/shop?cat=sensors" },
        ]
      },
      { name: "SmartElex Development Board", href: "/shop?cat=development-boards" },
      { name: "SmartElex Programmer Modules", href: "/shop?cat=development-boards" },
      { 
        name: "SmartElex Motor Drivers", 
        href: "/shop?cat=motors-drivers",
        children: [
          { name: "SmartElex Dual DC Motor Driver", href: "/shop?cat=motors-drivers" },
          { name: "SmartElex Stepper Motor Driver", href: "/shop?cat=motors-drivers" },
          { name: "SmartElex 15D High Current Driver", href: "/shop?cat=motors-drivers" },
        ]
      },
      { name: "SmartElex Arduino Compatible Kits", href: "/shop?cat=diy-maker-kits" },
      { name: "SmartElex Audio Modules", href: "/shop?cat=electronic-modules-displays" },
      { 
        name: "SmartElex Display Modules", 
        href: "/shop?cat=electronic-modules-displays",
        children: [
          { name: "SmartElex OLED 0.96 Display", href: "/shop?cat=electronic-modules-displays" },
          { name: "SmartElex 16x2 LCD I2C", href: "/shop?cat=electronic-modules-displays" },
          { name: "SmartElex TFT Touchscreen", href: "/shop?cat=electronic-modules-displays" },
        ]
      },
      { name: "SmartElex Power Modules", href: "/shop?cat=batteries-power" },
      { name: "SmartElex RTC (Real time Clock) Module", href: "/shop?cat=sensors" },
      { name: "SmartElex Sensor Kits", href: "/shop?cat=diy-maker-kits" },
      { name: "SmartElex Signal Generator Modules", href: "/shop?cat=electronic-components" },
      { name: "SmartElex Logic Level Converter Modules", href: "/shop?cat=electronic-components" },
      { name: "SmartElex Connector Modules", href: "/shop?cat=electronic-components" },
      { name: "SmartElex IOT and Wireless", href: "/shop?cat=iot-wireless" },
    ]
  },
  {
    id: "simplifly",
    name: "SimpliFly",
    slug: "simplifly",
    subcategories: [
      { name: "SimpliFly Drone Frames", href: "/shop?cat=drone-parts" },
      { name: "SimpliFly Flight Controllers", href: "/shop?cat=drone-parts" },
      { name: "SimpliFly FPV Cameras", href: "/shop?cat=drone-parts" },
      { name: "SimpliFly RC Transmitters", href: "/shop?cat=drone-parts" },
      { name: "SimpliFly ESC Speed Controllers", href: "/shop?cat=drone-parts" },
    ]
  },
  {
    id: "electronic-components",
    name: "Electronic Components",
    slug: "electronic-components",
    subcategories: [
      { name: "Integrated Circuits (IC)", href: "/shop?cat=electronic-components" },
      { name: "Resistors & Potentiometers", href: "/shop?cat=electronic-components" },
      { name: "Capacitors (Electrolytic & Ceramic)", href: "/shop?cat=electronic-components" },
      { name: "Diodes & Zener Diodes", href: "/shop?cat=electronic-components" },
      { name: "Transistors & MOSFETs", href: "/shop?cat=electronic-components" },
      { name: "Relays & Optocouplers", href: "/shop?cat=electronic-components" },
      { name: "Switches & Pushbuttons", href: "/shop?cat=electronic-components" },
    ]
  },
  {
    id: "3d-printers",
    name: "3D Printers and Parts",
    slug: "3d-printers-parts",
    subcategories: [
      { name: "3D Printer Filaments (PLA / ABS / PETG)", href: "/shop?cat=3d-printers-parts" },
      { name: "Extruder Nozzles & Hotends", href: "/shop?cat=3d-printers-parts" },
      { name: "PEI Magnetic Heated Beds", href: "/shop?cat=3d-printers-parts" },
      { name: "Stepper Motors for 3D Printers", href: "/shop?cat=motors-drivers" },
      { name: "Resin 3D Printers & Wash Stations", href: "/shop?cat=3d-printers-parts" },
    ]
  },
  {
    id: "drone-parts",
    name: "Drone Parts",
    slug: "drone-parts",
    subcategories: [
      { name: "Brushless BLDC Motors (1000KV - 2400KV)", href: "/shop?cat=drone-parts" },
      { name: "Electronic Speed Controllers (ESC)", href: "/shop?cat=drone-parts" },
      { name: "Propellers (1045, 5045, Carbon Fiber)", href: "/shop?cat=drone-parts" },
      { name: "Quadcopter Frames (F450, QAV250)", href: "/shop?cat=drone-parts" },
      { name: "Telemetry & Radio Systems", href: "/shop?cat=drone-parts" },
    ]
  },
  {
    id: "dev-boards",
    name: "Development Boards",
    slug: "development-boards",
    subcategories: [
      { 
        name: "Arduino Boards & Shields", 
        href: "/shop?cat=development-boards",
        children: [
          { name: "Arduino UNO R3 / R4", href: "/shop?cat=development-boards" },
          { name: "Arduino Mega 2560", href: "/shop?cat=development-boards" },
          { name: "Arduino Nano V3 CH340", href: "/shop?cat=development-boards" },
          { name: "Arduino Pro Mini", href: "/shop?cat=development-boards" },
        ]
      },
      { name: "Raspberry Pi & Pi Pico", href: "/shop?cat=development-boards" },
      { name: "ESP32 & NodeMCU IoT Boards", href: "/shop?cat=development-boards" },
      { name: "STM32 ARM Cortex Boards", href: "/shop?cat=development-boards" },
    ]
  },
  {
    id: "batteries",
    name: "Batteries, Power Supply and Accessories",
    slug: "batteries-power",
    subcategories: [
      { name: "18650 Li-ion Cells", href: "/shop?cat=batteries-power" },
      { name: "LiPo Battery Packs (2S, 3S, 4S)", href: "/shop?cat=batteries-power" },
      { name: "Battery Management System (BMS)", href: "/shop?cat=batteries-power" },
      { name: "Variable DC Bench Power Supply", href: "/shop?cat=batteries-power" },
      { name: "Li-ion Smart Chargers & Balancers", href: "/shop?cat=batteries-power" },
    ]
  },
  {
    id: "sensors",
    name: "Sensors",
    slug: "sensors",
    subcategories: [
      { name: "Ultrasonic Distance Sensors (HC-SR04)", href: "/shop?cat=sensors" },
      { name: "Temperature & Humidity Sensors (DHT11/22)", href: "/shop?cat=sensors" },
      { name: "PIR & Infrared Obstacle Sensors", href: "/shop?cat=sensors" },
      { name: "Gas, Smoke & Air Quality Sensors (MQ Series)", href: "/shop?cat=sensors" },
      { name: "Gyroscope & Accelerometers (MPU6050)", href: "/shop?cat=sensors" },
    ]
  },
  {
    id: "motors",
    name: "Motors | Drivers | Pumps | Actuators",
    slug: "motors-drivers",
    subcategories: [
      { name: "Micro Servo Motors (SG90 / MG995)", href: "/shop?cat=motors-drivers" },
      { name: "NEMA 17 & 23 Stepper Motors", href: "/shop?cat=motors-drivers" },
      { name: "L298N & Motor Driver Shields", href: "/shop?cat=motors-drivers" },
      { name: "DC Geared Motors (100 RPM - 1000 RPM)", href: "/shop?cat=motors-drivers" },
      { name: "Mini Submersible 5V Water Pumps", href: "/shop?cat=motors-drivers" },
    ]
  },
  {
    id: "iot",
    name: "IoT and Wireless Modules",
    slug: "iot-wireless",
    subcategories: [
      { name: "ESP32 Wi-Fi + BLE Modules", href: "/shop?cat=iot-wireless" },
      { name: "NRF24L01 2.4GHz RF Modules", href: "/shop?cat=iot-wireless" },
      { name: "HC-05 & BLE Bluetooth Modules", href: "/shop?cat=iot-wireless" },
      { name: "LoRa 433MHz / 868MHz Modules", href: "/shop?cat=iot-wireless" },
      { name: "GPS & GSM / GPRS Modules", href: "/shop?cat=iot-wireless" },
    ]
  },
  {
    id: "displays",
    name: "Electronic Modules and Displays",
    slug: "electronic-modules-displays",
    subcategories: [
      { name: "0.96 inch I2C OLED Displays", href: "/shop?cat=electronic-modules-displays" },
      { name: "16x2 / 20x4 LCD with I2C Backpack", href: "/shop?cat=electronic-modules-displays" },
      { name: "Nextion HMI Touchscreen Displays", href: "/shop?cat=electronic-modules-displays" },
      { name: "7-Segment & Matrix LED Displays", href: "/shop?cat=electronic-modules-displays" },
    ]
  },
  {
    id: "mechanical",
    name: "Mechanical Parts, Measurement & Workbench Tools",
    slug: "mechanical-parts",
    subcategories: [
      { name: "T8 Lead Screws & Linear Rods", href: "/shop?cat=mechanical-parts" },
      { name: "Digital Multimeters & Clamp Meters", href: "/shop?cat=mechanical-parts" },
      { name: "Soldering Irons & Workstations", href: "/shop?cat=mechanical-parts" },
      { name: "Timing Belts & GT2 Pulleys", href: "/shop?cat=mechanical-parts" },
    ]
  },
  {
    id: "diy-kits",
    name: "DIY and Maker Kits",
    slug: "diy-maker-kits",
    subcategories: [
      { name: "Complete Arduino Beginner Kits", href: "/shop?cat=diy-maker-kits" },
      { name: "4-DOF Robotic Arm Kits", href: "/shop?cat=diy-maker-kits" },
      { name: "Smart Weather Station Kits", href: "/shop?cat=diy-maker-kits" },
      { name: "Obstacle Avoiding Robot Car Kits", href: "/shop?cat=diy-maker-kits" },
    ]
  },
  {
    id: "ev-parts",
    name: "Electric Vehicle Parts",
    slug: "ev-parts",
    subcategories: [
      { name: "BLDC Hub Motors for E-Bikes", href: "/shop?cat=ev-parts" },
      { name: "E-Bike Twist Throttles & Key Switches", href: "/shop?cat=ev-parts" },
      { name: "High-Power EV Motor Controllers", href: "/shop?cat=ev-parts" },
    ]
  },
  {
    id: "prototyping",
    name: "Prototyping Services",
    slug: "prototyping-services",
    subcategories: [
      { name: "Online PCB Fabrication Quote", href: "/shop?cat=pcb-service" },
      { name: "Online 3D Printing Service", href: "/shop?cat=3d-printing" },
      { name: "Laser Cutting Service", href: "/shop?cat=laser-cutting" },
    ]
  },
  {
    id: "refurbished",
    name: "Refurbished and Partial Working",
    slug: "refurbished",
    subcategories: [
      { name: "Refurbished 3D Printers", href: "/shop?cat=3d-printers-parts" },
      { name: "Discounted Tested Dev Boards", href: "/shop?cat=development-boards" },
    ]
  }
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { wishlistCount, cartCount, cartSubtotal, setIsCartOpen, addToCart } = useShop();

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MainCategory>(megaMenuCatalog[0]);
  const [activeSubcategory, setActiveSubcategory] = useState<SubCategory | null>(
    megaMenuCatalog[0].subcategories[0]
  );

  // Search & Live Autocomplete State
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [catalog, setCatalog] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Sync any custom admin-added products from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("electrokart_catalog_v2");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > INITIAL_PRODUCTS.length) {
          setCatalog(parsed);
        }
      }
    } catch (_) {}
  }, []);

  // Close suggestions dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter live suggestions based on user query
  const trimmedQuery = query.trim().toLowerCase();
  const matchingProducts = trimmedQuery
    ? catalog.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.sku.toLowerCase().includes(trimmedQuery) ||
          p.categoryName.toLowerCase().includes(trimmedQuery) ||
          p.description.toLowerCase().includes(trimmedQuery)
      )
    : [];

  const suggestedProducts = matchingProducts.slice(0, 6);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    if (query.trim()) {
      router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push("/shop");
    }
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Forum", href: "/forum" },
    { label: "Bulk Enquiry", href: "/bulk-enquiry" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Blogs", href: "/blogs" },
  ];

  return (
    <header className="w-full bg-white font-sans shadow-xs relative z-50">
      {/* 1. Top Utility Strip */}
      <div className="border-b border-gray-100 text-[11px] text-gray-600 py-1.5 px-6 sm:px-10">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-gray-700" />
            <span className="font-bold text-gray-900">1800 266 6123</span>
            <span className="text-gray-400">Customer Support</span>
          </div>
          <div className="hidden md:flex items-center space-x-3 text-gray-500 text-[11px]">
            <span>Facebook</span>•<span>X</span>•<span>LinkedIn</span>•<span>Instagram</span>•<span>YouTube</span>
          </div>
        </div>
      </div>

      {/* 2. Main Search & Brand Bar */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-3 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-[#24007a] flex items-center justify-center text-[#ff6600] font-black text-lg">
            ⚡
          </div>
          <span className="text-2xl font-black text-[#ff6600]">
            ELECTRO<span className="text-[#24007a]">KART</span><span className="text-xs text-[#24007a]">.IN</span>
          </span>
        </Link>

        {/* Search Input + Live Autocomplete Dropdown */}
        <div ref={searchContainerRef} className="flex-1 max-w-xl relative">
          <form
            onSubmit={handleSearch}
            className="flex items-center border border-gray-300 rounded-full pl-4 pr-1 py-1 bg-white focus-within:border-[#ff6600] transition"
          >
            <Search className="w-4 h-4 text-gray-400 mr-2 shrink-0" />
            <input
              type="text"
              value={query}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="Search servo motor 9g, ESP32, Arduino UNO, Drone parts..."
              className="w-full text-xs text-gray-700 outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setShowSuggestions(false);
                }}
                aria-label="Clear search"
                className="text-gray-400 hover:text-gray-600 mr-2"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="submit"
              className="bg-[#24007a] text-white text-xs font-bold px-5 py-2 rounded-full hover:bg-[#ff6600] transition shrink-0"
            >
              Search
            </button>
          </form>

          {/* Instant Search Suggestions Panel */}
          {showSuggestions && trimmedQuery.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-200 rounded-2xl shadow-2xl z-50 overflow-hidden">
              {suggestedProducts.length === 0 ? (
                <div className="p-5 text-center space-y-1.5">
                  <p className="text-xs font-bold text-gray-800">
                    No matching components found for "{query}"
                  </p>
                  <p className="text-[11px] text-gray-500">
                    Try searching for ESP32, Arduino, Ultrasonic, Servo, Relay, or Breadboard.
                  </p>
                </div>
              ) : (
                <>
                  <div className="px-4 py-2.5 bg-gray-50 border-b border-gray-100 flex items-center justify-between text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                    <span>
                      Suggested Products ({matchingProducts.length} match{matchingProducts.length === 1 ? "" : "es"})
                    </span>
                    <Link
                      href={`/shop?q=${encodeURIComponent(query.trim())}`}
                      onClick={() => setShowSuggestions(false)}
                      className="text-[#ff6600] hover:underline"
                    >
                      View All Results &gt;
                    </Link>
                  </div>

                  <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
                    {suggestedProducts.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 hover:bg-orange-50/50 flex items-center justify-between gap-3 transition"
                      >
                        <Link
                          href={`/shop?q=${encodeURIComponent(item.sku)}`}
                          onClick={() => {
                            setQuery(item.name);
                            setShowSuggestions(false);
                          }}
                          className="flex items-center gap-3 min-w-0 flex-1 group"
                        >
                          <img
                            src={item.image_url}
                            alt={item.name}
                            className="w-11 h-11 object-contain border border-gray-200 rounded-lg bg-white p-1 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-gray-900 truncate group-hover:text-[#ff6600] transition">
                              {item.name}
                            </p>
                            <div className="flex items-center gap-2 text-[10px] text-gray-500 mt-0.5">
                              <span className="font-mono text-gray-400">{item.sku}</span>
                              <span>•</span>
                              <span className="text-[#24007a] font-semibold truncate">
                                {item.categoryName}
                              </span>
                            </div>
                          </div>
                        </Link>

                        <div className="flex items-center gap-2.5 shrink-0">
                          <div className="text-right">
                            <span className="block text-xs font-black text-gray-900">
                              ₹{item.price.toLocaleString("en-IN")}
                            </span>
                            {item.original_price > item.price && (
                              <span className="block text-[10px] text-gray-400 line-through">
                                ₹{item.original_price.toLocaleString("en-IN")}
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              addToCart({
                                id: item.id,
                                sku: item.sku,
                                name: item.name,
                                price: item.price,
                                image_url: item.image_url,
                              })
                            }
                            className="bg-[#ff6600] hover:bg-[#e65c00] text-white text-[10px] font-bold px-2.5 py-1.5 rounded-lg flex items-center gap-1 transition shadow-2xs"
                          >
                            <ShoppingCart className="w-3 h-3" />
                            <span>Add</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Utility Badges */}
        <div className="flex items-center space-x-5 text-gray-700 text-xs font-medium">
          <Link href="/compare" className="hidden lg:flex items-center gap-1 cursor-pointer hover:text-[#ff6600]"><Shuffle className="w-4 h-4" /> Compare</Link>
          <Link href="/orders" className="hidden lg:flex items-center gap-1 cursor-pointer hover:text-[#ff6600]"><Package className="w-4 h-4" /> Orders</Link>
          <Link href="/track" aria-label="Tracking"><MapPin className="w-4 h-4 cursor-pointer hover:text-[#ff6600]" /></Link>
          <Link href="/account" aria-label="Account"><User className="w-4 h-4 cursor-pointer hover:text-[#ff6600]" /></Link>

          {/* Wishlist Link & Counter */}
          <Link href="/wishlist" className="relative cursor-pointer hover:text-[#ff6600]" title="Wishlist">
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart Trigger Drawer & Subtotal */}
          <div
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-1.5 cursor-pointer group"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5 text-[#ff6600]" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#24007a] text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <div className="hidden sm:flex flex-col text-[10px] leading-tight">
              <span className="text-gray-400 font-normal">Subtotal:</span>
              <span className="font-bold text-gray-900 group-hover:text-[#ff6600]">
                ₹{cartSubtotal.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Navigation Bar & Multi-Level Mega Menu */}
      <div className="border-t border-b border-gray-200 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 flex items-center justify-between text-xs font-semibold">
          
          <div className="flex items-center">
            {/* All Categories Trigger */}
            <div 
              className="relative"
              onMouseEnter={() => setMenuOpen(true)}
            >
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 py-3 pr-6 text-gray-900 hover:text-[#ff6600] transition font-bold"
              >
                <Menu className="w-4 h-4" />
                <span>All Categories</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${menuOpen ? "rotate-180" : ""}`} />
              </button>

              {/* 3-Column Mega Menu Dropdown */}
              {menuOpen && (
                <div 
                  className="absolute top-full left-0 bg-white shadow-2xl border border-gray-200 z-50 flex rounded-b-lg overflow-hidden animate-in fade-in duration-100"
                  onMouseLeave={() => setMenuOpen(false)}
                >
                  {/* Column 1: Main Category List */}
                  <div className="w-64 bg-white border-r border-gray-100 py-2 max-h-[500px] overflow-y-auto">
                    {megaMenuCatalog.map((cat) => {
                      const isCatActive = activeCategory.id === cat.id;
                      return (
                        <div
                          key={cat.id}
                          onMouseEnter={() => {
                            setActiveCategory(cat);
                            setActiveSubcategory(cat.subcategories[0] || null);
                          }}
                          className={`flex items-center justify-between px-4 py-2 cursor-pointer text-xs transition ${
                            isCatActive
                              ? "bg-orange-50 font-bold text-[#ff6600]"
                              : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                          }`}
                        >
                          <span className="truncate">{cat.name}</span>
                          <ChevronRight className={`w-3.5 h-3.5 ${isCatActive ? "text-[#ff6600]" : "text-gray-300"}`} />
                        </div>
                      );
                    })}
                  </div>

                  {/* Column 2: Subcategories (Level 2) */}
                  <div className="w-64 bg-[#fafafa] border-r border-gray-100 py-2 max-h-[500px] overflow-y-auto">
                    {activeCategory.subcategories.map((sub, idx) => {
                      const hasKids = sub.children && sub.children.length > 0;
                      const isSubActive = activeSubcategory?.name === sub.name;
                      return (
                        <div
                          key={idx}
                          onMouseEnter={() => setActiveSubcategory(sub)}
                          className={`flex items-center justify-between px-4 py-2 text-xs transition cursor-pointer ${
                            isSubActive
                              ? "bg-white font-bold text-[#ff6600]"
                              : "text-gray-700 hover:bg-white hover:text-gray-900"
                          }`}
                        >
                          <Link 
                            href={sub.href} 
                            onClick={() => setMenuOpen(false)} 
                            className="truncate flex-1 hover:text-[#ff6600]"
                          >
                            {sub.name}
                          </Link>
                          {hasKids && (
                            <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isSubActive ? "text-[#ff6600]" : "text-gray-400"}`} />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Column 3: Deep Sub-Items (Level 3) */}
                  {activeSubcategory && activeSubcategory.children && (
                    <div className="w-72 bg-white py-2 max-h-[500px] overflow-y-auto border-t-2 border-[#24007a]">
                      <div className="px-4 py-2 text-[11px] font-bold text-[#24007a] uppercase tracking-wider border-b border-gray-100 mb-1">
                        {activeSubcategory.name}
                      </div>
                      {activeSubcategory.children.map((child, cIdx) => (
                        <Link
                          key={cIdx}
                          href={child.href}
                          onClick={() => setMenuOpen(false)}
                          className="block px-4 py-2 text-xs text-gray-700 hover:bg-orange-50 hover:text-[#ff6600] transition"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  )}

                </div>
              )}
            </div>

            {/* Dynamic Active Nav Links */}
            <nav className="hidden md:flex items-center space-x-6 text-gray-700 font-medium">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`py-3 transition duration-150 ${
                      isActive
                        ? "text-[#ff6600] font-bold border-b-2 border-[#ff6600]"
                        : "hover:text-[#ff6600]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <Link
            href="/bulk-enquiry"
            className="hidden lg:flex items-center gap-1.5 font-bold text-gray-700 hover:text-[#ff6600] transition text-xs"
          >
            <Package className="w-3.5 h-3.5" />
            <span>Sell on ElectroKart</span>
          </Link>

        </div>
      </div>
    </header>
  );
}