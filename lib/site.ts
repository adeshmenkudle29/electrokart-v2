// ─────────────────────────────────────────────────────────────────────────────
// ONE place for your business details. Every page (footer, policies, invoice,
// contact page, Google data) reads from here, so you only edit this file.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://electrokart.online"
    : "http://localhost:3000")
).replace(/\/+$/, "");

export const SITE_NAME = "ElectroKart";

export const SITE_DESCRIPTION =
  "Buy Arduino, ESP32, sensors, motors, drone parts, lithium batteries and EV parts online in India. Custom PCB manufacturing, 3D printing and battery pack services for makers, students and industries.";

export const BUSINESS = {
  legalName: "ElectroKart",
  businessType: "Sole Proprietorship",
  domain: "electrokart.online",
  email: "support.eletrokart@gmail.com",
  phone: "+91 97637 02259",
  phoneRaw: "9763702259",
  phoneIntl: "919763702259", // used for WhatsApp links
  hours: "Monday to Saturday, 9:15 AM to 6:15 PM IST",
  // >>> REPLACE THIS with your full business address before going live <<<
  address: "ADD YOUR FULL BUSINESS ADDRESS HERE (shop / house no., area, city, state, PIN code)",
};

// True once you have replaced the placeholder address above.
export const ADDRESS_IS_SET = !BUSINESS.address.startsWith("ADD YOUR");

// Paste a link between the quotes when the page is ready. Empty = hidden everywhere.
export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/eletro.kart",
  youtube: "",
  facebook: "https://www.facebook.com/share/1A3Bp1xATU/",
  linkedin: "",
  twitter: "https://x.com/EletroKartonlin",
};

export const SHIPPING = {
  courier: "Shiprocket",
  freeAbove: 999, // free standard delivery on orders of this amount or more (INR)
  standardCharge: 70, // standard delivery charge below the free limit (INR)
  fastCharge: 149, // fast delivery charge (INR)
  standardDays: "4 to 5",
  fastDays: "2 to 3",
  dispatchHours: 24,
};

export const PAYMENT_TERMS = {
  codAdvancePct: 25, // Cash on Delivery orders: advance paid online
  customAdvancePct: 50, // custom PCB / 3D printing orders: advance paid online
};

export const POLICY = {
  cancelWindowHours: 24,
  claimWindowDays: 2, // DOA / wrong item / transit damage must be reported within this
  refundDays: "5 to 7",
};

export const POLICY_UPDATED = "December 2026";

// Shown in the footer. Change it once a year (a fixed value keeps the pages fast to build).
export const COPYRIGHT_YEAR = 2026;

// Safe way to put JSON-LD into a <script> tag
export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
