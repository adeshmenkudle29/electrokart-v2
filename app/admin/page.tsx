"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Lock,
  LogOut,
  LayoutDashboard,
  ShoppingBag,
  Cpu,
  Box,
  BatteryCharging,
  Package,
  IndianRupee,
  Clock,
  CheckCircle2,
  Trash2,
  RefreshCw,
  ExternalLink,
  Search,
  Eye,
  Copy,
  Check,
  X,
  Download,
  Truck,
} from "lucide-react";
import { supabase, FALLBACK_PRODUCTS, type ProductItem } from "@/lib/supabase";

// Private bucket where customers upload Gerber / CAD files.
// Change this if your PCB / 3D upload code uses a different bucket name.
const UPLOAD_BUCKET = "customer-uploads";

type TabId = "overview" | "orders" | "pcb" | "3d" | "battery" | "products";

interface OrderItemRow {
  id: string;
  sku: string;
  name: string;
  unit_price: number;
  quantity: number;
  line_total?: number;
}

interface ComponentOrderRow {
  id: string;
  order_number: string;
  created_at: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  gstin?: string;
  address_snapshot?: Record<string, any>;
  shipping_method?: string;
  payment_plan?: string;
  payment_status?: string;
  razorpay_payment_id?: string | null;
  subtotal?: number;
  shipping_cost?: number;
  grand_total: number;
  advance_paid: number;
  balance_due: number;
  fulfillment_status: string;
  delivery_notes?: string;
  order_items?: OrderItemRow[];
}

interface PcbOrderRow {
  id: string;
  order_code: string;
  created_at: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  gerber_file_name: string;
  gerber_bucket_path?: string | null;
  layers: number;
  length_mm: number;
  width_mm: number;
  quantity: number;
  total_price: number;
  status: string;
  specs?: Record<string, any>;
}

interface Print3DOrderRow {
  id: string;
  order_code: string;
  created_at: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  cad_file_name: string;
  cad_bucket_path?: string | null;
  material: string;
  color: string;
  infill_pct: number;
  quantity: number;
  total_price: number;
  status: string;
  specs?: Record<string, any>;
}

interface BatteryQuoteRow {
  id: string;
  request_code: string;
  created_at: string;
  full_name: string;
  contact_number: string;
  email?: string;
  battery_chemistry: string;
  nominal_voltage: string;
  max_capacity_mah: number;
  need_bms: string;
  quantity: number;
  notes?: string;
  status: string;
}

