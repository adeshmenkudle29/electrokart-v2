"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Phone, Mail, ChevronUp } from "lucide-react";

export default function Footer() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    alert(`Thank you for subscribing, ${firstName || "Valued Maker"}!`);
    setFirstName("");
    setEmail("");
  };

  return (
    <footer className="w-full bg-white border-t border-gray-200 text-gray-700 font-sans mt-14">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-10">

        {/* Top Section: Brand + Newsletter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-10 border-b border-gray-200">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#1a0059] to-[#24007a] flex items-center justify-center shadow-xs">
              <span className="text-[#ff6600] font-black text-xl">⚡</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-[#ff6600] tracking-tight leading-none">
                ELECTRO<span className="text-[#24007a]">KART</span><span className="text-xs text-[#24007a] font-bold">.IN</span>
              </span>
              <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase mt-1">
                Your Ideas, Our Parts
              </span>
            </div>
          </Link>

          {/* Newsletter Form */}
          <div className="flex flex-col md:flex-row md:items-center gap-4 flex-1 max-w-3xl lg:justify-end">
            <div className="text-left shrink-0">
              <h4 className="text-sm font-bold text-gray-900 leading-tight">
                Subscribe to our Newsletter
              </h4>
              <p className="text-xs text-gray-500 mt-0.5">
                to get promotional offers & discounts
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="flex flex-wrap sm:flex-nowrap items-center gap-2 flex-1 max-w-xl">
              <input
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full sm:w-1/2 border border-gray-300 rounded-md px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-[#ff6600] transition bg-white"
              />
              <input
                type="email"
                required
                placeholder="Email Id"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full sm:w-1/2 border border-gray-300 rounded-md px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-[#ff6600] transition bg-white"
              />
              <button
                type="submit"
                className="w-full sm:w-auto bg-[#24007a] hover:bg-[#1a0059] text-white text-xs font-bold px-5 py-2.5 rounded-md flex items-center justify-center gap-1.5 transition shrink-0"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Subscribe</span>
              </button>
            </form>
          </div>

        </div>

        {/* Middle Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-10 border-b border-gray-200 text-xs">
          
          {/* Column 1: Download App & Contact */}
          <div className="space-y-4">
            <h5 className="text-sm font-bold text-gray-900">Download App</h5>
            <div className="flex flex-col gap-2 max-w-[150px]">
              <a href="#" className="border border-gray-200 rounded-lg p-1.5 hover:shadow-xs transition bg-black flex items-center justify-center">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  className="h-8 object-contain"
                />
              </a>
              <a href="#" className="border border-gray-200 rounded-lg p-1.5 hover:shadow-xs transition bg-black flex items-center justify-center">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="Available on App Store"
                  className="h-8 object-contain"
                />
              </a>
            </div>

            <div className="pt-2 text-[11px] text-gray-500 space-y-1">
              <p className="font-semibold text-gray-700">Got Questions?</p>
              <p>Call us between 9:15 AM to 6:15 PM</p>
              <p>Monday–Saturday</p>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-700 shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-gray-900">1800 266 6123</p>
                <p className="font-bold text-gray-900">020 68197600</p>
              </div>
            </div>
          </div>

          {/* Column 2: Information */}
          <div>
            <h5 className="text-sm font-bold text-gray-900 mb-3.5">Information</h5>
            <ul className="space-y-2.5 text-gray-600">
              <li><Link href="/track" className="hover:text-[#ff6600] transition">Track Your Order</Link></li>
              <li><Link href="/videos" className="hover:text-[#ff6600] transition">Videos</Link></li>
              <li><Link href="/faq" className="hover:text-[#ff6600] transition">FAQ</Link></li>
              <li><Link href="/careers" className="hover:text-[#ff6600] transition">Careers</Link></li>
            </ul>
          </div>

          {/* Column 3: My Account */}
          <div>
            <h5 className="text-sm font-bold text-gray-900 mb-3.5">My Account</h5>
            <ul className="space-y-2.5 text-gray-600">
              <li><Link href="/cart" className="hover:text-[#ff6600] transition">Cart</Link></li>
              <li><Link href="/checkout" className="hover:text-[#ff6600] transition">Checkout</Link></li>
              <li><Link href="/account" className="hover:text-[#ff6600] transition">My Account</Link></li>
              <li><Link href="/payment-options" className="hover:text-[#ff6600] transition">Payment Options</Link></li>
            </ul>
          </div>

          {/* Column 4: Services */}
          <div>
            <h5 className="text-sm font-bold text-gray-900 mb-3.5">Services</h5>
            <ul className="space-y-2.5 text-gray-600">
              <li><Link href="/about" className="hover:text-[#ff6600] transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[#ff6600] transition">Contact Us</Link></li>
              <li><Link href="/b2b" className="hover:text-[#ff6600] transition">ElectroKart B2B</Link></li>
            </ul>
          </div>

          {/* Column 5: Policies */}
          <div>
            <h5 className="text-sm font-bold text-gray-900 mb-3.5">Policies</h5>
            <ul className="space-y-2.5 text-gray-600">
              <li><Link href="/investors" className="hover:text-[#ff6600] transition">Investor Relations</Link></li>
              <li><Link href="/csr" className="hover:text-[#ff6600] transition">Macfos Csr</Link></li>
              <li><Link href="/privacy" className="hover:text-[#ff6600] transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#ff6600] transition">Terms of Service</Link></li>
              <li><Link href="/shipping" className="hover:text-[#ff6600] transition">Shipping & Refund</Link></li>
              <li><Link href="/e-waste" className="hover:text-[#ff6600] transition">E-Waste Collection</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          
          <p className="text-center md:text-left text-[11px]">
            © ElectroKart.in is registered trademark of MACFOS LIMITED – All Rights Reserved
          </p>

          {/* Social Icons */}
          <div className="flex items-center space-x-4 text-gray-600 text-sm">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition font-bold">f</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-black transition font-bold">𝕏</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-blue-700 transition font-bold">in</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-pink-600 transition">📷</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-red-600 transition">▶</a>
          </div>

          {/* Payment Badges & Scroll-to-Top Button */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 opacity-90">
              <span className="px-2 py-0.5 border border-gray-200 rounded font-bold text-[10px] text-blue-900 bg-white">VISA</span>
              <span className="px-2 py-0.5 border border-gray-200 rounded font-bold text-[10px] text-orange-600 bg-white">DISCOVER</span>
              <span className="px-2 py-0.5 border border-gray-200 rounded font-bold text-[10px] text-red-600 bg-white">Mastercard</span>
              <span className="px-2 py-0.5 border border-gray-200 rounded font-bold text-[10px] text-blue-500 bg-white">AMEX</span>
              <span className="px-2 py-0.5 border border-gray-200 rounded font-bold text-[10px] text-green-700 bg-white">JCB</span>
            </div>

            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-8 h-8 rounded-full bg-slate-600 hover:bg-[#ff6600] text-white flex items-center justify-center transition shadow-xs ml-2"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}