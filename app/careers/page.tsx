import InfoPageLayout from "@/components/InfoPageLayout";

export default function CareersPage() {
  return (
    <InfoPageLayout
      title="Careers"
      subtitle="Join our hardware operations, embedded support, and commerce engineering team."
      category="Information"
      sections={[
        {
          heading: "Open Inquiries",
          paragraphs: [
            "Send your portfolio or resume to careers@electrokart.in with your area of interest.",
          ],
        },
      ]}
    />
  );
}
