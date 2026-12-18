"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Mail,
  Lock,
  Phone,
  User,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { supabase } from "../../lib/supabase";

interface SessionUser {
  id: string;
  email: string;
  password?: string;
  user_metadata?: {
    full_name?: string;
    phone?: string;
  };
}

function readLocalAccount(email: string): SessionUser | null {
  try {
    const stored = localStorage.getItem(`user_${email.trim().toLowerCase()}`);
    if (!stored) return null;
    return JSON.parse(stored) as SessionUser;
  } catch (_) {
    return null;
  }
}

export default function AccountPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [sessionUser, setSessionUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [activeTab, setActiveTab] = useState("Dashboard");

  useEffect(() => {
    // 1. Check local session
    const local = localStorage.getItem("ek_user");
    if (local) {
      try {
        setSessionUser(JSON.parse(local) as SessionUser);
      } catch (_) {}
    }

    // 2. Attempt cloud session
    async function loadUser() {
      const client = supabase;
      if (!client) return;

      try {
        const {
          data: { user },
        } = await client.auth.getUser();
        if (user) {
          const userData: SessionUser = {
            id: user.id,
            email: user.email || "",
            user_metadata: user.user_metadata,
          };
          setSessionUser(userData);
          localStorage.setItem("ek_user", JSON.stringify(userData));
        }
      } catch (_) {}
    }

    void loadUser();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);

    const normalizedEmail = email.trim();
    const client = supabase;

    if (client) {
      try {
        const { data, error } = await client.auth.signInWithPassword({
          email: normalizedEmail,
          password,
        });

        if (!error && data?.user) {
          const userData: SessionUser = {
            id: data.user.id,
            email: data.user.email || normalizedEmail,
            user_metadata: data.user.user_metadata,
          };
          setSessionUser(userData);
          localStorage.setItem("ek_user", JSON.stringify(userData));
          setLoading(false);
          return;
        }
      } catch (_) {
        // Fallback to local account below if Supabase is unreachable
      }
    }

    const parsed = readLocalAccount(normalizedEmail);
    if (parsed && parsed.password === password) {
      setSessionUser(parsed);
      localStorage.setItem("ek_user", JSON.stringify(parsed));
      setLoading(false);
      return;
    }

    setLoading(false);
    setErrorMsg(
      client
        ? "Invalid credentials or server unavailable."
        : "Sign-in service is not configured and no matching local account was found."
    );
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    const normalizedEmail = email.trim();
    const newUserData: SessionUser = {
      id: "usr_" + Date.now(),
      email: normalizedEmail,
      password,
      user_metadata: {
        full_name: fullName.trim(),
        phone: phoneNumber.trim(),
      },
    };

    const client = supabase;
    if (client) {
      try {
        const { data, error } = await client.auth.signUp({
          email: normalizedEmail,
          password,
          options: {
            data: {
              full_name: fullName.trim(),
              phone: phoneNumber.trim(),
            },
          },
        });

        if (!error && data?.user) {
          newUserData.id = data.user.id;
        }
      } catch (_) {
        // Fallback: Continue with local account creation if Supabase service is down
      }
    }

    localStorage.setItem(
      `user_${normalizedEmail.toLowerCase()}`,
      JSON.stringify(newUserData)
    );
    localStorage.setItem("ek_user", JSON.stringify(newUserData));
    setSessionUser(newUserData);

    setLoading(false);
    setSuccessMsg("Account created successfully!");
  };

  const handleLogout = async () => {
    const client = supabase;
    if (client) {
      try {
        await client.auth.signOut();
      } catch (_) {}
    }
    localStorage.removeItem("ek_user");
    setSessionUser(null);
  };

  const menuItems = [
    { label: "Dashboard", key: "Dashboard" },
    { label: "Addresses", key: "Addresses" },
    { label: "Account details", key: "Account details" },
    { label: "Orders", key: "Orders", link: "/orders" },
    { label: "Order Invoices", key: "Order Invoices", link: "/orders" },
    { label: "Price Requests", key: "Price Requests" },
    { label: "Quotation", key: "Quotation", link: "/bulk-enquiry" },
    { label: "ElectroKart Points", key: "Points" },
    { label: "Logout", key: "Logout", isAction: true },
  ];

  return (
    <div className="min-h-[80vh] bg-white flex flex-col justify-between font-sans">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-10 flex-1 w-full">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-8">
          My Account
        </h1>

        {sessionUser ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start max-w-5xl mx-auto">
            {/* Sidebar */}
            <div className="md:col-span-4 bg-white border border-gray-100 rounded-lg overflow-hidden shadow-2xs divide-y divide-gray-100 text-xs">
              {menuItems.map((item) => {
                const isActive = activeTab === item.key;

                if (item.isAction) {
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-left px-5 py-3 font-semibold text-gray-700 hover:text-red-600 hover:bg-gray-50 transition"
                    >
                      {item.label}
                    </button>
                  );
                }

                if (item.link) {
                  return (
                    <Link
                      key={item.key}
                      href={item.link}
                      className="block px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50 hover:text-[#24007a] transition"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActiveTab(item.key)}
                    className={`w-full text-left px-5 py-3 font-semibold transition ${
                      isActive
                        ? "bg-[#24007a] text-white"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Panel */}
            <div className="md:col-span-8 text-xs text-gray-700 leading-relaxed pt-2">
              {activeTab === "Dashboard" && (
                <div className="space-y-4">
                  <p>
                    Hello{" "}
                    <strong className="text-gray-900">
                      {sessionUser.user_metadata?.full_name || sessionUser.email}
                    </strong>{" "}
                    (not you?{" "}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="text-[#24007a] hover:underline font-semibold"
                    >
                      Log out
                    </button>
                    )
                  </p>
                  <p>
                    From your account dashboard you can view your{" "}
                    <Link
                      href="/orders"
                      className="text-[#24007a] hover:underline font-semibold"
                    >
                      recent orders
                    </Link>
                    , manage your{" "}
                    <button
                      type="button"
                      onClick={() => setActiveTab("Addresses")}
                      className="text-[#24007a] hover:underline font-semibold"
                    >
                      shipping and billing addresses
                    </button>
                    , and{" "}
                    <button
                      type="button"
                      onClick={() => setActiveTab("Account details")}
                      className="text-[#24007a] hover:underline font-semibold"
                    >
                      view registered details
                    </button>
                    .
                  </p>
                </div>
              )}

              {activeTab === "Account details" && (
                <div className="space-y-3 max-w-md">
                  <h3 className="text-sm font-bold text-gray-900">
                    Your Registered Details
                  </h3>
                  <div className="border rounded-lg p-4 bg-gray-50/50 space-y-2">
                    <p>
                      <span className="text-gray-400">Full Name:</span>{" "}
                      <strong>
                        {sessionUser.user_metadata?.full_name || "N/A"}
                      </strong>
                    </p>
                    <p>
                      <span className="text-gray-400">Email:</span>{" "}
                      <strong>{sessionUser.email}</strong>
                    </p>
                    <p>
                      <span className="text-gray-400">Phone:</span>{" "}
                      <strong>
                        {sessionUser.user_metadata?.phone || "N/A"}
                      </strong>
                    </p>
                    <p>
                      <span className="text-gray-400">User ID:</span>{" "}
                      <span className="font-mono text-[10px]">
                        {sessionUser.id}
                      </span>
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "Addresses" && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-gray-900">
                    Saved Addresses
                  </h3>
                  <p className="text-gray-500">
                    No saved addresses yet. Address will be saved automatically
                    upon order checkout.
                  </p>
                </div>
              )}

              {activeTab === "Points" && (
                <div className="p-4 border rounded-lg bg-orange-50/40">
                  <h3 className="text-sm font-bold text-gray-900">
                    ElectroKart Rewards
                  </h3>
                  <p className="text-2xl font-black text-[#ff6600] mt-1">
                    100 Points
                  </p>
                  <p className="text-gray-500 text-[11px] mt-1">
                    Signup reward points added to your verified account.
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Authentication Card */
          <div className="w-full max-w-[480px] mx-auto bg-white border border-gray-200 rounded-2xl shadow-xs p-6 sm:p-8">
            <div className="flex border-b border-gray-200 mb-6">
              <button
                type="button"
                onClick={() => {
                  setIsRegister(false);
                  setErrorMsg("");
                }}
                className={`flex-1 pb-3 text-sm font-bold transition ${
                  !isRegister
                    ? "border-b-2 border-[#24007a] text-[#24007a]"
                    : "text-gray-400 hover:text-gray-700"
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsRegister(true);
                  setErrorMsg("");
                }}
                className={`flex-1 pb-3 text-sm font-bold transition ${
                  isRegister
                    ? "border-b-2 border-[#24007a] text-[#24007a]"
                    : "text-gray-400 hover:text-gray-700"
                }`}
              >
                Register New Account
              </button>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="mb-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-800 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form
              onSubmit={isRegister ? handleRegister : handleLogin}
              className="space-y-3.5 text-xs"
            >
              {isRegister && (
                <>
                  <div>
                    <label className="block text-gray-600 font-semibold mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Adesh Menkudle"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 border rounded-lg outline-none focus:border-[#ff6600]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-600 font-semibold mb-1">
                      Mobile Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 border rounded-lg outline-none focus:border-[#ff6600]"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-gray-600 font-semibold mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="name@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 border rounded-lg outline-none focus:border-[#ff6600]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-600 font-semibold mb-1">
                  Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder={
                      isRegister ? "Minimum 6 characters" : "Enter password"
                    }
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 border rounded-lg outline-none focus:border-[#ff6600]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {!isRegister && (
                <div className="flex justify-end pt-1">
                  <a
                    href="#"
                    className="text-[11px] text-[#24007a] hover:underline font-medium"
                  >
                    Forgot Password?
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#24007a] hover:bg-[#1a0059] text-white text-xs font-bold py-3 rounded-lg transition shadow-xs mt-3 disabled:opacity-50"
              >
                {loading
                  ? "Processing..."
                  : isRegister
                    ? "Create Customer Account"
                    : "Login"}
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setIsRegister(!isRegister)}
                  className="text-[11px] text-[#ff6600] font-semibold hover:underline"
                >
                  {isRegister
                    ? "Already have an account? Login here"
                    : "Don't have an account? Register here"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
