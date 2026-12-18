import InfoPageLayout from "@/components/InfoPageLayout";

export default function ShippingAndRefundPage() {
  return (
    <InfoPageLayout
      title="Shipping & Refund Policy"
      subtitle="Dispatch timelines, courier partners, replacement eligibility, and refund processing."
      category="Policies"
      sections={[
        {
          heading: "1. Shipping & Delivery",
          paragraphs: [
            "Standard components ship across India via courier partners with free delivery thresholds where applicable. Custom PCB and 3D print lead times depend on layer count, finish, and queue volume.",
          ],
        },
        {
          heading: "2. Returns, Replacements & Refunds",
          paragraphs: [
            "Report transit damage or DOA items with an unboxing video within the stated warranty window. Custom-fabricated boards and packs cannot be returned unless defective against approved specs.",
          ],
        },
      ]}
    />
  );
}
