import InfoPageLayout from "@/components/InfoPageLayout";

export default function TrackOrderPage() {
  return (
    <InfoPageLayout
      title="Track Your Order"
      subtitle="Check status updates for component orders, PCB fabrication runs, and 3D prints."
      category="Information"
      sections={[
        {
          heading: "Order Status Guide",
          paragraphs: [
            "Confirmed orders move through Pending Review, Fabrication/Packing, Quality Check, and Dispatch. Use your Order ID from your invoice when contacting support.",
          ],
        },
      ]}
    />
  );
}