export default function AdminDashboardPage() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [componentOrders, setComponentOrders] = useState<ComponentOrderRow[]>([]);
  const [pcbOrders, setPcbOrders] = useState<PcbOrderRow[]>([]);
  const [print3DOrders, setPrint3DOrders] = useState<Print3DOrderRow[]>([]);
  const [batteryOrders, setBatteryOrders] = useState<BatteryQuoteRow[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);

  const [modalTitle, setModalTitle] = useState("");
  const [modalData, setModalData] = useState<Record<string, any> | null>(null);

  // ───────── Supabase login + admin check ─────────
  useEffect(() => {
    if (!supabase) {
      setAuthChecked(true);
      return;
    }
    const sb = supabase;

    const check = async (uid?: string) => {
      if (!uid) {
        setIsUnlocked(false);
        setAuthChecked(true);
        return;
      }
      const { data } = await sb
        .from("admins")
        .select("user_id")
        .eq("user_id", uid)
        .maybeSingle();
      if (data) {
        setIsUnlocked(true);
        setAuthError("");
      } else {
        setIsUnlocked(false);
        setAuthError("This account is not an admin.");
        await sb.auth.signOut();
      }
      setAuthChecked(true);
    };

    sb.auth.getSession().then(({ data }) => void check(data.session?.user.id));
    const { data: sub } = sb.auth.onAuthStateChange((_event, session) => {
      void check(session?.user.id);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    setLoadError("");
    if (!supabase) {
      setProducts(FALLBACK_PRODUCTS);
      setLoading(false);
      return;
    }

    try {
      const [
        ordersRes,
        pcbRes,
        print3DRes,
        batteryRes,
        productsRes,
      ] = await Promise.all([
        supabase
          .from("orders")
          .select("*, order_items(*)")
          .order("created_at", { ascending: false }),
        supabase
          .from("pcb_orders")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("print_3d_orders")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("battery_quotes")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("products")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);

      const errors = [ordersRes, pcbRes, print3DRes, batteryRes, productsRes]
        .map((r) => r.error?.message)
        .filter(Boolean);
      if (errors.length > 0) setLoadError(errors.join(" | "));

      setComponentOrders((ordersRes.data as ComponentOrderRow[]) || []);
      setPcbOrders((pcbRes.data as PcbOrderRow[]) || []);
      setPrint3DOrders((print3DRes.data as Print3DOrderRow[]) || []);
      setBatteryOrders((batteryRes.data as BatteryQuoteRow[]) || []);
      setProducts(
        productsRes.data && productsRes.data.length > 0
          ? (productsRes.data as ProductItem[])
          : FALLBACK_PRODUCTS
      );
    } catch (err) {
      console.error("Failed to load admin data:", err);
      setLoadError("Failed to load admin data. Check the browser console.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isUnlocked) {
      void loadAllData();
    }
  }, [isUnlocked]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthBusy(true);
    setAuthError("");
    const { error } = await supabase.auth.signInWithPassword({
      email: emailInput.trim(),
      password: passwordInput,
    });
    if (error) setAuthError(error.message);
    setPasswordInput("");
    setAuthBusy(false);
  };

  const handleLock = () => {
    void supabase?.auth.signOut();
  };

  // ───────── Open customer-uploaded file (Gerber / CAD) ─────────
  const openFile = async (path?: string | null) => {
    if (!supabase) return;
    if (!path) {
      alert("No file is stored for this order.");
      return;
    }
    const { data, error } = await supabase.storage
      .from(UPLOAD_BUCKET)
      .createSignedUrl(path, 300);
    if (error || !data) {
      alert(error?.message || "Could not open file.");
      return;
    }
    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  };

  const copyShippingLabel = (order: ComponentOrderRow) => {
    const addr = order.address_snapshot || {};
    const line1 = addr.streetAddress || addr.line1 || "";
    const line2 = addr.streetAddress2 || addr.line2 || "";
    const city = addr.city || "";
    const state = addr.state || "";
    const pincode = addr.postcode || addr.pincode || "";

    const label = [
      `Order ID: ${order.order_number}`,
      `To: ${order.customer_name}`,
      `Phone: ${order.customer_phone}`,
      `Email: ${order.customer_email}`,
      `Address: ${line1}${line2 ? `, ${line2}` : ""}`,
      `${city}, ${state} - ${pincode}`,
      order.gstin ? `GSTIN: ${order.gstin}` : "",
      `Payment: ${order.payment_plan || "full"} (Paid: ₹${order.advance_paid}, Balance Due: ₹${order.balance_due})`,
    ]
      .filter(Boolean)
      .join("\n");

    navigator.clipboard?.writeText(label);
    setCopiedId(order.order_number);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const updateOrderStatus = async (id: string, fulfillment_status: string) => {
    setComponentOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, fulfillment_status } : o))
    );
    if (supabase) {
      const { error } = await supabase
        .from("orders")
        .update({ fulfillment_status })
        .eq("id", id);
      if (error) alert(error.message);
    }
  };

  const updatePcbStatus = async (id: string, status: string) => {
    setPcbOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
    if (supabase) {
      const { error } = await supabase
        .from("pcb_orders")
        .update({ status })
        .eq("id", id);
      if (error) alert(error.message);
    }
  };

  const update3DStatus = async (id: string, status: string) => {
    setPrint3DOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
    if (supabase) {
      const { error } = await supabase
        .from("print_3d_orders")
        .update({ status })
        .eq("id", id);
      if (error) alert(error.message);
    }
  };

  const updateBatteryStatus = async (id: string, status: string) => {
    setBatteryOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
    if (supabase) {
      const { error } = await supabase
        .from("battery_quotes")
        .update({ status })
        .eq("id", id);
      if (error) alert(error.message);
    }
  };

  const deletePcbOrder = async (order: PcbOrderRow) => {
    if (!confirm(`Delete PCB order ${order.order_code}?`)) return;
    setPcbOrders((prev) => prev.filter((o) => o.id !== order.id));
    if (supabase) {
      await supabase.from("pcb_orders").delete().eq("id", order.id);
      if (order.gerber_bucket_path) {
        await supabase.storage.from(UPLOAD_BUCKET).remove([order.gerber_bucket_path]);
      }
    }
  };

  const delete3DOrder = async (order: Print3DOrderRow) => {
    if (!confirm(`Delete 3D Print order ${order.order_code}?`)) return;
    setPrint3DOrders((prev) => prev.filter((o) => o.id !== order.id));
    if (supabase) {
      await supabase.from("print_3d_orders").delete().eq("id", order.id);
      if (order.cad_bucket_path) {
        await supabase.storage.from(UPLOAD_BUCKET).remove([order.cad_bucket_path]);
      }
    }
  };

  const deleteBatteryOrder = async (id: string, code: string) => {
    if (!confirm(`Delete Battery quote ${code}?`)) return;
    setBatteryOrders((prev) => prev.filter((o) => o.id !== id));
    if (supabase) {
      await supabase.from("battery_quotes").delete().eq("id", id);
    }
  };

  // Save courier name / AWB so the customer sees it on the Track Order page
  const editTracking = async (
    table: "orders" | "pcb_orders" | "print_3d_orders" | "battery_quotes",
    row: {
      id: string;
      courier_name?: string | null;
      tracking_number?: string | null;
      tracking_url?: string | null;
    }
  ) => {
    if (!supabase) return;
    const courier = prompt(
      "Courier name (for example: Shiprocket - Delhivery)",
      row.courier_name || ""
    );
    if (courier === null) return;
    const awb = prompt("Tracking / AWB number", row.tracking_number || "");
    if (awb === null) return;
    const url = prompt(
      "Tracking link (optional). Leave empty to use the Shiprocket tracking link.",
      row.tracking_url || ""
    );
    if (url === null) return;

    const { error } = await supabase
      .from(table)
      .update({
        courier_name: courier.trim() || null,
        tracking_number: awb.trim() || null,
        tracking_url: url.trim() || null,
      })
      .eq("id", row.id);

    if (error) {
      alert(error.message);
      return;
    }
    void loadAllData();
  };

  const ordersRevenue = componentOrders.reduce(
    (sum, o) => sum + Number(o.grand_total || 0),
    0
  );
  const pcbRevenue = pcbOrders.reduce(
    (sum, o) => sum + Number(o.total_price || 0),
    0
  );
  const print3DRevenue = print3DOrders.reduce(
    (sum, o) => sum + Number(o.total_price || 0),
    0
  );
  const totalRevenue = ordersRevenue + pcbRevenue + print3DRevenue;

  const totalRequests =
    componentOrders.length +
    pcbOrders.length +
    print3DOrders.length +
    batteryOrders.length;

  const pendingCount =
    componentOrders.filter((o) => o.fulfillment_status === "pending").length +
    pcbOrders.filter((o) => o.status === "pending_review").length +
    print3DOrders.filter((o) => o.status === "pending_review").length +
    batteryOrders.filter((o) => o.status === "pending_review").length;

  const q = searchQuery.trim().toLowerCase();

  // ───────── Not configured ─────────
  if (!supabase) {
    return (
      <div className="min-h-[80vh] bg-[#f8f9fa] flex items-center justify-center p-4 font-sans">
        <div className="bg-white border border-gray-200 rounded-2xl max-w-md w-full p-8 shadow-lg text-center">
          <h1 className="text-lg font-black text-gray-900">
            Supabase is not connected
          </h1>
          <p className="text-xs text-gray-600 mt-2">
            Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to
            .env.local, then restart the dev server.
          </p>
        </div>
      </div>
    );
  }

  if (!authChecked) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center text-sm text-gray-500 font-sans">
        Loading…
      </div>
    );
  }

  // ───────── Login screen ─────────
  if (!isUnlocked) {
    return (
      <div className="min-h-[80vh] bg-[#f8f9fa] flex items-center justify-center p-4 font-sans">
        <div className="bg-white border border-gray-200 rounded-2xl max-w-sm w-full p-8 shadow-lg text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#24007a] text-white flex items-center justify-center mx-auto mb-4 shadow-sm">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-black text-gray-900">
            ElectroKart Admin
          </h1>
          <p className="text-xs text-gray-500 mt-1 mb-6">
            Sign in with your admin account to open the control center.
          </p>

          <form onSubmit={handleUnlock} className="space-y-3 text-left">
            <input
              type="email"
              required
              autoFocus
              value={emailInput}
              onChange={(e) => {
                setEmailInput(e.target.value);
                setAuthError("");
              }}
              placeholder="Admin email"
              className="w-full text-sm border-2 border-gray-200 focus:border-[#24007a] rounded-xl px-4 py-3 outline-none transition"
            />
            <input
              type="password"
              required
              value={passwordInput}
              onChange={(e) => {
                setPasswordInput(e.target.value);
                setAuthError("");
              }}
              placeholder="Password"
              className="w-full text-sm border-2 border-gray-200 focus:border-[#24007a] rounded-xl px-4 py-3 outline-none transition"
            />

            {authError && (
              <p className="text-xs font-bold text-red-600">{authError}</p>
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="w-full bg-[#24007a] hover:bg-[#ff6600] disabled:bg-gray-300 text-white text-xs font-black py-3.5 rounded-xl transition shadow-sm"
            >
              {authBusy ? "Signing in…" : "Unlock Dashboard"}
            </button>
          </form>

          <Link
            href="/"
            className="inline-block text-[11px] font-semibold text-gray-400 hover:text-gray-700 mt-5"
          >
            ← Back to Storefront
          </Link>
        </div>
      </div>
    );
  }

  // ───────── Dashboard ─────────
  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans py-6 px-4 sm:px-8">
      <div className="max-w-[1400px] mx-auto space-y-6">
        <div className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xs">
          <div>
            <h1 className="text-2xl font-black text-gray-900">
              Admin Control Center
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Separate live tables for orders, PCB, 3D prints, battery quotes,
              and catalog products.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadAllData()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-700 hover:border-[#24007a] transition"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </button>
            <Link
              href="/admin/products"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#ff6600] hover:bg-[#e65c00] text-white text-xs font-bold transition"
            >
              <Package className="w-3.5 h-3.5" />
              <span>Add / Edit Products</span>
            </Link>
            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-900 hover:bg-red-600 text-white text-xs font-bold transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign out</span>
            </button>
          </div>
        </div>

        {loadError && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl px-4 py-3">
            {loadError}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "overview", label: "Overview", icon: LayoutDashboard },
                {
                  id: "orders",
                  label: `Store Orders (${componentOrders.length})`,
                  icon: ShoppingBag,
                },
                {
                  id: "pcb",
                  label: `PCB Orders (${pcbOrders.length})`,
                  icon: Cpu,
                },
                {
                  id: "3d",
                  label: `3D Prints (${print3DOrders.length})`,
                  icon: Box,
                },
                {
                  id: "battery",
                  label: `Battery Quotes (${batteryOrders.length})`,
                  icon: BatteryCharging,
                },
                {
                  id: "products",
                  label: `Products (${products.length})`,
                  icon: Package,
                },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition ${
                    activeTab === tab.id
                      ? "bg-[#24007a] text-white border-[#24007a]"
                      : "bg-white text-gray-700 border-gray-200 hover:border-[#24007a]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {activeTab !== "overview" && (
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ID, name, phone..."
                className="w-full bg-white border border-gray-300 rounded-xl pl-8 pr-3 py-2 text-xs outline-none focus:border-[#24007a]"
              />
            </div>
          )}
        </div>

        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                icon={<IndianRupee className="w-5 h-5 text-[#ff6600]" />}
                label="Total Revenue"
                value={`₹${totalRevenue.toLocaleString("en-IN")}`}
                sub="Orders + PCB + 3D Printing"
              />
              <MetricCard
                icon={<CheckCircle2 className="w-5 h-5 text-green-600" />}
                label="Total Orders & Quotes"
                value={String(totalRequests)}
                sub={`${componentOrders.length} Store • ${pcbOrders.length} PCB • ${print3DOrders.length} 3D • ${batteryOrders.length} Battery`}
              />
              <MetricCard
                icon={<Clock className="w-5 h-5 text-amber-600" />}
                label="Pending Actions"
                value={String(pendingCount)}
                sub="Awaiting review or dispatch"
              />
              <MetricCard
                icon={<Package className="w-5 h-5 text-[#24007a]" />}
                label="Catalog Products"
                value={String(products.length)}
                sub="Active storefront items"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <QuickLinkCard
                title="Store Orders"
                count={componentOrders.length}
                sub={`₹${ordersRevenue.toLocaleString("en-IN")} total`}
                onClick={() => setActiveTab("orders")}
              />
              <QuickLinkCard
                title="PCB Manufacturing"
                count={pcbOrders.length}
                sub={`₹${pcbRevenue.toLocaleString("en-IN")} total`}
                onClick={() => setActiveTab("pcb")}
              />
              <QuickLinkCard
                title="3D Printing Service"
                count={print3DOrders.length}
                sub={`₹${print3DRevenue.toLocaleString("en-IN")} total`}
                onClick={() => setActiveTab("3d")}
              />
              <QuickLinkCard
                title="Custom Battery Packs"
                count={batteryOrders.length}
                sub="Engineering quotes"
                onClick={() => setActiveTab("battery")}
              />
            </div>
          </div>
        )}

        {activeTab === "orders" && (
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Order #</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Delivery Address</th>
                    <th className="py-3 px-4">Items</th>
                    <th className="py-3 px-4">Payment</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {componentOrders
                    .filter(
                      (o) =>
                        !q ||
                        o.order_number.toLowerCase().includes(q) ||
                        o.customer_name.toLowerCase().includes(q) ||
                        o.customer_phone.toLowerCase().includes(q) ||
                        o.customer_email.toLowerCase().includes(q)
                    )
                    .map((order) => {
                      const addr = order.address_snapshot || {};
                      return (
                        <tr key={order.id} className="hover:bg-gray-50 align-top">
                          <td className="py-3 px-4 font-mono font-bold text-[#24007a]">
                            {order.order_number}
                            <p className="text-[10px] font-sans font-normal text-gray-400">
                              {new Date(order.created_at).toLocaleDateString("en-IN")}
                            </p>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-bold text-gray-900">
                              {order.customer_name}
                            </p>
                            <p className="text-[11px] text-gray-600">
                              {order.customer_phone}
                            </p>
                            <p className="text-[10px] text-gray-400">
                              {order.customer_email}
                            </p>
                            {order.gstin && (
                              <p className="text-[10px] font-mono text-[#24007a]">
                                GST: {order.gstin}
                              </p>
                            )}
                          </td>
                          <td className="py-3 px-4 max-w-[240px] text-[11px] text-gray-700">
                            <p>{addr.streetAddress || addr.line1 || ""}</p>
                            {(addr.streetAddress2 || addr.line2) && (
                              <p>{addr.streetAddress2 || addr.line2}</p>
                            )}
                            <p className="font-semibold text-gray-900">
                              {addr.city || ""}, {addr.state || ""} -{" "}
                              {addr.postcode || addr.pincode || ""}
                            </p>
                          </td>
                          <td className="py-3 px-4 text-[11px]">
                            {(order.order_items || []).map((item) => (
                              <p key={item.id}>
                                {item.name} × <strong>{item.quantity}</strong>
                              </p>
                            ))}
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-black text-gray-900">
                              ₹{Number(order.grand_total).toLocaleString("en-IN")}
                            </p>
                            <p className="text-[10px] text-green-700">
                              Paid: ₹
                              {Number(order.advance_paid).toLocaleString("en-IN")}
                            </p>
                            {Number(order.balance_due) > 0 && (
                              <p className="text-[10px] text-amber-700 font-semibold">
                                COD: ₹
                                {Number(order.balance_due).toLocaleString("en-IN")}
                              </p>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <select
                              value={order.fulfillment_status}
                              onChange={(e) =>
                                void updateOrderStatus(order.id, e.target.value)
                              }
                              className="border border-gray-300 rounded-lg px-2 py-1 text-[11px] font-bold bg-white"
                            >
                              {[
                                "pending",
                                "packed",
                                "shipped",
                                "delivered",
                                "cancelled",
                              ].map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => copyShippingLabel(order)}
                              title="Copy Shipping Label"
                              className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:border-[#24007a]"
                            >
                              {copiedId === order.order_number ? (
                                <Check className="w-3.5 h-3.5 text-green-600" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setModalTitle(`Order ${order.order_number}`);
                                setModalData(order);
                              }}
                              title="View Full Order"
                              className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:border-[#24007a]"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => void editTracking("orders", order)}
                              title="Add / edit courier tracking"
                              className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:border-[#24007a]"
                            >
                              <Truck className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  {componentOrders.length === 0 && (
                    <tr>
                      <td
                        colSpan={7}
                        className="py-10 text-center text-gray-400"
                      >
                        No store orders yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "pcb" && (
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Order Code</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Gerber File</th>
                    <th className="py-3 px-4">Specs</th>
                    <th className="py-3 px-4">Total</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {pcbOrders
                    .filter(
                      (o) =>
                        !q ||
                        o.order_code.toLowerCase().includes(q) ||
                        o.customer_name.toLowerCase().includes(q) ||
                        (o.gerber_file_name || "").toLowerCase().includes(q)
                    )
                    .map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50">
                        <td className="py-3 px-4 font-mono font-bold text-[#24007a]">
                          {order.order_code}
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-bold text-gray-900">
                            {order.customer_name}
                          </p>
                          <p className="text-[10px] text-gray-500">
                            {order.customer_phone}
                          </p>
                        </td>
                        <td className="py-3 px-4 max-w-[190px]">
                          {order.gerber_bucket_path ? (
                            <button
                              type="button"
                              onClick={() => void openFile(order.gerber_bucket_path)}
                              title="Download Gerber file"
                              className="inline-flex items-center gap-1.5 text-[#24007a] font-bold hover:text-[#ff6600] max-w-full"
                            >
                              <Download className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">
                                {order.gerber_file_name || "Download file"}
                              </span>
                            </button>
                          ) : (
                            <span
                              className="block truncate text-gray-400"
                              title="No file stored in Supabase Storage"
                            >
                              {order.gerber_file_name || "No file"}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          {order.layers}-Layer • {order.length_mm}×
                          {order.width_mm}mm • {order.quantity} pcs
                        </td>
                        <td className="py-3 px-4 font-black">
                          ₹{Number(order.total_price).toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={order.status}
                            onChange={(e) =>
                              void updatePcbStatus(order.id, e.target.value)
                            }
                            className="border border-gray-300 rounded-lg px-2 py-1 text-[11px] font-bold bg-white"
                          >
                            {[
                              "pending_review",
                              "quoted",
                              "in_fabrication",
                              "quality_check",
                              "shipped",
                              "delivered",
                              "cancelled",
                            ].map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              setModalTitle(`PCB Order ${order.order_code}`);
                              setModalData(order);
                            }}
                            className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:border-[#24007a]"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                            <button
                              type="button"
                              onClick={() => void editTracking("pcb_orders", order)}
                              title="Add / edit courier tracking"
                              className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:border-[#24007a]"
                            >
                              <Truck className="w-3.5 h-3.5" />
                            </button>
                          <button
                            type="button"
                            onClick={() => void deletePcbOrder(order)}
                            className="p-1.5 rounded-lg border border-gray-200 text-red-500 hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  {pcbOrders.length === 0 && (
                    <tr>
                      <td
                        colSpan={7}
                        className="py-10 text-center text-gray-400"
                      >
                        No PCB orders received yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "3d" && (
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Order Code</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">CAD File</th>
                    <th className="py-3 px-4">Material & Color</th>
                    <th className="py-3 px-4">Total</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {print3DOrders
                    .filter(
                      (o) =>
                        !q ||
                        o.order_code.toLowerCase().includes(q) ||
                        o.customer_name.toLowerCase().includes(q) ||
                        (o.cad_file_name || "").toLowerCase().includes(q)
                    )
                    .map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50">
                        <td className="py-3 px-4 font-mono font-bold text-[#24007a]">
                          {order.order_code}
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-bold text-gray-900">
                            {order.customer_name}
                          </p>
                          <p className="text-[10px] text-gray-500">
                            {order.customer_phone}
                          </p>
                        </td>
                        <td className="py-3 px-4 max-w-[190px]">
                          {order.cad_bucket_path ? (
                            <button
                              type="button"
                              onClick={() => void openFile(order.cad_bucket_path)}
                              title="Download CAD file"
                              className="inline-flex items-center gap-1.5 text-[#24007a] font-bold hover:text-[#ff6600] max-w-full"
                            >
                              <Download className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">
                                {order.cad_file_name || "Download file"}
                              </span>
                            </button>
                          ) : (
                            <span
                              className="block truncate text-gray-400"
                              title="No file stored in Supabase Storage"
                            >
                              {order.cad_file_name || "No file"}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          {order.material} ({order.color}) • {order.infill_pct}% •
                          Qty: {order.quantity}
                        </td>
                        <td className="py-3 px-4 font-black">
                          ₹{Number(order.total_price).toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={order.status}
                            onChange={(e) =>
                              void update3DStatus(order.id, e.target.value)
                            }
                            className="border border-gray-300 rounded-lg px-2 py-1 text-[11px] font-bold bg-white"
                          >
                            {[
                              "pending_review",
                              "quoted",
                              "printing",
                              "quality_check",
                              "shipped",
                              "delivered",
                              "cancelled",
                            ].map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              setModalTitle(`3D Print Order ${order.order_code}`);
                              setModalData(order);
                            }}
                            className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:border-[#24007a]"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                            <button
                              type="button"
                              onClick={() => void editTracking("print_3d_orders", order)}
                              title="Add / edit courier tracking"
                              className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:border-[#24007a]"
                            >
                              <Truck className="w-3.5 h-3.5" />
                            </button>
                          <button
                            type="button"
                            onClick={() => void delete3DOrder(order)}
                            className="p-1.5 rounded-lg border border-gray-200 text-red-500 hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  {print3DOrders.length === 0 && (
                    <tr>
                      <td
                        colSpan={7}
                        className="py-10 text-center text-gray-400"
                      >
                        No 3D print orders received yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "battery" && (
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Request Code</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Pack Specs</th>
                    <th className="py-3 px-4">BMS</th>
                    <th className="py-3 px-4">Qty</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {batteryOrders
                    .filter(
                      (o) =>
                        !q ||
                        o.request_code.toLowerCase().includes(q) ||
                        o.full_name.toLowerCase().includes(q) ||
                        (o.battery_chemistry || "").toLowerCase().includes(q)
                    )
                    .map((req) => (
                      <tr key={req.id} className="hover:bg-gray-50">
                        <td className="py-3 px-4 font-mono font-bold text-[#24007a]">
                          {req.request_code}
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-bold text-gray-900">
                            {req.full_name}
                          </p>
                          <p className="text-[10px] text-gray-500">
                            {req.contact_number}
                          </p>
                        </td>
                        <td className="py-3 px-4">
                          {req.battery_chemistry} • {req.nominal_voltage} •{" "}
                          {req.max_capacity_mah}mAh
                        </td>
                        <td className="py-3 px-4 font-bold">{req.need_bms}</td>
                        <td className="py-3 px-4">{req.quantity}</td>
                        <td className="py-3 px-4">
                          <select
                            value={req.status}
                            onChange={(e) =>
                              void updateBatteryStatus(req.id, e.target.value)
                            }
                            className="border border-gray-300 rounded-lg px-2 py-1 text-[11px] font-bold bg-white"
                          >
                            {[
                              "pending_review",
                              "quoted",
                              "confirmed",
                              "in_assembly",
                              "shipped",
                              "cancelled",
                            ].map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              setModalTitle(`Battery Quote ${req.request_code}`);
                              setModalData(req);
                            }}
                            className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:border-[#24007a]"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                            <button
                              type="button"
                              onClick={() => void editTracking("battery_quotes", req)}
                              title="Add / edit courier tracking"
                              className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:border-[#24007a]"
                            >
                              <Truck className="w-3.5 h-3.5" />
                            </button>
                          <button
                            type="button"
                            onClick={() =>
                              void deleteBatteryOrder(req.id, req.request_code)
                            }
                            className="p-1.5 rounded-lg border border-gray-200 text-red-500 hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  {batteryOrders.length === 0 && (
                    <tr>
                      <td
                        colSpan={7}
                        className="py-10 text-center text-gray-400"
                      >
                        No custom battery quotes received yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "products" && (
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <span className="text-sm font-black text-gray-900">
                Catalog Snapshot ({products.length})
              </span>
              <Link
                href="/admin/products"
                className="text-xs font-bold text-[#ff6600] hover:underline inline-flex items-center gap-1"
              >
                <span>Open Full Product Manager</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="divide-y divide-gray-100">
              {products
                .filter(
                  (p) =>
                    !q ||
                    p.name.toLowerCase().includes(q) ||
                    p.sku.toLowerCase().includes(q)
                )
                .map((p) => (
                  <div
                    key={p.id}
                    className="p-3.5 px-5 flex items-center justify-between gap-4 text-xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={p.images?.[0]}
                        alt={p.name}
                        className="w-10 h-10 object-contain border border-gray-200 rounded-lg p-1 bg-white shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-gray-900 truncate">
                          {p.name}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          SKU: {p.sku} • {p.category}
                        </p>
                      </div>
                    </div>
                    <span className="font-black text-[#24007a] shrink-0">
                      ₹{Number(p.price).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {modalData && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 shadow-2xl border border-gray-200">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-4">
              <h3 className="text-base font-black text-gray-900">
                {modalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setModalData(null)}
                className="text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {Object.entries(modalData).map(([key, val]) => (
                <div
                  key={key}
                  className="bg-gray-50 border border-gray-100 rounded-lg p-2.5"
                >
                  <p className="text-[10px] font-bold text-gray-400 uppercase">
                    {key}
                  </p>
                  <p className="text-gray-900 font-semibold mt-0.5 break-words">
                    {typeof val === "object" && val !== null
                      ? JSON.stringify(val)
                      : String(val)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-2xs">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
          {label}
        </span>
        {icon}
      </div>
      <p className="text-2xl font-black text-gray-900">{value}</p>
      <p className="text-[11px] text-gray-400 mt-0.5">{sub}</p>
    </div>
  );
}

function QuickLinkCard({
  title,
  count,
  sub,
  onClick,
}: {
  title: string;
  count: number;
  sub: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-white border border-gray-200 hover:border-[#24007a] rounded-2xl p-5 text-left shadow-2xs transition"
    >
      <p className="text-sm font-black text-gray-900">{title}</p>
      <p className="text-3xl font-black text-[#24007a] mt-2">{count}</p>
      <p className="text-xs text-gray-500 mt-1">{sub}</p>
    </button>
  );
}
