import InfoPageLayout from "@/components/InfoPageLayout";

export default function EWasteCollectionPage() {
  return (
    <InfoPageLayout
      title="E-Waste Collection Policy"
      subtitle="Responsible recycling for retired electronics, PCBs, modules, and lithium battery packs."
      category="Policies"
      sections={[
        {
          heading: "1. Safe Disposal Program",
          paragraphs: [
            "Electronic waste and spent lithium cells should never be mixed with household trash. Contact our support desk to schedule authorized drop-off or pickup guidance.",
          ],
        },
      ]}
    />
  );
}
