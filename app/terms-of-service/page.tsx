import InfoPageLayout from "@/components/InfoPageLayout";

export default function TermsOfServicePage() {
  return (
    <InfoPageLayout
      title="Terms of Service"
      subtitle="Terms governing component purchases, partial advance payments, and custom fabrication orders."
      category="Policies"
      sections={[
        {
          heading: "1. Orders & Pricing",
          paragraphs: [
            "All listed component prices are in INR (₹) and subject to stock availability. GST invoices are generated using the billing details provided at checkout.",
          ],
        },
        {
          heading: "2. Custom Fabrication & Advance Payments",
          paragraphs: [
            "Custom PCB manufacturing, 3D printing, and battery pack assemblies follow your uploaded specifications. Orders supporting 25% advance / 75% on delivery require balance settlement prior to or upon handover.",
          ],
        },
      ]}
    />
  );
}
