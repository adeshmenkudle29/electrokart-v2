import { supabase } from "@/lib/supabase";

export interface OrderItemInput {
  productId?: string | null;
  sku: string;
  name: string;
  unitPrice: number;
  quantity: number;
}

export interface CreateOrderInput {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  gstin?: string;
  addressSnapshot: Record<string, any>;
  shippingMethod: string;
  paymentPlan: "full" | "partial_25";
  paymentStatus: "pending" | "advance_paid" | "paid";
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  subtotal: number;
  shippingCost: number;
  grandTotal: number;
  advancePaid: number;
  balanceDue: number;
  deliveryNotes?: string;
  items: OrderItemInput[];
}

export async function createComponentOrder(input: CreateOrderInput) {
  if (!supabase) return { ok: false, error: "Supabase not configured" };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // The id is created here (not read back from the database), because customers
  // are allowed to INSERT orders but not to SELECT them. Only the admin can read orders.
  const orderId = crypto.randomUUID();

  const { error: orderError } = await supabase.from("orders").insert([
    {
      id: orderId,
      order_number: input.orderNumber,
      user_id: user?.id ?? null,
      customer_name: input.customerName,
      customer_email: input.customerEmail,
      customer_phone: input.customerPhone,
      gstin: input.gstin || "",
      address_snapshot: input.addressSnapshot,
      shipping_method: input.shippingMethod,
      payment_plan: input.paymentPlan,
      payment_status: input.paymentStatus,
      razorpay_order_id: input.razorpayOrderId ?? null,
      razorpay_payment_id: input.razorpayPaymentId ?? null,
      subtotal: input.subtotal,
      shipping_cost: input.shippingCost,
      grand_total: input.grandTotal,
      advance_paid: input.advancePaid,
      balance_due: input.balanceDue,
      fulfillment_status: "pending",
      delivery_notes: input.deliveryNotes || "",
    },
  ]);

  if (orderError) {
    return { ok: false, error: orderError.message || "Failed to save order" };
  }

  if (input.items.length > 0) {
    const itemsPayload = input.items.map((item) => ({
      order_id: orderId,
      product_id: item.productId || null,
      sku: item.sku,
      name: item.name,
      unit_price: item.unitPrice,
      quantity: item.quantity,
    }));
    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(itemsPayload);

    if (itemsError) {
      return { ok: false, error: itemsError.message, id: orderId };
    }
  }

  return { ok: true, id: orderId };
}

export async function createPcbOrder(payload: {
  orderCode: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  gerberFileName: string;
  gerberBucketPath?: string;
  layers: number;
  lengthMm: number;
  widthMm: number;
  quantity: number;
  specs: Record<string, any>;
  totalPrice: number;
}) {
  if (!supabase) return { ok: false, error: "Supabase not configured" };
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await supabase.from("pcb_orders").insert([
    {
      order_code: payload.orderCode,
      user_id: user?.id ?? null,
      customer_name: payload.customerName,
      customer_phone: payload.customerPhone,
      customer_email: payload.customerEmail || "",
      gerber_file_name: payload.gerberFileName,
      gerber_bucket_path: payload.gerberBucketPath ?? null,
      layers: payload.layers,
      length_mm: payload.lengthMm,
      width_mm: payload.widthMm,
      quantity: payload.quantity,
      specs: payload.specs,
      total_price: payload.totalPrice,
      status: "pending_review",
    },
  ]);

  return { ok: !error, error: error?.message };
}

export async function create3DPrintOrder(payload: {
  orderCode: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  cadFileName: string;
  cadBucketPath?: string;
  material: string;
  color: string;
  infillPct: number;
  quantity: number;
  specs: Record<string, any>;
  totalPrice: number;
}) {
  if (!supabase) return { ok: false, error: "Supabase not configured" };
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await supabase.from("print_3d_orders").insert([
    {
      order_code: payload.orderCode,
      user_id: user?.id ?? null,
      customer_name: payload.customerName,
      customer_phone: payload.customerPhone,
      customer_email: payload.customerEmail || "",
      cad_file_name: payload.cadFileName,
      cad_bucket_path: payload.cadBucketPath ?? null,
      material: payload.material,
      color: payload.color,
      infill_pct: payload.infillPct,
      quantity: payload.quantity,
      specs: payload.specs,
      total_price: payload.totalPrice,
      status: "pending_review",
    },
  ]);

  return { ok: !error, error: error?.message };
}

export async function createBatteryQuote(payload: {
  requestCode: string;
  fullName: string;
  contactNumber: string;
  email?: string;
  batteryChemistry: string;
  nominalVoltage: string;
  maxCapacityMah: number;
  needBms: string;
  quantity: number;
  notes?: string;
}) {
  if (!supabase) return { ok: false, error: "Supabase not configured" };
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await supabase.from("battery_quotes").insert([
    {
      request_code: payload.requestCode,
      user_id: user?.id ?? null,
      full_name: payload.fullName,
      contact_number: payload.contactNumber,
      email: payload.email || "",
      battery_chemistry: payload.batteryChemistry,
      nominal_voltage: payload.nominalVoltage,
      max_capacity_mah: payload.maxCapacityMah,
      need_bms: payload.needBms,
      quantity: payload.quantity,
      notes: payload.notes || "",
      status: "pending_review",
    },
  ]);

  return { ok: !error, error: error?.message };
}
