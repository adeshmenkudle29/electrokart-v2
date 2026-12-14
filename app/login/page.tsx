"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier || !password) return;
    localStorage.setItem("ek_user", JSON.stringify({ identifier, loggedInAt: new Date().toISOString() }));
    setIsLoggedIn(true);
  };

  return (
    <main className="min-h-screen bg-[#f8f9fa] flex flex-col justify-between font-sans">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-[480px] bg-white border border-gray-100 rounded-2xl shadow-sm p-8 sm:p-10">
          <h1 className="text-xl font-bold text-gray-900 mb-6">Login</h1>

          {isLoggedIn ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto text-xl">
                ✓
              </div>
              <h2 className="text-base font-bold text-gray-900">Welcome Back!</h2>
              <p className="text-xs text-gray-500">Logged in as <strong className="text-gray-800">{identifier}</strong></p>
              <div className="pt-2 flex justify-center gap-3">
                <Link
                  href="/orders"
                  className="bg-[#24007a] hover:bg-[#1a0059] text-white text-xs font-bold px-4 py-2 rounded-lg transition"
                >
                  View My Orders
                </Link>
                <Link
                  href="/shop"
                  className="border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-bold px-4 py-2 rounded-lg transition"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Email or Mobile */}
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="Email or Mobile No"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-3 border border-gray-200 rounded-lg outline-none focus:border-[#ff6600] text-gray-800 transition"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg outline-none focus:border-[#ff6600] text-gray-800 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Forgot Password */}
              <div className="flex justify-end">
                <a href="#" className="text-[11px] text-[#24007a] hover:underline font-medium">
                  Forgot Password?
                </a>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-28 bg-[#24007a] hover:bg-[#1a0059] text-white text-xs font-bold py-2.5 rounded transition shadow-xs"
              >
                Login
              </button>

              {/* Register Callout */}
              <p className="text-[11px] text-gray-600 pt-2">
                Don't have an account?{" "}
                <Link href="/login" className="text-[#24007a] hover:underline font-bold">
                  Register
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}