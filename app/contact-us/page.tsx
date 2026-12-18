import InfoPageLayout from "@/components/InfoPageLayout";

export default function ContactUsPage() {
  return (
    <InfoPageLayout
      title="Contact Us"
      subtitle="Reach our support and fabrication desk Monday–Saturday, 9:15 AM to 6:15 PM IST."
      category="Services"
      sections={[
        {
          heading: "Support Channels",
          paragraphs: [
            "For order updates, GST invoices, or bulk B2B quotes, reach out using the channels in the sidebar.",
          ],
          bullets: [
            "Toll-Free / Support: 1800 266 6123 / 020 68197600",
            "Email: support@electrokart.in",
          ],
        },
      ]}
    />
  );
}
