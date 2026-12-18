"use client";
import {
  saveComponentOrder,
  type ComponentOrderRecord,
} from "@/lib/orders";


import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  Edit3,
  Plus,
  ShieldCheck,
  CheckCircle2,
  Download,
  ShoppingBag,
  Lock,
  ArrowLeft,
  CreditCard,
  Info,
} from "lucide-react";
import { useShop } from "@/context/ShopContext";

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface SavedAddress {
  id: string;
  firstName: string;
  lastName: string;
  companyName?: string;
  email: string;
  gst?: string;
  streetAddress: string;
  streetAddress2: string;
  state: string;
  city: string;
  postcode: string;
  phone: string;
}

interface ShippingOption {
  id: string;
  name: string;
  eta: string;
  price: number;
}

interface ConfirmedOrder {
  orderNumber: string;
  paymentId: string;
  date: string;
  customer: SavedAddress;
  shippingMethod: ShippingOption;
  items: {
    id: string;
    sku: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  subtotal: number;
  shippingCost: number;
  grandTotal: number;
  paymentPlan: "full" | "partial_25";
  amountPaidNow: number;
  balanceDueOnDelivery: number;
  pointsEarned: number;
  paymentMethodLabel: string;
}

const SHIPPING_METHODS: ShippingOption[] = [
  {
    id: "bluedart",
    name: "Bluedart Air",
    eta: "Delivery in 3 to 5 working days",
    price: 149,
  },
  {
    id: "standard",
    name: "Standard Shipping",
    eta: "Delivery in 5 to 7 working days",
    price: 0,
  },
  {
    id: "delhivery",
    name: "Delhivery",
    eta: "Delivery in 5 to 8 working days",
    price: 0,
  },
];

const INDIAN_STATES = [
  "Maharashtra",
  "Karnataka",
  "Delhi",
  "Tamil Nadu",
  "Telangana",
  "Gujarat",
  "Uttar Pradesh",
  "West Bengal",
  "Rajasthan",
  "Kerala",
  "Madhya Pradesh",
  "Punjab",
  "Haryana",
  "Bihar",
  "Odisha",
];

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart } = useShop();

  // 1. Auth / Login Gate State
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [loginName, setLoginName] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // 2. Addresses State
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>("");
  const [isEditingAddress, setIsEditingAddress] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Address Form Fields
  const [formData, setFormData] = useState<Omit<SavedAddress, "id">>({
    firstName: "",
    lastName: "",
    companyName: "",
    email: "",
    gst: "",
    streetAddress: "",
    streetAddress2: "",
    state: "Maharashtra",
    city: "",
    postcode: "",
    phone: "",
  });

  // 3. Shipping, Payment Plan & Billing Summary State
  const [selectedShippingId, setSelectedShippingId] = useState<string>("standard");
  const [paymentPlan, setPaymentPlan] = useState<"full" | "partial_25">("full");
  const [summaryOpen, setSummaryOpen] = useState<boolean>(true);
  const [agreedTerms, setAgreedTerms] = useState<boolean>(true);
  const [whatsappUpdates, setWhatsappUpdates] = useState<boolean>(false);

  // 4. Official Razorpay Processing State
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // 5. Confirmed Order & Invoice State
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  // Load user & saved addresses from localStorage
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("electrokart_user");
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setFormData((prev) => ({
          ...prev,
          firstName: parsedUser.name?.split(" ")[0] || "",
          lastName: parsedUser.name?.split(" ").slice(1).join(" ") || "",
          email: parsedUser.email || "",
        }));
      }

      const savedAddrList = localStorage.getItem("electrokart_addresses");
      if (savedAddrList) {
        const parsedList: SavedAddress[] = JSON.parse(savedAddrList);
        if (parsedList.length > 0) {
          setAddresses(parsedList);
          setSelectedAddressId(parsedList[0].id);
          setIsEditingAddress(false);
        } else {
          setIsEditingAddress(true);
        }
      } else {
        setIsEditingAddress(true);
      }
    } catch (_) {
      setIsEditingAddress(true);
    }
    setAuthChecked(true);
  }, []);

  // Load official Razorpay checkout.js SDK
  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existingScript) return;

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const handleQuickLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim()) return;
    const displayName =
      loginName.trim() ||
      loginEmail
        .split("@")[0]
        .replace(/[^a-zA-Z ]/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase());

    const userObj = { name: displayName, email: loginEmail.trim() };
    localStorage.setItem("electrokart_user", JSON.stringify(userObj));
    setUser(userObj);
    setFormData((prev) => ({
      ...prev,
      firstName: prev.firstName || displayName.split(" ")[0] || "",
      lastName: prev.lastName || displayName.split(" ").slice(1).join(" ") || "",
      email: loginEmail.trim(),
    }));
  };

  const handleOpenAddAddress = () => {
    setEditingId(null);
    setFormData({
      firstName: user?.name?.split(" ")[0] || "",
      lastName: user?.name?.split(" ").slice(1).join(" ") || "",
      companyName: "",
      email: user?.email || "",
      gst: "",
      streetAddress: "",
      streetAddress2: "",
      state: "Maharashtra",
      city: "",
      postcode: "",
      phone: "",
    });
    setIsEditingAddress(true);
  };

  const handleOpenEditAddress = (addr: SavedAddress) => {
    setEditingId(addr.id);
    setFormData({
      firstName: addr.firstName,
      lastName: addr.lastName,
      companyName: addr.companyName || "",
      email: addr.email,
      gst: addr.gst || "",
      streetAddress: addr.streetAddress,
      streetAddress2: addr.streetAddress2,
      state: addr.state,
      city: addr.city,
      postcode: addr.postcode,
      phone: addr.phone,
    });
    setIsEditingAddress(true);
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    let updatedList: SavedAddress[];

    if (editingId) {
      updatedList = addresses.map((item) =>
        item.id === editingId ? { ...formData, id: editingId } : item
      );
      setSelectedAddressId(editingId);
    } else {
      const newId = `addr-${Date.now()}`;
      const newAddr: SavedAddress = { ...formData, id: newId };
      updatedList = [...addresses, newAddr];
      setSelectedAddressId(newId);
    }

    setAddresses(updatedList);
    localStorage.setItem("electrokart_addresses", JSON.stringify(updatedList));
    setIsEditingAddress(false);
    setEditingId(null);
  };

  const selectedAddress = addresses.find((a) => a.id === selectedAddressId) || null;
  const selectedShipping =
    SHIPPING_METHODS.find((s) => s.id === selectedShippingId) || SHIPPING_METHODS[1];

  const shippingCharge = selectedShipping.price;
  const grandTotal = cartSubtotal + shippingCharge;

  // 25% Advance vs 100% Full Payment Calculations
  const advanceAmount = Number((grandTotal * 0.25).toFixed(2));
  const payableNow = paymentPlan === "partial_25" ? advanceAmount : grandTotal;
  const balanceDueOnDelivery =
    paymentPlan === "partial_25"
      ? Number((grandTotal - advanceAmount).toFixed(2))
      : 0;

  const pointsEarned = Math.floor(grandTotal / 100);

  // Finalize Order & Save to Order History
    // Finalize Order & Save to Order History + Supabase Admin Orders
  const finalizeOrder = (paymentId: string, methodLabel: string) => {
    if (!selectedAddress) return;

    const orderNumber = `EK-${Math.floor(100000 + Math.random() * 900000)}`;
    const dateStr = new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    const orderRecord: ConfirmedOrder = {
      orderNumber,
      paymentId,
      date: dateStr,
      customer: selectedAddress,
      shippingMethod: selectedShipping,
      items: cart.map((item) => ({
        id: item.id,
        sku: item.sku,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      subtotal: cartSubtotal,
      shippingCost: shippingCharge,
      grandTotal,
      paymentPlan,
      amountPaidNow: payableNow,
      balanceDueOnDelivery,
      pointsEarned,
      paymentMethodLabel: methodLabel,
    };

    try {
      const existingOrders = JSON.parse(
        localStorage.getItem("electrokart_orders") || "[]"
      );
      localStorage.setItem(
        "electrokart_orders",
        JSON.stringify([orderRecord, ...existingOrders])
      );
    } catch (_) {}

    const adminRecord: ComponentOrderRecord = {
      orderId: orderNumber,
      createdAt: dateStr,
      status: "Pending",
      paymentMethod:
        paymentPlan === "partial_25"
          ? "25% Advance + 75% COD"
          : "Razorpay Full",
      subtotal: cartSubtotal,
      shippingFee: shippingCharge,
      totalAmount: grandTotal,
      advancePaid: payableNow,
      balanceDue: balanceDueOnDelivery,
      customerName:
        `${selectedAddress.firstName} ${selectedAddress.lastName}`.trim(),
      customerPhone: selectedAddress.phone,
      alternatePhone: "",
      customerEmail: selectedAddress.email,
      addressLine1: selectedAddress.streetAddress,
      addressLine2: selectedAddress.streetAddress2 || "",
      landmark: selectedAddress.companyName || "",
      city: selectedAddress.city,
      district: "",
      state: selectedAddress.state,
      pincode: selectedAddress.postcode,
      gstNumber: selectedAddress.gst || "",
      deliveryNotes: `Ref: ${paymentId} • Courier: ${selectedShipping.name} (${methodLabel})${
        whatsappUpdates ? " • WhatsApp Updates: Yes" : ""
      }`,
      items: cart.map((item) => ({
        id: item.id,
        sku: item.sku,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image_url: item.image_url,
      })),
    };

    void saveComponentOrder(adminRecord);

    setConfirmedOrder(orderRecord);
    setIsProcessing(false);
    clearCart();
  };


  // Trigger Official Razorpay Gateway Window with payableNow (25% or 100%)
  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      alert("Please select or save a Billing Address first.");
      setIsEditingAddress(true);
      return;
    }
    if (!agreedTerms) {
      alert("Please agree to the website Terms of Conditions.");
      return;
    }
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }
    if (!window.Razorpay) {
      alert("Razorpay Checkout SDK is still loading. Please try again in a second.");
      return;
    }

    setIsProcessing(true);

    try {
      const res = await fetch("/api/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: payableNow }),
      });

      const orderData = await res.json();

      if (!res.ok || !orderData.orderId) {
        alert(
          orderData.error ||
            "Unable to initialize Razorpay. Check NEXT_PUBLIC_RAZORPAY_KEY_ID & RAZORPAY_KEY_SECRET in .env.local."
        );
        setIsProcessing(false);
        return;
      }

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "ELECTROKART.IN",
        description:
          paymentPlan === "partial_25"
            ? "25% Advance Order Confirmation (75% COD)"
            : "Full Payment - Electronics & IoT Components",
        order_id: orderData.orderId,
        prefill: {
          name: `${selectedAddress.firstName} ${selectedAddress.lastName}`,
          email: selectedAddress.email,
          contact: selectedAddress.phone,
        },
        notes: {
          payment_plan:
            paymentPlan === "partial_25" ? "25% Advance + 75% COD" : "100% Prepaid",
          shipping_method: selectedShipping.name,
          city: selectedAddress.city,
        },
        theme: {
          color: "#24007a",
        },
        handler: function (response: any) {
          finalizeOrder(
            response.razorpay_payment_id,
            paymentPlan === "partial_25"
              ? "Razorpay (25% Advance Paid + 75% COD)"
              : "Razorpay (100% Prepaid)"
          );
        },
        modal: {
          ondismiss: function () {
            setIsProcessing(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (response: any) {
        alert(
          `Payment Failed: ${
            response?.error?.description || "Transaction declined."
          }`
        );
        setIsProcessing(false);
      });
      rzp.open();
    } catch (_) {
      alert("Network error while connecting to Razorpay payment gateway.");
      setIsProcessing(false);
    }
  };

  // Print / Save Tax Invoice as PDF
  const handleDownloadBill = () => {
    window.print();
  };

  if (!authChecked) return null;

  // ============================================================================
  // VIEW A: ORDER CONFIRMED & DOWNLOADABLE GST INVOICE
  // ============================================================================
  if (confirmedOrder) {
    return (
      <div className="min-h-screen bg-[#f8f9fa] py-10 px-4 sm:px-8 font-sans">
        <div className="max-w-3xl mx-auto">
          {/* Confirmation Banner */}
          <div className="bg-white border border-green-200 rounded-2xl p-6 sm:p-8 shadow-sm text-center mb-6 print:hidden">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h1 className="text-2xl font-black text-gray-900">
              Your Order is Confirmed!
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Thank you,{" "}
              <span className="font-bold text-gray-900">
                {confirmedOrder.customer.firstName}{" "}
                {confirmedOrder.customer.lastName}
              </span>
              .{" "}
              {confirmedOrder.paymentPlan === "partial_25" ? (
                <>
                  Your 25% advance of{" "}
                  <strong className="text-green-700">
                    ₹{confirmedOrder.amountPaidNow.toFixed(2)}
                  </strong>{" "}
                  is verified. Please pay the remaining 75% balance of{" "}
                  <strong className="text-amber-700">
                    ₹{confirmedOrder.balanceDueOnDelivery.toFixed(2)}
                  </strong>{" "}
                  at the time of delivery.
                </>
              ) : (
                <>
                  Your full payment of{" "}
                  <strong className="text-green-700">
                    ₹{confirmedOrder.amountPaidNow.toFixed(2)}
                  </strong>{" "}
                  was received via Razorpay and your components are being packed.
                </>
              )}
            </p>
            <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-3 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-xs">
              <span>
                Order ID:{" "}
                <strong className="font-mono text-[#24007a]">
                  {confirmedOrder.orderNumber}
                </strong>
              </span>
              <span className="text-gray-300">|</span>
              <span>
                Razorpay Payment ID:{" "}
                <strong className="font-mono text-green-700">
                  {confirmedOrder.paymentId}
                </strong>
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleDownloadBill}
                className="bg-[#24007a] hover:bg-[#1a0059] text-white text-xs font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download Tax Invoice / Bill (PDF)</span>
              </button>

              <Link
                href="/shop"
                className="bg-[#ff6600] hover:bg-[#e65c00] text-white text-xs font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Continue Shopping</span>
              </Link>
            </div>
          </div>

          {/* Printable Tax Invoice / Bill */}
          <div
            id="printable-invoice"
            className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start border-b border-gray-200 pb-6 gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#24007a] flex items-center justify-center text-[#ff6600] font-black">
                    ⚡
                  </div>
                  <span className="text-xl font-black text-[#ff6600]">
                    ELECTRO<span className="text-[#24007a]">KART</span>.IN
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  GSTIN: 27AABCE4419M1Z5 • Support: 1800 266 6123
                </p>
                <p className="text-xs text-gray-500">
                  Pune, Maharashtra, India - 411001
                </p>
              </div>

              <div className="sm:text-right">
                <span
                  className={`inline-block text-[10px] font-black uppercase px-2.5 py-1 rounded ${
                    confirmedOrder.paymentPlan === "partial_25"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {confirmedOrder.paymentPlan === "partial_25"
                    ? "25% ADVANCE PAID • 75% COD"
                    : "PAID IN FULL • TAX INVOICE"}
                </span>
                <p className="text-xs font-bold text-gray-900 mt-2">
                  Invoice #: INV-{confirmedOrder.orderNumber}
                </p>
                <p className="text-xs text-gray-500">
                  Date: {confirmedOrder.date}
                </p>
                <p className="text-xs text-gray-500">
                  Payment Ref: {confirmedOrder.paymentId}
                </p>
              </div>
            </div>

            {/* Billed To & Shipping Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-gray-200 text-xs">
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Billed & Shipped To
                </p>
                <p className="font-bold text-gray-900 text-sm">
                  {confirmedOrder.customer.firstName}{" "}
                  {confirmedOrder.customer.lastName}
                </p>
                {confirmedOrder.customer.companyName && (
                  <p className="text-gray-700 font-semibold">
                    {confirmedOrder.customer.companyName}
                  </p>
                )}
                <p className="text-gray-600 mt-0.5">
                  {confirmedOrder.customer.streetAddress},{" "}
                  {confirmedOrder.customer.streetAddress2}
                </p>
                <p className="text-gray-600">
                  {confirmedOrder.customer.city},{" "}
                  {confirmedOrder.customer.state} -{" "}
                  {confirmedOrder.customer.postcode}
                </p>
                <p className="text-gray-600 mt-1">
                  Phone: +91 {confirmedOrder.customer.phone} • Email:{" "}
                  {confirmedOrder.customer.email}
                </p>
                {confirmedOrder.customer.gst && (
                  <p className="text-gray-800 font-semibold mt-0.5">
                    Customer GSTIN: {confirmedOrder.customer.gst}
                  </p>
                )}
              </div>

              <div className="sm:text-right">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Delivery & Payment Info
                </p>
                <p className="font-bold text-gray-900">
                  Courier: {confirmedOrder.shippingMethod.name}
                </p>
                <p className="text-gray-600">
                  {confirmedOrder.shippingMethod.eta}
                </p>
                <p className="text-gray-600 mt-2">
                  Mode:{" "}
                  <span className="font-semibold text-gray-900">
                    {confirmedOrder.paymentMethodLabel}
                  </span>
                </p>
                <p className="text-[#24007a] font-bold mt-1">
                  Reward Points Earned: +{confirmedOrder.pointsEarned} pts
                </p>
              </div>
            </div>

            {/* Itemized Components Table */}
            <div className="py-6 overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500 uppercase text-[10px]">
                    <th className="py-2.5 pr-3">#</th>
                    <th className="py-2.5 pr-3">Component / SKU</th>
                    <th className="py-2.5 text-center">Qty</th>
                    <th className="py-2.5 text-right">Unit Price</th>
                    <th className="py-2.5 text-right">Total (Incl. GST)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {confirmedOrder.items.map((item, idx) => (
                    <tr key={item.id}>
                      <td className="py-3 pr-3 text-gray-500">{idx + 1}</td>
                      <td className="py-3 pr-3">
                        <p className="font-bold text-gray-900">{item.name}</p>
                        <p className="text-[10px] font-mono text-gray-400">
                          SKU: {item.sku}
                        </p>
                      </td>
                      <td className="py-3 text-center font-semibold">
                        {item.quantity}
                      </td>
                      <td className="py-3 text-right">
                        ₹{item.price.toFixed(2)}
                      </td>
                      <td className="py-3 text-right font-bold text-gray-900">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals Breakdown */}
            <div className="border-t border-gray-200 pt-4 flex justify-end">
              <div className="w-full sm:w-80 space-y-2 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Components Subtotal:</span>
                  <span className="font-semibold text-gray-900">
                    ₹{confirmedOrder.subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>{confirmedOrder.shippingMethod.name}:</span>
                  <span className="font-semibold text-gray-900">
                    ₹{confirmedOrder.shippingCost.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-500 text-[11px]">
                  <span>Included GST (18%):</span>
                  <span>
                    ₹
                    {(
                      confirmedOrder.grandTotal -
                      confirmedOrder.grandTotal / 1.18
                    ).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-gray-900 border-t border-gray-200 pt-2">
                  <span>Order Grand Total:</span>
                  <span>₹{confirmedOrder.grandTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-green-600 pt-1">
                  <span>
                    Amount Paid Online (
                    {confirmedOrder.paymentPlan === "partial_25" ? "25%" : "100%"}
                    ):
                  </span>
                  <span>₹{confirmedOrder.amountPaidNow.toFixed(2)}</span>
                </div>
                {confirmedOrder.balanceDueOnDelivery > 0 && (
                  <div className="flex justify-between text-sm font-black text-amber-600 bg-amber-50 px-2.5 py-1.5 rounded-lg border border-amber-200">
                    <span>Balance Payable on Delivery (75%):</span>
                    <span>₹{confirmedOrder.balanceDueOnDelivery.toFixed(2)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // VIEW B: LOGIN REQUIRED BEFORE CHECKOUT
  // ============================================================================
  if (!user) {
    return (
      <div className="min-h-[80vh] bg-[#f8f9fa] flex items-center justify-center px-4 py-12 font-sans">
        <div className="max-w-md w-full bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#24007a] flex items-center justify-center mb-4">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-black text-gray-900">
            Sign in to Complete Checkout
          </h1>
          <p className="text-xs text-gray-500 mt-1 mb-6">
            Please log in to access your saved delivery addresses, reward
            points, and GST billing details.
          </p>

          <form onSubmit={handleQuickLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Full Name*
              </label>
              <input
                type="text"
                required
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                placeholder="e.g. Adesh Menkudle"
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-xs outline-none focus:border-[#24007a]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Email Address*
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-xs outline-none focus:border-[#24007a]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Password*
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-xs outline-none focus:border-[#24007a]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#24007a] hover:bg-[#ff6600] text-white text-xs font-bold py-3 rounded-xl transition"
            >
              Continue to Checkout
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
            <Link
              href="/shop"
              className="hover:text-[#ff6600] flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop
            </Link>
            <span>Cart Items: {cart.length}</span>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // VIEW C: MAIN CHECKOUT PAGE
  // ============================================================================
  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans pb-16">
      {/* Circuit Banner Header */}
      <div className="bg-gradient-to-r from-[#eef2f7] via-[#f5f7fa] to-[#e9edf5] border-b border-gray-200 py-5 px-6 sm:px-10">
        <div className="max-w-[1240px] mx-auto">
          <h1 className="text-xl font-black text-gray-900">Checkout</h1>
          <div className="text-[11px] text-gray-500 mt-0.5 flex items-center gap-1.5">
            <Link href="/" className="hover:text-[#ff6600]">
              Home
            </Link>
            <span>→</span>
            <span className="font-semibold text-gray-800">Checkout</span>
          </div>
        </div>
      </div>

      {/* Main Two-Column Checkout Grid */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 pt-7">
        {cart.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center">
            <p className="text-base font-bold text-gray-800">
              Your shopping cart is currently empty.
            </p>
            <Link
              href="/shop"
              className="mt-4 inline-block bg-[#24007a] text-white text-xs font-bold px-6 py-3 rounded-xl hover:bg-[#ff6600] transition"
            >
              Browse Components
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* ================= LEFT COLUMN (7 COLS) ================= */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. BILLING ADDRESS CARD */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-black text-gray-900">
                    Billing Address
                  </h2>
                  {!isEditingAddress && addresses.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setIsEditingAddress(true)}
                      className="bg-[#24007a] hover:bg-[#1a0059] text-white text-xs font-bold px-4 py-2 rounded-lg transition"
                    >
                      Change Address
                    </button>
                  )}
                </div>

                {/* A. Compact View */}
                {!isEditingAddress && selectedAddress ? (
                  <div className="text-xs text-gray-600 leading-relaxed">
                    <p className="font-bold text-gray-900 text-sm">
                      {selectedAddress.firstName} {selectedAddress.lastName}
                    </p>
                    <p>
                      {selectedAddress.streetAddress},{" "}
                      {selectedAddress.streetAddress2}
                    </p>
                    <p>
                      {selectedAddress.city}, {selectedAddress.state}, IN -{" "}
                      {selectedAddress.postcode}
                    </p>
                    <p className="mt-1 text-gray-500">
                      Phone: {selectedAddress.phone} • {selectedAddress.email}
                    </p>
                  </div>
                ) : (
                  /* B. Saved Address Cards + Add/Edit Form */
                  <div className="space-y-5">
                    {addresses.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {addresses.map((addr) => {
                          const isSelected = addr.id === selectedAddressId;
                          return (
                            <div
                              key={addr.id}
                              onClick={() => {
                                setSelectedAddressId(addr.id);
                                setIsEditingAddress(false);
                              }}
                              className={`relative border-2 rounded-xl p-4 text-center cursor-pointer transition ${
                                isSelected
                                  ? "border-[#24007a] bg-purple-50/20"
                                  : "border-gray-200 hover:border-gray-300"
                              }`}
                            >
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleOpenEditAddress(addr);
                                }}
                                title="Edit Address"
                                className="absolute top-2.5 right-2.5 w-6 h-6 rounded border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:text-[#24007a] hover:border-[#24007a]"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>

                              <div className="w-4 h-4 rounded-full border-4 border-[#24007a] mx-auto mb-2" />

                              <p className="text-xs font-bold text-gray-900">
                                {addr.firstName} {addr.lastName}
                              </p>
                              <p className="text-[11px] text-gray-600 mt-1 line-clamp-2">
                                {addr.streetAddress}, {addr.city},{" "}
                                {addr.state === "Maharashtra"
                                  ? "MH"
                                  : addr.state}
                                , IN - {addr.postcode}
                              </p>
                            </div>
                          );
                        })}

                        <button
                          type="button"
                          onClick={handleOpenAddAddress}
                          className="border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center text-gray-500 hover:border-[#24007a] hover:text-[#24007a] transition min-h-[115px]"
                        >
                          <Plus className="w-5 h-5 mb-1" />
                          <span className="text-xs font-bold">
                            Add New Address
                          </span>
                        </button>
                      </div>
                    )}

                    {/* Address Form */}
                    <form
                      onSubmit={handleSaveAddress}
                      className="border border-gray-200 rounded-xl p-5 space-y-4 bg-white"
                    >
                      <h3 className="text-sm font-black text-gray-900">
                        {editingId ? "Edit Billing Address" : "Billing Address"}
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-bold text-gray-700 mb-1">
                            First Name<span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.firstName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                firstName: e.target.value,
                              })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#24007a]"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-gray-700 mb-1">
                            Last Name<span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.lastName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                lastName: e.target.value,
                              })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#24007a]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          Company Name
                        </label>
                        <input
                          type="text"
                          placeholder="Company Name"
                          value={formData.companyName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              companyName: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#24007a]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          Email<span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#24007a]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          GST
                        </label>
                        <input
                          type="text"
                          placeholder="ENTER GST NUMBER (OPTIONAL)"
                          value={formData.gst}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              gst: e.target.value.toUpperCase(),
                            })
                          }
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#24007a]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          Street Address<span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="House number and street name"
                          value={formData.streetAddress}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              streetAddress: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#24007a]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          Street Address 2<span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Apartment, suite, landmark, hostel, etc."
                          value={formData.streetAddress2}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              streetAddress2: e.target.value,
                            })
                          }
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#24007a]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-bold text-gray-700 mb-1">
                            State<span className="text-red-500">*</span>
                          </label>
                          <select
                            value={formData.state}
                            onChange={(e) =>
                              setFormData({ ...formData, state: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#24007a] bg-white"
                          >
                            {INDIAN_STATES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-gray-700 mb-1">
                            City<span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.city}
                            onChange={(e) =>
                              setFormData({ ...formData, city: e.target.value })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#24007a]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] font-bold text-gray-700 mb-1">
                            Postcode<span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={6}
                            value={formData.postcode}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                postcode: e.target.value,
                              })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#24007a]"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-gray-700 mb-1">
                            Phone<span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            required
                            maxLength={10}
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                phone: e.target.value,
                              })
                            }
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#24007a]"
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        {addresses.length > 0 ? (
                          <button
                            type="button"
                            onClick={() => {
                              setIsEditingAddress(false);
                              setEditingId(null);
                            }}
                            className="bg-[#24007a] text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-[#1a0059] transition"
                          >
                            ← Back
                          </button>
                        ) : (
                          <div />
                        )}

                        <button
                          type="submit"
                          className="bg-[#24007a] hover:bg-[#ff6600] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition"
                        >
                          Save Address
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>

              {/* 2. SHIPPING METHODS CARD */}
              {selectedAddress && !isEditingAddress && (
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs">
                  <h2 className="text-lg font-black text-gray-900 mb-4">
                    Shipping Methods
                  </h2>

                  <div className="space-y-3">
                    {SHIPPING_METHODS.map((method) => {
                      const active = method.id === selectedShippingId;
                      return (
                        <label
                          key={method.id}
                          onClick={() => setSelectedShippingId(method.id)}
                          className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition ${
                            active
                              ? "border-[#24007a] bg-purple-50/20"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center gap-3.5">
                            <div
                              className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                                active
                                  ? "border-[#24007a] bg-[#24007a]"
                                  : "border-gray-300 bg-white"
                              }`}
                            >
                              {active && (
                                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                              )}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-gray-900">
                                {method.name}
                              </p>
                              <p className="text-[11px] text-gray-500 mt-0.5">
                                {method.eta}
                              </p>
                            </div>
                          </div>

                          <span className="text-xs font-black text-green-600">
                            ₹{method.price.toFixed(2)}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 3. PAYMENT PLAN OPTION (100% FULL OR 25% ADVANCE + 75% ON DELIVERY) */}
              {selectedAddress && !isEditingAddress && (
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs">
                  <h2 className="text-lg font-black text-gray-900 mb-1">
                    Payment Schedule
                  </h2>
                  <p className="text-xs text-gray-500 mb-4">
                    Choose whether to pay the full amount now or pay 25% advance to confirm your order and 75% on delivery.
                  </p>

                  <div className="space-y-3">
                    {/* Option 1: Pay Full Amount (100%) */}
                    <label
                      onClick={() => setPaymentPlan("full")}
                      className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition ${
                        paymentPlan === "full"
                          ? "border-[#24007a] bg-purple-50/20"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-4 h-4 rounded-full flex items-center justify-center border shrink-0 ${
                            paymentPlan === "full"
                              ? "border-[#24007a] bg-[#24007a]"
                              : "border-gray-300 bg-white"
                          }`}
                        >
                          {paymentPlan === "full" && (
                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                          )}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-900">
                            Pay Full Amount Now (100% Prepaid)
                          </p>
                          <p className="text-[11px] text-gray-500 mt-0.5">
                            Zero cash handling on delivery • Priority dispatch
                          </p>
                        </div>
                      </div>

                      <span className="text-xs font-black text-green-600 shrink-0">
                        ₹{grandTotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </span>
                    </label>

                    {/* Option 2: Pay 25% Advance + 75% on Delivery */}
                    <label
                      onClick={() => setPaymentPlan("partial_25")}
                      className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition ${
                        paymentPlan === "partial_25"
                          ? "border-[#24007a] bg-purple-50/20"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-4 h-4 rounded-full flex items-center justify-center border shrink-0 ${
                            paymentPlan === "partial_25"
                              ? "border-[#24007a] bg-[#24007a]"
                              : "border-gray-300 bg-white"
                          }`}
                        >
                          {paymentPlan === "partial_25" && (
                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-xs font-bold text-gray-900">
                              Pay 25% Advance Now + 75% on Delivery
                            </p>
                            <span className="bg-orange-100 text-[#ff6600] text-[9px] font-black px-2 py-0.5 rounded uppercase">
                              Partial COD
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-500 mt-0.5">
                            Pay ₹{advanceAmount.toFixed(2)} online now to confirm order & ₹
                            {(grandTotal - advanceAmount).toFixed(2)} upon delivery
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="block text-xs font-black text-[#24007a]">
                          ₹{advanceAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                        </span>
                        <span className="block text-[10px] text-gray-400">
                          Due now
                        </span>
                      </div>
                    </label>
                  </div>
                </div>
              )}

              {/* 4. PAY USING CARD (OFFICIAL RAZORPAY) */}
              {selectedAddress && !isEditingAddress && (
                <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                      PAY USING
                    </span>
                    <span className="text-xs font-bold text-[#24007a]">
                      Official Razorpay Gateway
                    </span>
                  </div>

                  <div className="border-2 border-[#24007a] rounded-xl p-4 flex items-center gap-3 bg-purple-50/10">
                    <div className="w-8 h-8 rounded bg-blue-50 text-[#24007a] flex items-center justify-center shrink-0">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-gray-900">
                      UPI | Credit | Debit Card | NetBanking | Wallets | EMI | Amazon Pay
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* ================= RIGHT COLUMN: CART & BILLING SUMMARY (5 COLS) ================= */}
            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-6">
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs">
                {/* Collapsible Cart Summary Header */}
                <button
                  type="button"
                  onClick={() => setSummaryOpen(!summaryOpen)}
                  className="w-full flex items-center justify-between text-left pb-3 border-b border-gray-100"
                >
                  <span className="text-sm font-black text-gray-900">
                    Cart Summary ({cart.length} item
                    {cart.length === 1 ? "" : "s"})
                  </span>
                  {summaryOpen ? (
                    <ChevronUp className="w-4 h-4 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  )}
                </button>

                {/* Cart Items Preview */}
                {summaryOpen && (
                  <div className="divide-y divide-gray-100 max-h-56 overflow-y-auto my-2 pr-1">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="py-2.5 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={item.image_url}
                            alt={item.name}
                            className="w-10 h-10 object-contain border border-gray-100 rounded p-0.5 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-gray-800 truncate">
                              {item.name}
                            </p>
                            <p className="text-[10px] text-gray-500">
                              Qty: {item.quantity} × ₹{item.price}
                            </p>
                          </div>
                        </div>
                        <span className="font-bold text-gray-900 shrink-0">
                          ₹{(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Billing Summary Breakdown */}
                <div className="pt-3">
                  <h3 className="text-sm font-black text-gray-900 mb-3">
                    Billing Summary
                  </h3>

                  <div className="space-y-2.5 text-xs">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-bold text-gray-900">
                        ₹
                        {cartSubtotal.toLocaleString("en-IN", {
                          minimumFractionDigits: 2,
                        })}
                      </span>
                    </div>

                    <div className="flex justify-between text-gray-600">
                      <span>{selectedShipping.name}</span>
                      <span className="font-bold text-gray-900">
                        ₹{shippingCharge.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex justify-between text-gray-600 pt-2 border-t border-gray-100">
                      <span>Total with GST</span>
                      <div>
                        <span className="font-bold text-gray-900">
                          ₹
                          {grandTotal.toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                          })}
                        </span>{" "}
                        <span className="text-[10px] text-gray-400">
                          (Incl. GST)
                        </span>
                      </div>
                    </div>

                    {paymentPlan === "partial_25" ? (
                      <>
                        <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                          <span className="text-sm font-black text-green-600">
                            Payable Now (25% Advance)
                          </span>
                          <span className="text-base font-black text-green-600">
                            ₹
                            {payableNow.toLocaleString("en-IN", {
                              minimumFractionDigits: 2,
                            })}
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-amber-700 bg-amber-50 px-3 py-2 rounded-lg border border-amber-200 font-bold">
                          <span>Remaining on Delivery (75% COD)</span>
                          <span>
                            ₹
                            {balanceDueOnDelivery.toLocaleString("en-IN", {
                              minimumFractionDigits: 2,
                            })}
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                        <span className="text-base font-black text-green-600">
                          Grand Total
                        </span>
                        <span className="text-base font-black text-green-600">
                          ₹
                          {grandTotal.toLocaleString("en-IN", {
                            minimumFractionDigits: 2,
                          })}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Points Earned Pill */}
                  <div className="mt-4 bg-[#24007a] rounded-xl p-1.5 flex items-center justify-between">
                    <span className="text-white text-xs font-bold pl-3">
                      Points Earned
                    </span>
                    <span className="bg-white text-[#24007a] text-xs font-black px-4 py-1.5 rounded-lg">
                      {pointsEarned} points
                    </span>
                  </div>

                  {/* Checkboxes */}
                  <div className="mt-4 space-y-2.5 text-[11px] text-gray-600">
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreedTerms}
                        onChange={(e) => setAgreedTerms(e.target.checked)}
                        className="mt-0.5 accent-[#24007a]"
                      />
                      <span>
                        I have read and agree to the website{" "}
                        <span className="text-[#ff6600] font-semibold">
                          Terms of Conditions
                        </span>
                        <span className="text-red-500">*</span>
                      </span>
                    </label>

                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={whatsappUpdates}
                        onChange={(e) => setWhatsappUpdates(e.target.checked)}
                        className="mt-0.5 accent-[#24007a]"
                      />
                      <span>I want to receive order updates on WhatsApp</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* GST Notice Box */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3.5 flex items-start gap-2.5 text-[11px] text-gray-700">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  Please ensure your GST number and billing details are correct.
                  GST and other invoice details cannot be changed once the order
                  is placed.
                </p>
              </div>

              {/* Place Order Button */}
              <button
                type="button"
                disabled={isProcessing || !selectedAddress || isEditingAddress}
                onClick={handlePlaceOrder}
                className="w-full bg-[#65b54c] hover:bg-[#569e3f] disabled:bg-gray-300 disabled:cursor-not-allowed text-white text-sm font-black py-3.5 rounded-xl transition shadow-sm"
              >
                {isProcessing
                  ? "Opening Razorpay Gateway..."
                  : paymentPlan === "partial_25"
                  ? `Pay ₹${payableNow.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                    })} (25%) & Confirm Order`
                  : `Pay ₹${grandTotal.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                    })} & Place Order`}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500">
                <ShieldCheck className="w-4 h-4 text-gray-600" />
                <span>Secure Checkout</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}