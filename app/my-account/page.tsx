import InfoPageLayout from "@/components/InfoPageLayout";

export default function MyAccountPage() {
  return (
    <InfoPageLayout
      title="My Account"
      subtitle="Manage your saved addresses, past orders, and admin tools."
      category="My Account"
      sections={[
        {
          heading: "Account & Admin Shortcuts",
          paragraphs: [
            "Use Checkout to update billing addresses or visit /admin/products and /admin/pcb-orders for store management.",
          ],
        },
      ]}
    />
  );
}
