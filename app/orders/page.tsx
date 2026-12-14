"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, Search, Lock, User, Package, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface FlipkartOrderItem {
  id: string;
  orderNumber: string;
  name: string;
  variantInfo: string;
  price: number;
  image_url: string;
  status: "On the way" | "Delivered" | "Cancelled" | "Returned";
  statusText: string;
  subText: string;
  year: number;
}

const mockOrders: FlipkartOrderItem[] = [
  {
    id: "ord-1",
    orderNumber: "OD338859459543706100",
    name: "Arduino UNO R3 DIP Microcontroller Board with High Speed USB Cable",
    variantInfo: "Color: Official Blue | Model: ATmega328P DIP",
    price: 480,
    image_url: "https://images.unsplash.com/photo-1608555855762-2b657eb1c348?w=300&auto=format&fit=crop&q=80",
    status: "On the way",
    statusText: "Delivery expected by Oct 24",
    subText: "Your order has been placed and handed to courier.",
    year: 2026,
  },
  {
    id: "ord-2",
    orderNumber: "OD338859459543706200",
    name: "Tower Pro SG90 9g Micro Servo Motor with Horns and Hardware (Pack of 4)",
    variantInfo: "Color: Sky Blue | Rotation: 180 Degree",
    price: 396,
    image_url: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=300&auto=format&fit=crop&q=80",
    status: "On the way",
    statusText: "Delivery expected by Oct 23",
    subText: "Your order has been shipped.",
    year: 2026,
  },
  {
    id: "ord-3",
    orderNumber: "OD338859459543706300",
    name: "HC-SR04 Ultrasonic Distance Sensor Module for Arduino / Robotics",
    variantInfo: "Pack: 2 Units | Operating Voltage: 5V DC",
    price: 170,
    image_url: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=300&auto=format&fit=crop&q=80",
    status: "Delivered",
    statusText: "Delivered on Oct 09",
    subText: "Package was handed directly to resident.",
    year: 2026,
  },
  {
    id: "ord-4",
    orderNumber: "OD338859459543706400",
    name: "ESP32-WROOM-32D Dual-Core Wi-Fi & Bluetooth NodeMCU IoT Board",
    variantInfo: "Antenna: On-board PCB | Pinout: 30-Pin Type-C",
    price: 349,
    image_url: "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=300&auto=format&fit=crop&q=80",
    status: "Cancelled",
    statusText: "Order Cancelled",
    subText: "Your order was cancelled as requested prior to dispatch.",
    year: 2026,
  },
  {
    id: "ord-5",
    orderNumber: "OD338859459543706500",
    name: "Raspberry Pi 5 Single Board Computer - 8GB RAM Quad-Core 2.4GHz",
    variantInfo: "RAM: 8GB LPDDR4X | Edition: UK Genuine",
    price: 8499,
    image_url: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=300&auto=format&fit=crop&q=80",
    status: "Delivered",
    statusText: "Delivered on Sep 28",
    subText: "Your order has been successfully completed.",
    year: 2026,
  },
];

