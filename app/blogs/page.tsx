"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, Calendar, User, Eye, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function BlogsPage() {
  const [filterQuery, setFilterQuery] = useState("");

  const posts = [
    {
      id: 1,
      title: "Simplifly SF10 2.4GHz 10-Channel RC Transmitter & Receiver In-Depth Guide",
      author: "Yash Pawar",
      date: "27 March 2026",
      views: 3477,
      category: "Tutorials",
      img: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=500&auto=format&fit=crop&q=80",
      snippet: "Comprehensive breakdown of binding, range limits, telemetry setup, and channel mixing for custom drones.",
    },
    {
      id: 2,
      title: "Arduino UNO Q Radar Project: Build a Real-Time Ultrasonic Sonar Screen",
      author: "Yash Pawar",
      date: "06 February 2026",
      views: 774,
      category: "Knowledge Base",
      img: "https://images.unsplash.com/photo-1608555855762-2b657eb1c348?w=500&auto=format&fit=crop&q=80",
      snippet: "Combine an HC-SR04 sonar module with an SG90 servo motor and Processing IDE to render military-style sweeps.",
    },
    {
      id: 3,
      title: "Easy Arduino AI/ML Edge Impulse Setup with SmartElex Neural Sensor",
      author: "Yash Pawar",
      date: "23 January 2026",
      views: 681,
      category: "Knowledge Base",
      img: "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=500&auto=format&fit=crop&q=80",
      snippet: "Train voice keyword models and gesture recognition on low-power microcontrollers without cloud connectivity.",
    },
    {
      id: 4,
      title: "How to Select Motor & Gears for High-Torque Combat Robots",
      author: "Nitin Zanwar",
      date: "14 December 2025",
      views: 9719,
      category: "Motors & Actuators",
      img: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=500&auto=format&fit=crop&q=80",
      snippet: "Torque calculation equations, planetary gearbox ratios, and current spike precautions for battlebots.",
    },
  ];

  const categories = [
    { name: "Knowledge Base - Sensor", count: 6 },
    { name: "Blogs", count: 162 },
    { name: "Knowledge Base - Drone", count: 18 },
    { name: "Knowledge Base - Motors", count: 9 },
    { name: "Tutorials", count: 61 },
    { name: "Development Boards", count: 8 },
  ];

  const filteredPosts = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#f8f9fa] flex flex-col justify-between font-sans">
      <Navbar />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-8 flex-1 w-full">
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-6">
          <Link href="/" className="hover:text-[#ff6600]">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-bold">Tutorials & Blogs</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Articles */}
          <div className="lg:col-span-8">
            <h1 className="text-2xl font-black text-gray-900 mb-6">Recent Blog Posts & Engineering Guides</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {filteredPosts.map((p) => (
                <article key={p.id} className="bg-white border rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition group flex flex-col justify-between">
                  <div>
                    <div className="w-full h-44 overflow-hidden relative">
                      <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                      <span className="absolute bottom-2 left-2 bg-black/70 text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                        <Eye className="w-3 h-3" /> {p.views} Views
                      </span>
                    </div>

                    <div className="p-4">
                      <div className="flex items-center gap-3 text-[11px] text-gray-400 mb-2">
                        <span className="flex items-center gap-1 text-[#ff6600] font-semibold"><User className="w-3 h-3" /> {p.author}</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {p.date}</span>
                      </div>
                      <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#ff6600] line-clamp-2 leading-snug">
                        {p.title}
                      </h3>
                      <p className="text-xs text-gray-600 line-clamp-2 mt-2 leading-relaxed">
                        {p.snippet}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 pt-0">
                    <span className="text-xs font-bold text-[#ff6600] hover:underline cursor-pointer">
                      Read More →
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Search */}
            <div className="bg-white border rounded-xl p-4 shadow-2xs">
              <h4 className="text-xs font-bold uppercase text-gray-700 tracking-wider mb-2">Search Guides</h4>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                  className="w-full border rounded-lg pl-3 pr-8 py-2 text-xs outline-none focus:border-[#ff6600]"
                />
                <Search className="w-4 h-4 text-gray-400 absolute right-2.5 top-2.5" />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white border rounded-xl p-4 shadow-2xs">
              <h4 className="text-xs font-bold uppercase text-gray-700 tracking-wider mb-3">Categories</h4>
              <ul className="space-y-2 text-xs">
                {categories.map((c, i) => (
                  <li key={i} className="flex items-center justify-between text-gray-700 hover:text-[#ff6600] cursor-pointer py-1 border-b border-gray-100 last:border-0">
                    <span>{c.name}</span>
                    <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded-full text-gray-500 font-mono">{c.count}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}