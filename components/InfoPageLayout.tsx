import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  Phone,
  Clock,
  ShieldCheck,
  MessageCircle,
  Info,
} from "lucide-react";
import { BUSINESS, POLICY_UPDATED } from "@/lib/site";

interface Section {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
  note?: string;
}

interface Highlight {
  label: string;
  value: string;
}

interface InfoPageLayoutProps {
  title: string;
  subtitle: string;
  category: "Information" | "My Account" | "Services" | "Policies" | "Help";
  updatedAt?: string;
  highlights?: Highlight[];
  sections: Section[];
}

const DIRECTORY = [
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Pricing Details", href: "/pricing" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Cancellation & Refund Policy", href: "/cancellation-refund-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Track Your Order", href: "/track-order" },
];

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export default function InfoPageLayout({
  title,
  subtitle,
  category,
  updatedAt = POLICY_UPDATED,
  highlights,
  sections,
}: InfoPageLayoutProps) {
  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans pb-16">
      {/* Header Banner */}
      <div
        className={`bg-gradient-to-r from-[#24007a] via-[#1b005c] to-[#0f172a] text-white pt-10 px-4 sm:px-8 ${
          highlights && highlights.length > 0 ? "pb-16" : "pb-10"
        }`}
      >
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
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">{title}</h1>
          <p className="text-xs sm:text-sm text-purple-100 mt-2 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-[11px] bg-white/10 border border-white/15 rounded-full px-3 py-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#ff9955]" />
            <span>
              Last updated: {updatedAt} • {BUSINESS.domain}
            </span>
          </div>
        </div>
      </div>

      {/* Key facts */}
      {highlights && highlights.length > 0 && (
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 -mt-8">
          <div
            className={`grid grid-cols-2 gap-3 ${
              highlights.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
            }`}
          >
            {highlights.map((h) => (
              <div
                key={h.label}
                className="bg-white border border-gray-200 rounded-2xl p-4 shadow-md"
              >
                <p className="text-[10px] font-black uppercase tracking-wider text-gray-400">
                  {h.label}
                </p>
                <p className="text-sm sm:text-base font-black text-[#24007a] mt-1 leading-snug">
                  {h.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Content + Sidebar */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <article className="lg:col-span-8 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-8 shadow-2xs">
          {sections.map((sec) => (
            <section
              key={sec.heading}
              id={slugify(sec.heading)}
              className="space-y-3 scroll-mt-24"
            >
              <h2 className="text-base sm:text-lg font-black text-gray-900 border-b border-gray-100 pb-2">
                {sec.heading}
              </h2>

              {(sec.paragraphs || []).map((p, i) => (
                <p key={i} className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {p}
                </p>
              ))}

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {sec.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div className="overflow-x-auto border border-gray-200 rounded-xl">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] tracking-wide">
                      <tr>
                        {sec.table.head.map((h) => (
                          <th key={h} className="py-2.5 px-4 font-black">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {sec.table.rows.map((row, ri) => (
                        <tr key={ri} className="align-top">
                          {row.map((cell, ci) => (
                            <td
                              key={ci}
                              className={`py-2.5 px-4 ${
                                ci === 0 ? "font-bold text-gray-900" : "text-gray-700"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.note && (
                <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-gray-700 leading-relaxed">
                  <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <p>{sec.note}</p>
                </div>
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
          {sections.length > 2 && (
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs">
              <h3 className="text-xs font-black uppercase tracking-wider text-gray-900 mb-3">
                On this page
              </h3>
              <div className="flex flex-col text-xs">
                {sections.map((s) => (
                  <a
                    key={s.heading}
                    href={`#${slugify(s.heading)}`}
                    className="py-1.5 text-gray-600 hover:text-[#ff6600] transition"
                  >
                    {s.heading}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs">
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-900 mb-3">
              Policies &amp; Directory
            </h3>
            <div className="flex flex-col divide-y divide-gray-100 text-xs">
              {DIRECTORY.map((item) => (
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
              <a href={`tel:+91${BUSINESS.phoneRaw}`} className="hover:text-[#ff6600]">
                {BUSINESS.phone}
              </a>
            </p>
            <p className="flex items-center gap-2 text-gray-700">
              <MessageCircle className="w-4 h-4 text-[#24007a]" />
              <a
                href={`https://wa.me/${BUSINESS.phoneIntl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ff6600]"
              >
                Chat on WhatsApp
              </a>
            </p>
            <p className="flex items-center gap-2 text-gray-700">
              <Mail className="w-4 h-4 text-[#24007a]" />
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-[#ff6600] break-all">
                {BUSINESS.email}
              </a>
            </p>
            <p className="flex items-start gap-2 text-gray-700">
              <Clock className="w-4 h-4 text-[#24007a] mt-0.5 shrink-0" />
              <span>{BUSINESS.hours}</span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
