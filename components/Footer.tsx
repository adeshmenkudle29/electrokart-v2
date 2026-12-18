"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, ChevronUp, CheckCircle2 } from "lucide-react";
import { useShop } from "@/context/ShopContext";

export default function Footer() {
  const { setIsCartOpen } = useShop();
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setFirstName("");
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#f4f5f7] border-t border-gray-200 text-gray-700 font-sans mt-12">
      {/* Top Brand + Newsletter Strip */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8 border-b border-gray-200 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-[#24007a] flex items-center justify-center text-[#ff6600] font-black text-lg">
              ⚡
            </div>
            <span className="text-2xl font-black tracking-tight text-[#ff6600]">
              ELECTRO<span className="text-[#24007a]">KART</span>
              <span className="text-xs font-extrabold text-[#24007a]"></span>
            </span>
          </Link>
          <p className="text-[11px] font-bold tracking-wider text-gray-500 uppercase mt-1">
            Your Ideas, Our Parts
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
          <div className="leading-tight">
            <p className="text-sm font-black text-gray-900">
              Subscribe to our Newsletter
            </p>
            <p className="text-xs text-gray-500">
              to get promotional offers &amp; discounts
            </p>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-xs font-bold px-4 py-2.5 rounded-lg">
              <CheckCircle2 className="w-4 h-4" />
              <span>Subscribed to ElectroKart updates!</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-wrap sm:flex-nowrap items-center gap-2"
            >
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First Name"
                className="bg-white border border-gray-300 rounded-lg px-3.5 py-2 text-xs outline-none focus:border-[#24007a] w-full sm:w-40"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Id"
                className="bg-white border border-gray-300 rounded-lg px-3.5 py-2 text-xs outline-none focus:border-[#24007a] w-full sm:w-52"
              />
              <button
                type="submit"
                className="bg-[#24007a] hover:bg-[#1a0059] text-white text-xs font-bold px-5 py-2.5 rounded-lg inline-flex items-center gap-2 transition shrink-0"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Subscribe</span>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* 5-Column Directory */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 text-xs">
        {/* Col 1: Download App + Support */}
        <div className="space-y-4">
          <h3 className="text-sm font-black text-gray-900">Download App</h3>
          <div className="flex flex-col gap-2.5 max-w-[180px]">
            <Link
              href="/download-app"
              className="bg-black text-white rounded-lg px-3.5 py-2 flex items-center gap-2.5 hover:bg-gray-900 transition"
            >
              <span className="text-base">▶</span>
              <div className="leading-tight">
                <span className="block text-[9px] uppercase text-gray-300">
                  Get it on
                </span>
                <span className="block text-xs font-bold">Google Play</span>
              </div>
            </Link>
            <Link
              href="/download-app"
              className="bg-black text-white rounded-lg px-3.5 py-2 flex items-center gap-2.5 hover:bg-gray-900 transition"
            >
              <span className="text-base"></span>
              <div className="leading-tight">
                <span className="block text-[9px] uppercase text-gray-300">
                  Download on the
                </span>
                <span className="block text-xs font-bold">App Store</span>
              </div>
            </Link>
          </div>

          <div className="pt-2 space-y-1 text-[11px] text-gray-600">
            <p className="font-bold text-gray-900">Got Questions?</p>
            <p>Call us between 9:15 AM to 6:15 PM</p>
            <p>Monday-Saturday</p>
            <div className="pt-1.5 flex items-center gap-2 font-black text-gray-900 text-xs">
              <Phone className="w-4 h-4 text-[#24007a]" />
              <div>
                <p>1800 266 6123</p>
                <p>020 68197600</p>
              </div>
            </div>
          </div>
        </div>

        {/* Col 2: Information */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-black text-gray-900 mb-3">Information</h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <Link href="/track-order" className="hover:text-[#ff6600]">
                Track Your Order
              </Link>
            </li>
            <li>
              <Link href="/videos" className="hover:text-[#ff6600]">
                Videos
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-[#ff6600]">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/careers" className="hover:text-[#ff6600]">
                Careers
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: My Account */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-black text-gray-900 mb-3">My Account</h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="hover:text-[#ff6600] text-left"
              >
                Cart
              </button>
            </li>
            <li>
              <Link href="/checkout" className="hover:text-[#ff6600]">
                Checkout
              </Link>
            </li>
            <li>
              <Link href="/my-account" className="hover:text-[#ff6600]">
                My Account
              </Link>
            </li>
            <li>
              <Link href="/payment-options" className="hover:text-[#ff6600]">
                Payment Options
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Services */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-black text-gray-900 mb-3">Services</h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <Link href="/about-us" className="hover:text-[#ff6600]">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact-us" className="hover:text-[#ff6600]">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/b2b" className="hover:text-[#ff6600]">
                ElectroKart B2B
              </Link>
            </li>
            <li>
              <Link href="/pcb-manufacturing" className="hover:text-[#ff6600]">
                PCB Manufacturing
              </Link>
            </li>
            <li>
              <Link href="/3d-printing" className="hover:text-[#ff6600]">
                3D Printing Service
              </Link>
            </li>
            <li>
              <Link href="/custom-battery-pack" className="hover:text-[#ff6600]">
                Custom Battery Pack
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 5: Policies */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-black text-gray-900 mb-3">Policies</h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <Link href="/investor-relations" className="hover:text-[#ff6600]">
                Investor Relations
              </Link>
            </li>
            <li>
              <Link href="/csr" className="hover:text-[#ff6600]">
                CSR Initiative
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-[#ff6600]">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="hover:text-[#ff6600]">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link
                href="/shipping-and-refund"
                className="hover:text-[#ff6600]"
              >
                Shipping &amp; Refund
              </Link>
            </li>
            <li>
              <Link href="/e-waste-collection" className="hover:text-[#ff6600]">
                E-Waste Collection
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 bg-[#f4f5f7] px-4 sm:px-8 py-4 text-[11px] text-gray-600">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>
            ElectroKart is registered trademark of ElectroHub MSME — All
            Rights Reserved
          </p>

          <div className="flex items-center gap-4 text-gray-700 font-bold">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#24007a]"
            >
              f
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#24007a]"
            >
              𝕏
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#24007a]"
            >
              in
            </a>
            <a
              href="https://www.instagram.com/eletro.kart"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E1306C]"
            >
              Instagram
            </a>
            <a
              href="https://www.youtube.com/@electrokart"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF0000]"
            >
              YouTube
            </a>
          </div>

          <div className="flex items-center gap-2">
            {["VISA", "DISCOVER", "Mastercard", "AMEX", "JCB"].map((card) => (
              <span
                key={card}
                className="bg-white border border-gray-200 rounded px-2 py-0.5 text-[10px] font-black text-gray-800"
              >
                {card}
              </span>
            ))}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="ml-1 w-8 h-8 rounded-full bg-[#334155] hover:bg-[#24007a] text-white flex items-center justify-center transition"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
