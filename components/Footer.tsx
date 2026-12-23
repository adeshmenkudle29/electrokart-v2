import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, Truck, Wallet, PackageCheck, ShieldCheck } from "lucide-react";
import SocialIcons from "@/components/SocialIcons";
import { BUSINESS, ADDRESS_IS_SET, SHIPPING, COPYRIGHT_YEAR } from "@/lib/site";

const COLUMNS = [
  {
    title: "Shop & Services",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "New Arrivals", href: "/new-arrivals" },
      { label: "PCB Manufacturing", href: "/pcb-manufacturing" },
      { label: "3D Printing Service", href: "/3d-printing" },
      { label: "Custom Battery Pack", href: "/custom-battery-pack" },
      { label: "Bulk Enquiry", href: "/bulk-enquiry" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Track Your Order", href: "/track-order" },
      { label: "My Account", href: "/my-account" },
      { label: "Pricing Details", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
      { label: "About Us", href: "/about-us" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Cancellation & Refund Policy", href: "/cancellation-refund-policy" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
    ],
  },
];

const TRUST = [
  { icon: PackageCheck, title: `Dispatch in ${SHIPPING.dispatchHours} hours`, sub: "After order confirmation" },
  { icon: Truck, title: "All India delivery", sub: `Via ${SHIPPING.courier}` },
  { icon: Wallet, title: `Free delivery ₹${SHIPPING.freeAbove}+`, sub: "On standard shipping" },
  { icon: ShieldCheck, title: "Secure payments", sub: "UPI, cards, netbanking" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-gray-300 font-sans mt-12">
      {/* Trust strip */}
      <div className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST.map(({ icon: Icon, title, sub }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-[#ff9955]" />
              </div>
              <div className="leading-tight">
                <p className="text-xs font-black text-white">{title}</p>
                <p className="text-[11px] text-gray-400">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 text-xs">
        {/* Brand + contact */}
        <div className="lg:col-span-2 space-y-4">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-[#24007a] flex items-center justify-center text-[#ff6600] font-black text-lg">
              ⚡
            </div>
            <span className="text-2xl font-black tracking-tight text-[#ff6600]">
              ELECTRO<span className="text-white">KART</span>
            </span>
          </Link>
          <p className="text-gray-400 leading-relaxed max-w-sm">
            Electronic components, drone parts, lithium batteries and EV parts for makers,
            students and industries. Custom PCB manufacturing, 3D printing and battery packs.
          </p>

          <ul className="space-y-2.5 text-gray-300">
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-[#ff9955] mt-0.5 shrink-0" />
              <a href={`tel:+91${BUSINESS.phoneRaw}`} className="hover:text-white">
                {BUSINESS.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-[#ff9955] mt-0.5 shrink-0" />
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-white break-all">
                {BUSINESS.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#ff9955] mt-0.5 shrink-0" />
              <span>{BUSINESS.hours}</span>
            </li>
            {ADDRESS_IS_SET && (
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#ff9955] mt-0.5 shrink-0" />
                <span>{BUSINESS.address}</span>
              </li>
            )}
          </ul>

          <SocialIcons size="w-5 h-5" tone="text-gray-400" />
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-black text-white mb-4">{col.title}</h3>
            <ul className="space-y-2.5 text-gray-400">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#ff9955] transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 px-4 sm:px-8 py-4 text-[11px] text-gray-500">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <p>
            © {COPYRIGHT_YEAR} {BUSINESS.legalName} ({BUSINESS.domain}). All rights
            reserved.
          </p>
          <p>Online payments are processed securely by Razorpay.</p>
        </div>
      </div>
    </footer>
  );
}
