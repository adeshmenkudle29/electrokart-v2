import InfoPageLayout from "@/components/InfoPageLayout";

export default function PrivacyPolicyPage() {
  return (
    <InfoPageLayout
      title="Privacy Policy"
      subtitle="How ElectroKart collects, uses, protects, and manages your personal, billing, and engineering data."
      category="Policies"
      sections={[
        {
          heading: "1. Information We Collect",
          paragraphs: [
            "When you browse components, submit PCB/3D/Battery fabrication quotes, or place an order, we collect only the information needed to fulfill your request.",
          ],
          bullets: [
            "Contact and billing details (name, email, phone, shipping address, optional GSTIN).",
            "Engineering files uploaded for fabrication (Gerber archives, STL/3MF/STEP models, reference attachments).",
            "Transaction metadata from Razorpay (payment references and status; card/UPI credentials are never stored on our servers).",
          ],
        },
        {
          heading: "2. Intellectual Property & File Confidentiality",
          paragraphs: [
            "Your Gerber files, schematics, and 3D CAD models remain your exclusive intellectual property and are used strictly for quoting, DFM review, and manufacturing.",
          ],
        },
      ]}
    />
  );
}
