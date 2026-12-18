import InfoPageLayout from "@/components/InfoPageLayout";

export default function InvestorRelationsPage() {
  return (
    <InfoPageLayout
      title="Investor Relations"
      subtitle="Corporate governance, MSME registration overview, and growth milestones for ElectroKart."
      category="Policies"
      sections={[
        {
          heading: "Company Overview",
          paragraphs: [
            "ElectroKart operates an electronics commerce and rapid-prototyping storefront focused on development boards, sensors, PCB fabrication, 3D printing, and custom battery packs.",
          ],
        },
      ]}
    />
  );
}