export default function OrdersPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedYears, setSelectedYears] = useState<number[]>([]);

  useEffect(() => {
    try {
      const user = localStorage.getItem("ek_user");
      if (user) {
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
    } catch (_) {}
  }, []);

  const handleStatusToggle = (status: string) => {
    setSelectedStatuses((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
  };

  const handleYearToggle = (year: number) => {
    setSelectedYears((prev) =>
      prev.includes(year) ? prev.filter((y) => y !== year) : [...prev, year]
    );
  };

  const filteredOrders = mockOrders.filter((order) => {
    const matchesSearch =
      order.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      selectedStatuses.length === 0 || selectedStatuses.includes(order.status);

    const matchesYear =
      selectedYears.length === 0 || selectedYears.includes(order.year);

    return matchesSearch && matchesStatus && matchesYear;
  });

  return (
    <main className="min-h-screen bg-[#f1f3f6] flex flex-col justify-between font-sans">
      <Navbar />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-5 flex-1 w-full">
        {/* Breadcrumb Strip */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
          <Link href="/" className="hover:text-[#2874f0]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/account" className="hover:text-[#2874f0]">My Account</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-semibold">My Orders</span>
        </div>

        {!isLoggedIn ? (
          /* Locked / Unauthenticated Blank State */
          <div className="bg-white rounded-lg shadow-xs p-12 max-w-lg mx-auto my-12 text-center border border-gray-100">
            <div className="w-16 h-16 rounded-full bg-blue-50 text-[#2874f0] flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Please Log in to Track Orders</h2>
            <p className="text-xs text-gray-500 mt-2 mb-6 leading-relaxed">
              Sign in with your registered email or mobile number to access your past shipments, active dispatches, and GST invoices.
            </p>
            <Link
              href="/account"
              className="inline-flex items-center justify-center gap-2 bg-[#2874f0] hover:bg-[#1a64db] text-white text-xs font-bold px-8 py-3 rounded-sm transition shadow-xs uppercase tracking-wide"
            >
              <User className="w-4 h-4" />
              <span>Login to ElectroKart</span>
            </Link>
          </div>
        ) : (
          /* Flipkart-Style Order Experience */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            
            {/* Left Filter Sidebar */}
            <div className="lg:col-span-3 bg-white rounded-sm shadow-xs border border-gray-200 divide-y divide-gray-100 text-xs">
              <div className="p-4">
                <h3 className="text-base font-bold text-gray-900">Filters</h3>
              </div>

              {/* Order Status Filters */}
              <div className="p-4 space-y-2.5">
                <span className="font-bold text-gray-800 uppercase text-[11px] tracking-wider block mb-2">
                  Order Status
                </span>
                {["On the way", "Delivered", "Cancelled", "Returned"].map((status) => (
                  <label
                    key={status}
                    className="flex items-center gap-2.5 text-gray-700 hover:text-black cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={selectedStatuses.includes(status)}
                      onChange={() => handleStatusToggle(status)}
                      className="w-4 h-4 accent-[#2874f0] rounded-xs cursor-pointer"
                    />
                    <span>{status}</span>
                  </label>
                ))}
              </div>

              {/* Order Time Filters */}
              <div className="p-4 space-y-2.5">
                <span className="font-bold text-gray-800 uppercase text-[11px] tracking-wider block mb-2">
                  Order Time
                </span>
                {[
                  { label: "Last 30 days", year: 2026 },
                  { label: "2026", year: 2026 },
                  { label: "2025", year: 2025 },
                  { label: "Older", year: 2024 },
                ].map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-center gap-2.5 text-gray-700 hover:text-black cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={selectedYears.includes(item.year)}
                      onChange={() => handleYearToggle(item.year)}
                      className="w-4 h-4 accent-[#2874f0] rounded-xs cursor-pointer"
                    />
                    <span>{item.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Right Main Orders Column */}
            <div className="lg:col-span-9 space-y-3">
              
              {/* Search Bar matching Flipkart */}
              <div className="flex items-stretch bg-white rounded-sm shadow-xs border border-gray-200 overflow-hidden">
                <input
                  type="text"
                  placeholder="Search your orders here"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-2.5 text-xs text-gray-800 outline-none placeholder-gray-400"
                />
                <button
                  type="button"
                  className="bg-[#2874f0] hover:bg-[#1a64db] text-white px-6 py-2.5 text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Search Orders</span>
                </button>
              </div>

              {/* Order Cards matching Flipkart Layout */}
              <div className="space-y-3">
                {filteredOrders.length === 0 ? (
                  <div className="bg-white p-12 text-center rounded-sm border text-xs text-gray-500">
                    No orders match your search and filter criteria.
                  </div>
                ) : (
                  filteredOrders.map((order) => {
                    const isDelivered = order.status === "Delivered";
                    const isCancelled = order.status === "Cancelled";

                    return (
                      <div
                        key={order.id}
                        className="bg-white rounded-sm border border-gray-200 hover:shadow-md transition p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 cursor-pointer"
                      >
                        {/* 1. Thumbnail + Title + Details */}
                        <div className="flex items-start gap-4 flex-1 min-w-0">
                          <div className="w-20 h-20 bg-white border border-gray-100 rounded-sm p-1.5 shrink-0 flex items-center justify-center">
                            <img
                              src={order.image_url}
                              alt={order.name}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>

                          <div className="min-w-0 space-y-1">
                            <h4 className="text-xs sm:text-sm font-semibold text-gray-900 hover:text-[#2874f0] transition line-clamp-2 leading-snug">
                              {order.name}
                            </h4>
                            <p className="text-[11px] text-gray-500">{order.variantInfo}</p>
                            <p className="text-[10px] text-gray-400 font-mono">
                              Order ID: {order.orderNumber}
                            </p>
                          </div>
                        </div>

                        {/* 2. Price in Indian Rupees */}
                        <div className="w-28 text-left md:text-center shrink-0">
                          <span className="text-sm sm:text-base font-bold text-gray-900">
                            ₹{order.price.toLocaleString("en-IN")}
                          </span>
                        </div>

                        {/* 3. Delivery Status Indicator */}
                        <div className="w-64 shrink-0 text-left space-y-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                                isCancelled
                                  ? "bg-red-500"
                                  : isDelivered
                                  ? "bg-green-600"
                                  : "bg-green-500"
                              }`}
                            />
                            <span className="text-xs font-bold text-gray-900">
                              {order.statusText}
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-500 pl-4.5 leading-tight">
                            {order.subText}
                          </p>

                          {/* Quick Invoice Download */}
                          <div className="pl-4.5 pt-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                alert(`Downloading GST Invoice for ${order.orderNumber}...`);
                              }}
                              className="text-[11px] font-semibold text-[#2874f0] hover:underline flex items-center gap-1"
                            >
                              <Download className="w-3 h-3" /> Download Invoice
                            </button>
                          </div>
                        </div>

                      </div>
                    );
                  })
                )}
              </div>

            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}