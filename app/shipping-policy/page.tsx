import type { Metadata } from "next";
import InfoPageLayout from "@/components/InfoPageLayout";
import { BUSINESS, SHIPPING, PAYMENT_TERMS, POLICY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description:
    "ElectroKart ships all over India through Shiprocket. Dispatch within 24 hours, delivery in 4 to 5 days, free delivery above ₹999.",
  alternates: { canonical: "/shipping-policy" },
};

export default function ShippingPolicyPage() {
  return (
    <InfoPageLayout
      title="Shipping Policy"
      subtitle="Dispatch time, delivery time, shipping charges and Cash on Delivery for orders across India."
      category="Policies"
      highlights={[
        { label: "Dispatch", value: `Within ${SHIPPING.dispatchHours} hours` },
        { label: "Delivery time", value: `${SHIPPING.standardDays} working days` },
        { label: "Free delivery", value: `Orders of ₹${SHIPPING.freeAbove}+` },
        { label: "Coverage", value: "All India" },
      ]}
      sections={[
        {
          heading: "1. Courier Partner and Coverage",
          paragraphs: [
            `We ship through ${SHIPPING.courier} and its courier partners to all serviceable PIN codes in India. We do not ship outside India at present. Enter your PIN code on the product page to check delivery.`,
          ],
        },
        {
          heading: "2. Dispatch Time",
          paragraphs: [
            `Confirmed orders for in-stock components are packed and handed to the courier within ${SHIPPING.dispatchHours} hours. Orders confirmed on Sundays or public holidays, or after support hours, are counted from the next working day.`,
          ],
        },
        {
          heading: "3. Delivery Time and Shipping Charges",
          table: {
            head: ["Option", "Delivery time", "Charge"],
            rows: [
              [
                "Standard Delivery",
                `${SHIPPING.standardDays} working days from dispatch`,
                `₹${SHIPPING.standardCharge}. Free on orders of ₹${SHIPPING.freeAbove} or more.`,
              ],
              [
                "Fast Delivery",
                `${SHIPPING.fastDays} working days from dispatch`,
                `₹${SHIPPING.fastCharge} (free-delivery offer does not apply)`,
              ],
            ],
          },
          paragraphs: [
            "The shipping charge for your order is shown at checkout before you pay. Remote areas and some PIN codes may take longer than the times above.",
          ],
        },
        {
          heading: "4. Cash on Delivery (COD)",
          paragraphs: [
            `COD is available on a part-payment basis. You pay ${PAYMENT_TERMS.codAdvancePct}% of the order total online to confirm the order, and the remaining ${100 - PAYMENT_TERMS.codAdvancePct}% to the delivery person when the parcel arrives. For custom PCB and 3D printing orders the online advance is ${PAYMENT_TERMS.customAdvancePct}%.`,
            "A COD order is processed only after the advance payment is received.",
          ],
        },
        {
          heading: "5. Custom PCB, 3D Printing and Battery Pack Orders",
          paragraphs: [
            "Custom orders are made to order. Production starts after we review your file and receive the advance payment, so these orders take longer than standard component orders. The estimated time is shown when you place the order and is confirmed to you by us. After production and quality check, the order is shipped through Shiprocket.",
          ],
        },
        {
          heading: "6. Order Tracking",
          paragraphs: [
            "You can follow your order on the Track Order page with your Order ID and phone number. Once your parcel is shipped, the courier name and tracking number appear there.",
          ],
        },
        {
          heading: "7. Lithium Batteries, Drone Parts and EV Parts",
          paragraphs: [
            "Batteries and larger parts are packed with extra care and sent through couriers that carry such items. Some PIN codes may not be serviceable for lithium batteries. If that happens, we will contact you to arrange another way to deliver or cancel the item with a full refund.",
          ],
        },
        {
          heading: "8. Delivery Attempts and Wrong Addresses",
          paragraphs: [
            "Please give a complete address and a working phone number. The courier will try to deliver a few times. If the parcel comes back because the address or phone number is wrong, or the parcel is refused, the rules in the Cancellation & Refund Policy apply, and a new shipping charge may be needed to send it again.",
          ],
        },
        {
          heading: "9. Damaged, Wrong or Missing Parcels",
          paragraphs: [
            `Please record an unboxing video when you open the parcel. If anything is damaged, wrong or missing, contact us within ${POLICY.claimWindowDays} days of delivery at ${BUSINESS.email} or ${BUSINESS.phone}. See the Cancellation & Refund Policy for what we need from you.`,
          ],
        },
        {
          heading: "10. Delays",
          paragraphs: [
            "Delivery times are estimates. Delays caused by weather, strikes, festivals, courier problems or other events outside our control are not our responsibility, but we will help you follow up with the courier.",
          ],
        },
      ]}
    />
  );
}
