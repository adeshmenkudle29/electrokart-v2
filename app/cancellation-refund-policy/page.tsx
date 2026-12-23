import type { Metadata } from "next";
import InfoPageLayout from "@/components/InfoPageLayout";
import { BUSINESS, POLICY, PAYMENT_TERMS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  description:
    "Cancel within 24 hours. Report dead-on-arrival, wrong or damaged items within 2 days. Refund timelines and rules for custom PCB and 3D printing orders.",
  alternates: { canonical: "/cancellation-refund-policy" },
};

export default function CancellationRefundPolicyPage() {
  return (
    <InfoPageLayout
      title="Cancellation & Refund Policy"
      subtitle="When you can cancel, what we do for damaged or wrong items, and how refunds are paid."
      category="Policies"
      highlights={[
        { label: "Cancel an order", value: `Within ${POLICY.cancelWindowHours} hours` },
        { label: "Report a problem", value: `Within ${POLICY.claimWindowDays} days of delivery` },
        { label: "Refund time", value: `${POLICY.refundDays} working days` },
        { label: "Change-of-mind returns", value: "Not accepted" },
      ]}
      sections={[
        {
          heading: "1. Summary",
          table: {
            head: ["Situation", "Can it be cancelled?", "What you get"],
            rows: [
              [
                "Component order, within 24 hours and before dispatch",
                "Yes",
                "Full refund of the amount paid online",
              ],
              [
                "Component order, after 24 hours or after dispatch",
                "No",
                "Not eligible for cancellation",
              ],
              [
                "Custom PCB / 3D print / battery pack, before production starts",
                "Yes, if you ask within 24 hours",
                "Full refund of the amount paid online",
              ],
              [
                "Custom PCB / 3D print / battery pack, after production starts",
                "No",
                "No refund, because the item is made specially for you",
              ],
              [
                "Dead on arrival, wrong item or damaged in transit (reported within 2 days)",
                "Not applicable",
                "Replacement, or refund if a replacement is not possible",
              ],
            ],
          },
        },
        {
          heading: "2. How to Cancel an Order",
          paragraphs: [
            `Contact us within ${POLICY.cancelWindowHours} hours of placing the order at ${BUSINESS.email} or on ${BUSINESS.phone}, with your Order ID and registered phone number. We will confirm the cancellation by message or email. If the order has already been handed to the courier, it can no longer be cancelled.`,
          ],
        },
        {
          heading: "3. Custom PCB, 3D Printing and Battery Pack Orders",
          paragraphs: [
            `These orders need a ${PAYMENT_TERMS.customAdvancePct}% advance payment and are made specially for you from your files and specifications. You can cancel only before production starts (the status on the Track Order page is still "Pending Review" or "Quoted"). After production has started, the order cannot be cancelled and the advance is not refundable.`,
            "If the product we deliver does not match the specifications you approved, we will remake it or refund you, after we check the photos and your files. We are not responsible for mistakes in the design files you provide.",
          ],
        },
        {
          heading: "4. Returns",
          paragraphs: [
            "Electronic components are sensitive and can be damaged by wrong use, so we do not accept returns for change of mind, wrong selection, compatibility problems, or items that have been opened and used.",
          ],
        },
        {
          heading: "5. Dead on Arrival, Wrong or Damaged Items",
          paragraphs: [
            `If your parcel has a wrong item, a missing item, a damaged item, or a part that is dead on arrival, contact us within ${POLICY.claimWindowDays} days (48 hours) of delivery. To check your claim we need:`,
          ],
          bullets: [
            "An unboxing video, recorded without a break from the time you open the sealed parcel, showing the shipping label.",
            "Clear photos of the item and the packaging.",
            "The product in its original packaging and in unused condition (not soldered or connected to a circuit).",
          ],
          note: "We will check the claim and, if it is valid, send a replacement or refund you. A replacement or refund is not given for products that were damaged by wrong wiring, over-voltage, reverse polarity, wrong charging, soldering, static discharge, burning or any other misuse.",
        },
        {
          heading: "6. Refunds",
          paragraphs: [
            `Approved refunds are made to the original payment method (the same UPI, card or bank account used for payment) within ${POLICY.refundDays} working days of approval. Your bank may need a few more days to show the amount. If you paid an advance for Cash on Delivery, the advance is refunded in the same way.`,
            "The shipping charge is refunded when the order is cancelled before dispatch or when the mistake was ours.",
          ],
        },
        {
          heading: "7. Refused or Undelivered Cash on Delivery Parcels",
          paragraphs: [
            "If a COD parcel is refused or cannot be delivered because of a wrong address or an unreachable phone number, the advance paid is adjusted against the forward and return shipping and handling costs. The remaining amount, if any, is refunded as described above.",
          ],
        },
        {
          heading: "8. Contact",
          paragraphs: [
            `For any cancellation or refund question, write to ${BUSINESS.email} or call ${BUSINESS.phone} (${BUSINESS.hours}).`,
          ],
        },
      ]}
    />
  );
}
