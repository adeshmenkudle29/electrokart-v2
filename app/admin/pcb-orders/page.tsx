"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Eye,
  Trash2,
  X,
  FileCode2,
  Package,
  Clock,
  CheckCircle2,
  IndianRupee,
  ArrowLeft,
} from "lucide-react";
import type { PCBOrderRecord } from "@/app/pcb-manufacturing/page";

const STATUS_OPTIONS: PCBOrderRecord["status"][] = [
  "Pending",
  "In Review",
  "In Fabrication",
  "Quality Check",
  "Shipped",
  "Delivered",
];

const STATUS_STYLES: Record<PCBOrderRecord["status"], string> = {
  Pending: "bg-amber-100 text-amber-800 border-amber-200",
  "In Review": "bg-blue-100 text-blue-800 border-blue-200",
  "In Fabrication": "bg-purple-100 text-purple-800 border-purple-200",
  "Quality Check": "bg-indigo-100 text-indigo-800 border-indigo-200",
  Shipped: "bg-cyan-100 text-cyan-800 border-cyan-200",
  Delivered: "bg-green-100 text-green-800 border-green-200",
};

export default function AdminPCBOrdersPage() {
  const [orders, setOrders] = useState<PCBOrderRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedOrder, setSelectedOrder] = useState<PCBOrderRecord | null>(
    null
  );

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("electrokart_pcb_orders") || "[]"
      );
      setOrders(Array.isArray(saved) ? saved : []);
    } catch (_) {
      setOrders([]);
    }
  }, []);

  const updateOrderStatus = (
    orderId: string,
    newStatus: PCBOrderRecord["status"]
  ) => {
    const updated = orders.map((o) =>
      o.orderId === orderId ? { ...o, status: newStatus } : o
    );
    setOrders(updated);
    localStorage.setItem("electrokart_pcb_orders", JSON.stringify(updated));
    if (selectedOrder?.orderId === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  const deleteOrder = (orderId: string) => {
    if (!confirm(`Delete PCB order ${orderId}?`)) return;
    const updated = orders.filter((o) => o.orderId !== orderId);
    setOrders(updated);
    localStorage.setItem("electrokart_pcb_orders", JSON.stringify(updated));
  };

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = statusFilter === "All" || o.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      o.orderId.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.customerEmail.toLowerCase().includes(q) ||
      o.gerberFileName.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalPrice, 0);
  const pendingCount = orders.filter((o) => o.status === "Pending").length;
  const inFabCount = orders.filter(
    (o) => o.status === "In Fabrication" || o.status === "Quality Check"
  ).length;
  const deliveredCount = orders.filter(
    (o) => o.status === "Shipped" || o.status === "Delivered"
  ).length;

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans py-8 px-4 sm:px-8">
      <div className="max-w-[1400px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Link
              href="/pcb-manufacturing"
              className="text-xs font-bold text-[#24007a] hover:text-[#ff6600] flex items-center gap-1 mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to PCB Configurator
            </Link>
            <h1 className="text-2xl font-black text-gray-900">
              Admin — PCB Manufacturing Orders
            </h1>
            <p className="text-xs text-gray-500">
              Track all received PCB orders, Gerber files, specs, and live
              production status.
            </p>
          </div>
          <Link
            href="/admin/products"
            className="bg-white border border-gray-300 text-gray-700 hover:border-[#24007a] text-xs font-bold px-4 py-2.5 rounded-xl transition self-start"
          >
            Manage Store Products
          </Link>
        </div>

        {/* Summary Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={<Package className="w-5 h-5 text-[#24007a]" />}
            label="Total PCB Orders"
            value={String(orders.length)}
            sub={`${inFabCount} in fabrication`}
          />
          <StatCard
            icon={<Clock className="w-5 h-5 text-amber-600" />}
            label="Pending Review"
            value={String(pendingCount)}
            sub="Awaiting Gerber check"
          />
          <StatCard
            icon={<CheckCircle2 className="w-5 h-5 text-green-600" />}
            label="Shipped / Delivered"
            value={String(deliveredCount)}
            sub="Completed orders"
          />
          <StatCard
            icon={<IndianRupee className="w-5 h-5 text-[#ff6600]" />}
            label="Total PCB Revenue"
            value={`₹${totalRevenue.toLocaleString("en-IN")}`}
            sub="All received orders"
          />
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search order ID, customer, or Gerber file..."
              className="w-full border border-gray-300 rounded-lg pl-9 pr-3 py-2 text-xs outline-none focus:border-[#24007a]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", ...STATUS_OPTIONS].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition ${
                  statusFilter === status
                    ? "bg-[#24007a] text-white border-[#24007a]"
                    : "bg-white text-gray-600 border-gray-200 hover:border-[#24007a]"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase text-[10px]">
                <tr>
                  <th className="py-3 px-4">Order ID / Date</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Gerber File</th>
                  <th className="py-3 px-4">Key Specs</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-12 text-center text-gray-400 font-semibold"
                    >
                      No PCB orders received yet. Place a test order from{" "}
                      <Link
                        href="/pcb-manufacturing"
                        className="text-[#ff6600] underline"
                      >
                        /pcb-manufacturing
                      </Link>
                      .
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.orderId} className="hover:bg-gray-50/60">
                      <td className="py-3.5 px-4">
                        <p className="font-mono font-bold text-[#24007a]">
                          {order.orderId}
                        </p>
                        <p className="text-[10px] text-gray-400">
                          {order.createdAt}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-gray-900">
                          {order.customerName}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          {order.customerPhone} • {order.customerEmail}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5 text-gray-700 font-medium">
                          <FileCode2 className="w-3.5 h-3.5 text-[#24007a]" />
                          <span className="truncate max-w-[140px]">
                            {order.gerberFileName}
                          </span>
                        </div>
                        <span className="text-[10px] text-gray-400">
                          {order.gerberFileSize}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[11px] text-gray-700">
                        <p className="font-semibold">
                          {order.layers}-Layer • {order.lengthMm}×
                          {order.widthMm}mm
                        </p>
                        <p className="text-gray-500">
                          {order.quantity} pcs • {order.pcbColor} •{" "}
                          {order.thickness}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 font-black text-gray-900">
                        ₹{order.totalPrice.toLocaleString("en-IN")}
                      </td>
                      <td className="py-3.5 px-4">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(
                              order.orderId,
                              e.target.value as PCBOrderRecord["status"]
                            )
                          }
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border outline-none cursor-pointer ${
                            STATUS_STYLES[order.status]
                          }`}
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedOrder(order)}
                            className="p-1.5 rounded-lg border border-gray-200 text-gray-600 hover:border-[#24007a] hover:text-[#24007a]"
                            title="View Full Specifications"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteOrder(order.orderId)}
                            className="p-1.5 rounded-lg border border-gray-200 text-red-500 hover:border-red-400 hover:bg-red-50"
                            title="Delete Order"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Order Specification Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-gray-200">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-4">
              <div>
                <h2 className="text-base font-black text-gray-900">
                  Order Specifications —{" "}
                  <span className="font-mono text-[#24007a]">
                    {selectedOrder.orderId}
                  </span>
                </h2>
                <p className="text-xs text-gray-500">
                  {selectedOrder.customerName} • {selectedOrder.customerEmail} •{" "}
                  {selectedOrder.customerPhone}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <SpecItem label="Gerber File" value={selectedOrder.gerberFileName} />
              <SpecItem label="Base Material" value={selectedOrder.baseMaterial} />
              <SpecItem label="Layers" value={selectedOrder.layers} />
              <SpecItem
                label="Dimensions"
                value={`${selectedOrder.lengthMm} × ${selectedOrder.widthMm} mm`}
              />
              <SpecItem label="Quantity" value={`${selectedOrder.quantity} pcs`} />
              <SpecItem label="Product Type" value={selectedOrder.productType} />
              <SpecItem
                label="Outer Edge Rounding"
                value={selectedOrder.outerEdgeRounding}
              />
              <SpecItem
                label="Different Design"
                value={String(selectedOrder.differentDesign)}
              />
              <SpecItem
                label="Delivery Format"
                value={selectedOrder.deliveryFormat}
              />
              <SpecItem label="Thickness" value={selectedOrder.thickness} />
              <SpecItem label="PCB Color" value={selectedOrder.pcbColor} />
              <SpecItem label="Material Type" value={selectedOrder.materialType} />
              <SpecItem label="Silkscreen" value={selectedOrder.silkscreen} />
              <SpecItem
                label="Surface Finish"
                value={selectedOrder.surfaceFinish}
              />
              <SpecItem
                label="Copper Weight"
                value={selectedOrder.outerCopperWeight}
              />
              <SpecItem label="Via Covering" value={selectedOrder.viaCovering} />
              <SpecItem
                label="Min Track/Spacing"
                value={selectedOrder.minTrackSpacing}
              />
              <SpecItem label="Min Hole Size" value={selectedOrder.minHoleSize} />
              <SpecItem
                label="Electrical Test"
                value={selectedOrder.electricalTest}
              />
              <SpecItem label="Gold Fingers" value={selectedOrder.goldFingers} />
              <SpecItem
                label="Castellated Holes"
                value={selectedOrder.castellatedHoles}
              />
              <SpecItem
                label="Appearance Quality"
                value={selectedOrder.appearanceQuality}
              />
              <SpecItem
                label="Total Amount"
                value={`₹${selectedOrder.totalPrice.toLocaleString("en-IN")}`}
              />
            </div>

            {selectedOrder.remark && (
              <div className="mt-4 bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs">
                <p className="font-bold text-gray-700 mb-1">Customer Remark:</p>
                <p className="text-gray-600">{selectedOrder.remark}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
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

function SpecItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 border border-gray-100 rounded-lg p-2.5">
      <p className="text-[10px] text-gray-400 font-bold uppercase">{label}</p>
      <p className="text-gray-900 font-semibold mt-0.5 break-words">{value}</p>
    </div>
  );
}