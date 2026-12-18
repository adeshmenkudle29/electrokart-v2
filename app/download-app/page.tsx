import InfoPageLayout from "@/components/InfoPageLayout";

export default function DownloadAppPage() {
  return (
    <InfoPageLayout
      title="Download ElectroKart App"
      subtitle="Mobile ordering for Android and iOS is coming soon—shop anytime on mobile web."
      category="Information"
      sections={[
        {
          heading: "Mobile Access",
          paragraphs: [
            "Our mobile web store supports full cart management, Razorpay checkout, and downloadable GST invoices on phones and tablets.",
          ],
        },
      ]}
    />
  );
}
