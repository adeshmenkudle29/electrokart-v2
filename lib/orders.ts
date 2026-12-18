import { supabase } from "@/lib/supabase";

export interface OrderItemSnapshot {
  id: string;
  sku: string;
  name: string;
  price: number;
  quantity: number;
  image_url?: string;
}

export type ComponentOrderStatus =
  | "Pending"
  | "Packed"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export interface ComponentOrderRecord {
  orderId: string;
  createdAt: string;
  status: ComponentOrderStatus;
  paymentMethod: "Razorpay Full" | "25% Advance + 75% COD";
  subtotal: number;
  shippingFee: number;
  totalAmount: number;
  advancePaid: number;
  balanceDue: number;
  customerName: string;
  customerPhone: string;
  alternatePhone: string;
  customerEmail: string;
  addressLine1: string;
  addressLine2: string;
  landmark: string;
  city: string;
  district: string;
  state: string;
  pincode: string;
  gstNumber: string;
  deliveryNotes: string;
  items: OrderItemSnapshot[];
}

const STORAGE_KEY = "electrokart_component_orders";

export function getLocalComponentOrders(): ComponentOrderRecord[] {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch (_) {
    return [];
  }
}

export function saveLocalComponentOrders(orders: ComponentOrderRecord[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch (_) {}
}

export async function saveComponentOrder(
  order: ComponentOrderRecord
): Promise<{ savedToDb: boolean }> {
  const existing = getLocalComponentOrders();
  saveLocalComponentOrders([order, ...existing]);

  if (!supabase) return { savedToDb: false };

  const { error } = await supabase.from("orders").insert([
    {
      order_id: order.orderId,
      status: order.status,
      payment_method: order.paymentMethod,
      subtotal: order.subtotal,
      shipping_fee: order.shippingFee,
      total_amount: order.totalAmount,
      advance_paid: order.advancePaid,
      balance_due: order.balanceDue,
      customer_name: order.customerName,
      customer_phone: order.customerPhone,
      alternate_phone: order.alternatePhone,
      customer_email: order.customerEmail,
      address_line1: order.addressLine1,
      address_line2: order.addressLine2,
      landmark: order.landmark,
      city: order.city,
      district: order.district,
      state: order.state,
      pincode: order.pincode,
      gst_number: order.gstNumber,
      delivery_notes: order.deliveryNotes,
      items: order.items,
    },
  ]);

  return { savedToDb: !error };
}

export async function loadAllComponentOrders(): Promise<ComponentOrderRecord[]> {
  const localOrders = getLocalComponentOrders();

  if (!supabase) return localOrders;

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) return localOrders;

  const dbOrders: ComponentOrderRecord[] = data.map((row: any) => ({
    orderId: row.order_id,
    createdAt: row.created_at
      ? new Date(row.created_at).toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short",
        })
      : "",
    status: row.status || "Pending",
    paymentMethod: row.payment_method || "Razorpay Full",
    subtotal: Number(row.subtotal || 0),
    shippingFee: Number(row.shipping_fee || 0),
    totalAmount: Number(row.total_amount || 0),
    advancePaid: Number(row.advance_paid || 0),
    balanceDue: Number(row.balance_due || 0),
    customerName: row.customer_name || "",
    customerPhone: row.customer_phone || "",
    alternatePhone: row.alternate_phone || "",
    customerEmail: row.customer_email || "",
    addressLine1: row.address_line1 || "",
    addressLine2: row.address_line2 || "",
    landmark: row.landmark || "",
    city: row.city || "",
    district: row.district || "",
    state: row.state || "",
    pincode: row.pincode || "",
    gstNumber: row.gst_number || "",
    deliveryNotes: row.delivery_notes || "",
    items: Array.isArray(row.items) ? row.items : [],
  }));

  const merged = new Map<string, ComponentOrderRecord>();
  for (const o of [...dbOrders, ...localOrders]) {
    if (!merged.has(o.orderId)) merged.set(o.orderId, o);
  }
  return Array.from(merged.values());
}

export async function updateComponentOrderStatus(
  orderId: string,
  status: ComponentOrderStatus
) {
  const updated = getLocalComponentOrders().map((o) =>
    o.orderId === orderId ? { ...o, status } : o
  );
  saveLocalComponentOrders(updated);

  if (supabase) {
    await supabase.from("orders").update({ status }).eq("order_id", orderId);
  }
}
