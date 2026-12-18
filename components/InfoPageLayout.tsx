"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Phone, ShieldCheck } from "lucide-react";

interface Section {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface InfoPageLayoutProps {
  title: string;
  subtitle: string;
  category: "Information" | "My Account" | "Services" | "Policies";
  updatedAt?: string;
  sections: Section[];
}

const RELATED_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Shipping & Refund", href: "/shipping-and-refund" },
  { label: "E-Waste Collection", href: "/e-waste-collection" },
  { label: "Investor Relations", href: "/investor-relations" },
  { label: "CSR Initiative", href: "/csr" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function InfoPageLayout({
  title,
  subtitle,
  category,
  updatedAt = "December 2026",
  sections,
}: InfoPageLayoutProps) {
  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#24007a] via-[#1b005c] to-[#0f172a] text-white py-10 px-4 sm:px-8">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-xs text-purple-200 flex flex-wrap items-center gap-1.5 mb-3">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>›</span>
            <span>{category}</span>
            <span>›</span>
            <span className="text-[#ff9955] font-semibold">{title}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">{title}</h1>
          <p className="text-xs sm:text-sm text-purple-100 mt-2 max-w-2xl">
            {subtitle}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-[11px] bg-white/10 border border-white/15 rounded-full px-3 py-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#ff9955]" />
            <span>Last updated: {updatedAt} • ElectroKart.in</span>
          </div>
        </div>
      </div>

      {/* Main Content + Sidebar */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <article className="lg:col-span-8 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xs">
          {sections.map((sec) => (
            <section key={sec.heading} className="space-y-2.5">
              <h2 className="text-base sm:text-lg font-black text-gray-900 border-b border-gray-100 pb-2">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-xs sm:text-sm text-gray-600 leading-relaxed"
                >
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-gray-700">
                  {sec.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#24007a] hover:text-[#ff6600]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/contact-us"
              className="bg-[#ff6600] hover:bg-[#e65c00] text-white text-xs font-bold px-4 py-2 rounded-lg transition"
            >
              Contact Support
            </Link>
          </div>
        </article>

        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-900 mb-3">
              Policies & Directory
            </h3>
            <div className="flex flex-col divide-y divide-gray-100 text-xs">
              {RELATED_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-2.5 text-gray-700 hover:text-[#ff6600] font-semibold transition"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs space-y-2.5 text-xs">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-900">
              Need Help?
            </h3>
            <p className="flex items-center gap-2 text-gray-700">
              <Phone className="w-4 h-4 text-[#24007a]" />
              <span>1800 266 6123 / 020 68197600</span>
            </p>
            <p className="flex items-center gap-2 text-gray-700">
              <Mail className="w-4 h-4 text-[#24007a]" />
              <span>support@electrokart.in</span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
