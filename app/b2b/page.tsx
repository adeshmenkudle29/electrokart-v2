import InfoPageLayout from "@/components/InfoPageLayout";

export default function B2BPage() {
  return (
    <InfoPageLayout
      title="ElectroKart B2B"
      subtitle="Volume pricing, GST invoicing, and dedicated production runs for companies and labs."
      category="Services"
      sections={[
        {
          heading: "Enterprise & Institutional Accounts",
          paragraphs: [
            "Request recurring component supply, custom PCB panels, or multi-pack lithium assemblies via sales@electrokart.in.",
          ],
        },
      ]}
    />
  );
}
