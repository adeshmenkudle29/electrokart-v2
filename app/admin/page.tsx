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
} from "lucide-react";
import { supabase, FALLBACK_PRODUCTS, type ProductItem } from "@/lib/supabase";
import {
  loadAllComponentOrders,
  updateComponentOrderStatus,
  type ComponentOrderRecord,
  type ComponentOrderStatus,
} from "@/lib/orders";
import type { PCBOrderRecord } from "@/app/pcb-manufacturing/page";
import type { Print3DOrderRecord } from "@/app/3d-printing/page";
import type { CustomBatteryRequest } from "@/app/custom-battery-pack/page";

const ADMIN_PIN = process.env.NEXT_PUBLIC_ADMIN_PIN || "1234";
const SESSION_KEY = "electrokart_admin_unlocked";

type TabId = "overview" | "orders" | "pcb" | "3d" | "battery" | "products";

export default function AdminDashboardPage() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");

  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [componentOrders, setComponentOrders] = useState<ComponentOrderRecord[]>([]);
  const [pcbOrders, setPcbOrders] = useState<PCBOrderRecord[]>([]);
  const [print3DOrders, setPrint3DOrders] = useState<Print3DOrderRecord[]>([]);
  const [batteryOrders, setBatteryOrders] = useState<CustomBatteryRequest[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);

  const [modalTitle, setModalTitle] = useState("");
  const [modalData, setModalData] = useState<Record<string, any> | null>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "true") {
        setIsUnlocked(true);
      }
    } catch (_) {}
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const ordersData = await loadAllComponentOrders();
      setComponentOrders(ordersData);

      const savedPcb = JSON.parse(
        localStorage.getItem("electrokart_pcb_orders") || "[]"
      );
      const saved3D = JSON.parse(
        localStorage.getItem("electrokart_3d_orders") || "[]"
      );
      const savedBattery = JSON.parse(
        localStorage.getItem("electrokart_battery_orders") || "[]"
      );

      setPcbOrders(Array.isArray(savedPcb) ? savedPcb : []);
      setPrint3DOrders(Array.isArray(saved3D) ? saved3D : []);
      setBatteryOrders(Array.isArray(savedBattery) ? savedBattery : []);
    } catch (_) {}

    if (supabase) {
      const { data } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false });
      if (data && data.length > 0) {
        setProducts(data);
        setLoading(false);
        return;
      }
    }

    try {
      const localProducts = JSON.parse(
        localStorage.getItem("electrokart_products") || "[]"
      );
      setProducts([...localProducts, ...FALLBACK_PRODUCTS]);
    } catch (_) {
      setProducts(FALLBACK_PRODUCTS);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (isUnlocked) {
      loadAllData();
    }
  }, [isUnlocked]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      setIsUnlocked(true);
      setPinError("");
      setPinInput("");
      try {
        sessionStorage.setItem(SESSION_KEY, "true");
      } catch (_) {}
    } else {
      setPinError("Incorrect PIN. Please try again.");
      setPinInput("");
    }
  };

  const handleLock = () => {
    setIsUnlocked(false);
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch (_) {}
  };

  const copyShippingLabel = (o: ComponentOrderRecord) => {
    const label = [
      `Order ID: ${o.orderId}`,
      `To: ${o.customerName}`,
      `Phone: ${o.customerPhone}${o.alternatePhone ? ` / ${o.alternatePhone}` : ""}`,
      `Email: ${o.customerEmail}`,
      `Address: ${o.addressLine1}${o.addressLine2 ? `, ${o.addressLine2}` : ""}`,
      o.landmark ? `Landmark/Company: ${o.landmark}` : "",
      `${o.city}${o.district ? `, ${o.district}` : ""}, ${o.state} - ${o.pincode}`,
      o.gstNumber ? `GSTIN: ${o.gstNumber}` : "",
      `Payment: ${o.paymentMethod} (Paid: ₹${o.advancePaid}, Balance Due: ₹${o.balanceDue})`,
    ]
      .filter(Boolean)
      .join("\n");

    navigator.clipboard?.writeText(label);
    setCopiedId(o.orderId);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const updatePcbStatus = (orderId: string, status: PCBOrderRecord["status"]) => {
    const updated = pcbOrders.map((o) =>
      o.orderId === orderId ? { ...o, status } : o
    );
    setPcbOrders(updated);
    localStorage.setItem("electrokart_pcb_orders", JSON.stringify(updated));
  };

  const update3DStatus = (
    orderId: string,
    status: Print3DOrderRecord["status"]
  ) => {
    const updated = print3DOrders.map((o) =>
      o.orderId === orderId ? { ...o, status } : o
    );
    setPrint3DOrders(updated);
    localStorage.setItem("electrokart_3d_orders", JSON.stringify(updated));
  };

  const updateBatteryStatus = (
    requestId: string,
    status: CustomBatteryRequest["status"]
  ) => {
    const updated = batteryOrders.map((o) =>
      o.requestId === requestId ? { ...o, status } : o
    );
    setBatteryOrders(updated);
    localStorage.setItem("electrokart_battery_orders", JSON.stringify(updated));
  };

  const deletePcbOrder = (orderId: string) => {
    if (!confirm(`Delete PCB order ${orderId}?`)) return;
    const updated = pcbOrders.filter((o) => o.orderId !== orderId);
    setPcbOrders(updated);
    localStorage.setItem("electrokart_pcb_orders", JSON.stringify(updated));
  };

  const delete3DOrder = (orderId: string) => {
    if (!confirm(`Delete 3D Print order ${orderId}?`)) return;
    const updated = print3DOrders.filter((o) => o.orderId !== orderId);
    setPrint3DOrders(updated);
    localStorage.setItem("electrokart_3d_orders", JSON.stringify(updated));
  };

  const deleteBatteryOrder = (requestId: string) => {
    if (!confirm(`Delete Battery request ${requestId}?`)) return;
    const updated = batteryOrders.filter((o) => o.requestId !== requestId);
    setBatteryOrders(updated);
    localStorage.setItem("electrokart_battery_orders", JSON.stringify(updated));
  };

  const ordersRevenue = componentOrders.reduce(
    (sum, o) => sum + (o.totalAmount || 0),
    0
  );
  const pcbRevenue = pcbOrders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
  const print3DRevenue = print3DOrders.reduce(
    (sum, o) => sum + (o.totalPrice || 0),
    0
  );
  const totalRevenue = ordersRevenue + pcbRevenue + print3DRevenue;

  const totalRequests =
    componentOrders.length +
    pcbOrders.length +
    print3DOrders.length +
    batteryOrders.length;

  const pendingCount =
    componentOrders.filter((o) => o.status === "Pending").length +
    pcbOrders.filter((o) => o.status === "Pending").length +
    print3DOrders.filter((o) => o.status === "Pending").length +
    batteryOrders.filter((o) => o.status === "Pending Review").length;

  const q = searchQuery.trim().toLowerCase();

  if (!isUnlocked) {
    return (
      <div className="min-h-[80vh] bg-[#f8f9fa] flex items-center justify-center p-4 font-sans">
        <div className="bg-white border border-gray-200 rounded-2xl max-w-sm w-full p-8 shadow-lg text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#24007a] text-white flex items-center justify-center mx-auto mb-4 shadow-sm">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="text-xl font-black text-gray-900">ElectroKart Admin</h1>
          <p className="text-xs text-gray-500 mt-1 mb-6">
            Enter your private PIN to access the control center.
          </p>

          <form onSubmit={handleUnlock} className="space-y-4">
            <input
              type="password"
              inputMode="numeric"
              autoFocus
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value);
                setPinError("");
              }}
              placeholder="••••"
              className="w-full text-center tracking-[0.5em] text-xl font-black border-2 border-gray-200 focus:border-[#24007a] rounded-xl px-4 py-3 outline-none transition"
            />
            {pinError && (
              <p className="text-xs font-bold text-red-600">{pinError}</p>
            )}
            <button
              type="submit"
              className="w-full bg-[#24007a] hover:bg-[#ff6600] text-white text-xs font-black py-3.5 rounded-xl transition shadow-sm"
            >
              Unlock Dashboard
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

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans py-6 px-4 sm:px-8">
      <div className="max-w-[1400px] mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xs">
          <div>
            <h1 className="text-2xl font-black text-gray-900">
              Admin Control Center
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Monitor component delivery orders, PCB orders, 3D prints, battery
              quotes, and products.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={loadAllData}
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
              <span>Lock</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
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
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as TabId)}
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
                placeholder="Search ID, name, phone, PIN..."
                className="w-full bg-white border border-gray-300 rounded-xl pl-8 pr-3 py-2 text-xs outline-none focus:border-[#24007a]"
              />
            </div>
          )}
        </div>

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                icon={<IndianRupee className="w-5 h-5 text-[#ff6600]" />}
                label="Total Revenue"
                value={`₹${totalRevenue.toLocaleString("en-IN")}`}
                sub="Store + PCB + 3D Printing"
              />
              <MetricCard
                icon={<CheckCircle2 className="w-5 h-5 text-green-600" />}
                label="Total Orders & Requests"
                value={String(totalRequests)}
                sub={`${componentOrders.length} Store • ${pcbOrders.length} PCB • ${print3DOrders.length} 3D`}
              />
              <MetricCard
                icon={<Clock className="w-5 h-5 text-amber-600" />}
                label="Pending Actions"
                value={String(pendingCount)}
                sub="Awaiting fulfillment"
              />
              <MetricCard
                icon={<Package className="w-5 h-5 text-[#24007a]" />}
                label="Catalog Products"
                value={String(products.length)}
                sub="Active storefront items"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <QuickLinkCard
                title="Store Orders (Delivery)"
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
                sub="Custom engineering quotes"
                onClick={() => setActiveTab("battery")}
              />
            </div>
          </div>
        )}

        {/* STORE ORDERS TAB */}
        {activeTab === "orders" && (
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Order ID</th>
                    <th className="py-3 px-4">Customer & Contact</th>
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
                        o.orderId.toLowerCase().includes(q) ||
                        o.customerName.toLowerCase().includes(q) ||
                        o.customerPhone.toLowerCase().includes(q) ||
                        o.pincode.toLowerCase().includes(q)
                    )
                    .map((order) => (
                      <tr key={order.orderId} className="hover:bg-gray-50 align-top">
                        <td className="py-3 px-4 font-mono font-bold text-[#24007a]">
                          {order.orderId}
                          <p className="text-[10px] font-sans font-normal text-gray-400">
                            {order.createdAt}
                          </p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-bold text-gray-900">
                            {order.customerName}
                          </p>
                          <p className="text-[11px] text-gray-600">
                            {order.customerPhone}
                          </p>
                          <p className="text-[10px] text-gray-400">
                            {order.customerEmail}
                          </p>
                          {order.gstNumber && (
                            <p className="text-[10px] font-mono text-[#24007a]">
                              GST: {order.gstNumber}
                            </p>
                          )}
                        </td>
                        <td className="py-3 px-4 max-w-[240px] text-[11px] text-gray-700">
                          <p>{order.addressLine1}</p>
                          {order.addressLine2 && <p>{order.addressLine2}</p>}
                          <p className="font-semibold text-gray-900">
                            {order.city}, {order.state} - {order.pincode}
                          </p>
                        </td>
                        <td className="py-3 px-4 text-[11px]">
                          {order.items.map((it) => (
                            <p key={`${order.orderId}-${it.id}`}>
                              {it.name} × <strong>{it.quantity}</strong>
                            </p>
                          ))}
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-black text-gray-900">
                            ₹{order.totalAmount.toLocaleString("en-IN")}
                          </p>
                          <p className="text-[10px] text-green-700">
                            Paid: ₹{order.advancePaid.toLocaleString("en-IN")}
                          </p>
                          {order.balanceDue > 0 && (
                            <p className="text-[10px] text-amber-700 font-semibold">
                              COD: ₹{order.balanceDue.toLocaleString("en-IN")}
                            </p>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={order.status}
                            onChange={async (e) => {
                              const next = e.target.value as ComponentOrderStatus;
                              setComponentOrders((prev) =>
                                prev.map((row) =>
                                  row.orderId === order.orderId
                                    ? { ...row, status: next }
                                    : row
                                )
                              );
                              await updateComponentOrderStatus(order.orderId, next);
                            }}
                            className="border border-gray-300 rounded-lg px-2 py-1 text-[11px] font-bold bg-white"
                          >
                            {[
                              "Pending",
                              "Packed",
                              "Shipped",
                              "Delivered",
                              "Cancelled",
                            ].map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap space-x-1.5">
                          <button
                            type="button"
                            onClick={() => copyShippingLabel(order)}
                            title="Copy shipping label"
                            className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:border-[#24007a]"
                          >
                            {copiedId === order.orderId ? (
                              <Check className="w-3.5 h-3.5 text-green-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setModalTitle(`Delivery Order ${order.orderId}`);
                              setModalData(order);
                            }}
                            title="View details"
                            className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:border-[#24007a]"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  {componentOrders.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-gray-400">
                        No component orders yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PCB ORDERS TAB */}
        {activeTab === "pcb" && (
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Order ID</th>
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
                        o.orderId.toLowerCase().includes(q) ||
                        o.customerName.toLowerCase().includes(q) ||
                        o.gerberFileName.toLowerCase().includes(q)
                    )
                    .map((order) => (
                      <tr key={order.orderId} className="hover:bg-gray-50">
                        <td className="py-3 px-4 font-mono font-bold text-[#24007a]">
                          {order.orderId}
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-bold text-gray-900">
                            {order.customerName}
                          </p>
                          <p className="text-[10px] text-gray-500">
                            {order.customerPhone}
                          </p>
                        </td>
                        <td className="py-3 px-4 truncate max-w-[150px]">
                          {order.gerberFileName}
                        </td>
                        <td className="py-3 px-4">
                          {order.layers}-Layer • {order.lengthMm}×{order.widthMm}
                          mm • {order.quantity} pcs
                        </td>
                        <td className="py-3 px-4 font-black">
                          ₹{order.totalPrice.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={order.status}
                            onChange={(e) =>
                              updatePcbStatus(
                                order.orderId,
                                e.target.value as PCBOrderRecord["status"]
                              )
                            }
                            className="border border-gray-300 rounded-lg px-2 py-1 text-[11px] font-bold bg-white"
                          >
                            {[
                              "Pending",
                              "In Review",
                              "In Fabrication",
                              "Quality Check",
                              "Shipped",
                              "Delivered",
                            ].map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => {
                              setModalTitle(`PCB Order ${order.orderId}`);
                              setModalData(order);
                            }}
                            className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:border-[#24007a]"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deletePcbOrder(order.orderId)}
                            className="p-1.5 rounded-lg border border-gray-200 text-red-500 hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  {pcbOrders.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-gray-400">
                        No PCB orders received yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3D PRINTS TAB */}
        {activeTab === "3d" && (
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Order ID</th>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">3D File</th>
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
                        o.orderId.toLowerCase().includes(q) ||
                        o.customerName.toLowerCase().includes(q) ||
                        o.fileName.toLowerCase().includes(q)
                    )
                    .map((order) => (
                      <tr key={order.orderId} className="hover:bg-gray-50">
                        <td className="py-3 px-4 font-mono font-bold text-[#24007a]">
                          {order.orderId}
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-bold text-gray-900">
                            {order.customerName}
                          </p>
                          <p className="text-[10px] text-gray-500">
                            {order.customerPhone}
                          </p>
                        </td>
                        <td className="py-3 px-4 truncate max-w-[150px]">
                          {order.fileName}
                        </td>
                        <td className="py-3 px-4">
                          {order.material} ({order.color}) • Qty: {order.quantity}
                        </td>
                        <td className="py-3 px-4 font-black">
                          ₹{order.totalPrice.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={order.status}
                            onChange={(e) =>
                              update3DStatus(
                                order.orderId,
                                e.target.value as Print3DOrderRecord["status"]
                              )
                            }
                            className="border border-gray-300 rounded-lg px-2 py-1 text-[11px] font-bold bg-white"
                          >
                            {[
                              "Pending",
                              "In Review",
                              "Printing",
                              "Quality Check",
                              "Shipped",
                              "Delivered",
                            ].map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => {
                              setModalTitle(`3D Print Order ${order.orderId}`);
                              setModalData(order);
                            }}
                            className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:border-[#24007a]"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => delete3DOrder(order.orderId)}
                            className="p-1.5 rounded-lg border border-gray-200 text-red-500 hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  {print3DOrders.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-gray-400">
                        No 3D print orders received yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* BATTERY QUOTES TAB */}
        {activeTab === "battery" && (
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Request ID</th>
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
                        o.requestId.toLowerCase().includes(q) ||
                        o.fullName.toLowerCase().includes(q) ||
                        o.batteryChemistry.toLowerCase().includes(q)
                    )
                    .map((req) => (
                      <tr key={req.requestId} className="hover:bg-gray-50">
                        <td className="py-3 px-4 font-mono font-bold text-[#24007a]">
                          {req.requestId}
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-bold text-gray-900">{req.fullName}</p>
                          <p className="text-[10px] text-gray-500">
                            {req.contactNumber}
                          </p>
                        </td>
                        <td className="py-3 px-4">
                          {req.batteryChemistry} • {req.nominalVoltage}V •{" "}
                          {req.maxCapacityMah}mAh
                        </td>
                        <td className="py-3 px-4 font-bold">{req.needBms}</td>
                        <td className="py-3 px-4">{req.quantity}</td>
                        <td className="py-3 px-4">
                          <select
                            value={req.status}
                            onChange={(e) =>
                              updateBatteryStatus(
                                req.requestId,
                                e.target.value as CustomBatteryRequest["status"]
                              )
                            }
                            className="border border-gray-300 rounded-lg px-2 py-1 text-[11px] font-bold bg-white"
                          >
                            {[
                              "Pending Review",
                              "Quoted",
                              "Confirmed",
                              "In Assembly",
                              "Shipped",
                            ].map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => {
                              setModalTitle(`Battery Quote ${req.requestId}`);
                              setModalData(req);
                            }}
                            className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:border-[#24007a]"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteBatteryOrder(req.requestId)}
                            className="p-1.5 rounded-lg border border-gray-200 text-red-500 hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  {batteryOrders.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-gray-400">
                        No custom battery requests received yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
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
                      ₹{p.price.toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* DETAILS MODAL */}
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
