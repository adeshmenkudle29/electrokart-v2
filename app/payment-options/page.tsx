import InfoPageLayout from "@/components/InfoPageLayout";

export default function PaymentOptionsPage() {
  return (
    <InfoPageLayout
      title="Payment Options"
      subtitle="Supported UPI, cards, net banking, wallets, and partial advance schedules."
      category="My Account"
      sections={[
        {
          heading: "Accepted Methods",
          paragraphs: [
            "Online payments are processed through Razorpay (UPI, Credit/Debit Cards, NetBanking, Wallets, EMI). Where enabled, you can choose 100% prepaid or 25% advance + 75% on delivery.",
          ],
        },
      ]}
    />
  );
}
