import type { Metadata } from "next";
import InfoPageLayout from "@/components/InfoPageLayout";
import { BUSINESS, SHIPPING, PAYMENT_TERMS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing Details",
  description:
    "How ElectroKart prices products, shipping, Cash on Delivery, custom PCB manufacturing, 3D printing and battery packs. All prices in INR, taxes included.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <InfoPageLayout
      title="Pricing Details"
      subtitle="How prices, delivery charges and advance payments work on ElectroKart."
      category="Information"
      highlights={[
        { label: "Currency", value: "Indian Rupees (₹)" },
        { label: "Taxes", value: "All taxes included" },
        { label: "Free delivery", value: `Orders of ₹${SHIPPING.freeAbove}+` },
        { label: "COD advance", value: `${PAYMENT_TERMS.codAdvancePct}% online` },
      ]}
      sections={[
        {
          heading: "1. Component Prices",
          paragraphs: [
            "The price of every product is shown on its product page in Indian Rupees (₹), inclusive of all applicable taxes. The price you see at checkout is the price you pay, plus the delivery charge shown there. Prices and stock can change without notice, but an order that we have confirmed is not affected.",
            "We do not issue GST invoices. After your order you can download an order receipt with the items and amounts.",
          ],
        },
        {
          heading: "2. Delivery Charges",
          table: {
            head: ["Option", "Charge", "Delivery time"],
            rows: [
              [
                "Standard Delivery",
                `₹${SHIPPING.standardCharge} (free on orders of ₹${SHIPPING.freeAbove} or more)`,
                `${SHIPPING.standardDays} working days`,
              ],
              ["Fast Delivery", `₹${SHIPPING.fastCharge}`, `${SHIPPING.fastDays} working days`],
            ],
          },
        },
        {
          heading: "3. Payment Methods and Advance Payment",
          bullets: [
            "Pay online with UPI, debit or credit card, netbanking or wallets through Razorpay.",
            `Cash on Delivery: pay ${PAYMENT_TERMS.codAdvancePct}% online to confirm the order and the remaining ${100 - PAYMENT_TERMS.codAdvancePct}% when the parcel is delivered.`,
            `Custom PCB and 3D printing orders: pay ${PAYMENT_TERMS.customAdvancePct}% online in advance and the remaining ${100 - PAYMENT_TERMS.customAdvancePct}% on delivery.`,
          ],
        },
        {
          heading: "4. PCB Manufacturing Prices",
          paragraphs: [
            "Our PCB page gives an instant price based on the board size, number of layers, quantity, thickness, surface finish, colour and the other options you choose. The final price and production details are confirmed after we review your Gerber file. Shipping is added at checkout.",
          ],
        },
        {
          heading: "5. 3D Printing Prices",
          paragraphs: [
            "The 3D printing page shows an estimated price for the material, quality, infill and quantity you select. We confirm the final price after checking your model file. Shipping is added at checkout.",
          ],
        },
        {
          heading: "6. Custom Battery Packs",
          paragraphs: [
            "Battery pack prices are given as a quote. Send your requirements on the Custom Battery Pack page and we will share the price and delivery time before you pay anything.",
          ],
        },
        {
          heading: "7. Questions About Pricing",
          paragraphs: [
            `For bulk prices or any pricing question, write to ${BUSINESS.email} or call ${BUSINESS.phone}.`,
          ],
        },
      ]}
    />
  );
}
