import InfoPageLayout from "@/components/InfoPageLayout";

export default function FaqPage() {
  return (
    <InfoPageLayout
      title="Frequently Asked Questions"
      subtitle="Quick answers on payments, partial COD, Gerber uploads, and warranties."
      category="Information"
      sections={[
        {
          heading: "Common Questions",
          paragraphs: [
            "Need help before ordering? Review our most common questions below.",
          ],
          bullets: [
            "Can I pay 25% advance? Yes, eligible checkouts support 25% online advance and 75% on delivery.",
            "Which Gerber formats are accepted? Compressed .zip and .rar archives.",
          ],
        },
      ]}
    />
  );
}
