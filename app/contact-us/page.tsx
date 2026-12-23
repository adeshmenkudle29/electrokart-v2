import type { Metadata } from "next";
import InfoPageLayout from "@/components/InfoPageLayout";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact ElectroKart for order support, PCB and 3D printing quotes, bulk enquiries and complaints. Phone, WhatsApp and email support.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactUsPage() {
  return (
    <InfoPageLayout
      title="Contact Us"
      subtitle="Questions about an order, a quote or a product? Reach us by phone, WhatsApp or email."
      category="Information"
      highlights={[
        { label: "Phone / WhatsApp", value: BUSINESS.phone },
        { label: "Email", value: BUSINESS.email },
        { label: "Support hours", value: BUSINESS.hours },
      ]}
      sections={[
        {
          heading: "Contact Details",
          table: {
            head: ["Detail", "Information"],
            rows: [
              ["Business name", BUSINESS.legalName],
              ["Phone / WhatsApp", BUSINESS.phone],
              ["Email", BUSINESS.email],
              ["Support hours", BUSINESS.hours],
              ["Business address", BUSINESS.address],
              ["Website", BUSINESS.domain],
            ],
          },
        },
        {
          heading: "Before You Contact Us",
          paragraphs: [
            "To help us answer faster, please keep these ready:",
          ],
          bullets: [
            "Your Order ID (for example EK-123456, PCB-123456 or 3DP-123456) and the phone number used for the order.",
            "For a damaged or wrong item: the unboxing video and photos (see the Cancellation & Refund Policy).",
            "For a PCB or 3D printing quote: your file name and the options you selected.",
          ],
        },
        {
          heading: "Response Time",
          paragraphs: [
            "We reply to emails and WhatsApp messages within 1 to 2 working days. For urgent order issues, please call us during support hours.",
          ],
        },
        {
          heading: "Grievance Redressal",
          paragraphs: [
            `If you have a complaint about an order, a product or our service, write to our Grievance Officer (Proprietor, ${BUSINESS.legalName}) at ${BUSINESS.email} or call ${BUSINESS.phone}. We acknowledge every complaint within 48 hours and work to resolve it within 30 days.`,
          ],
        },
      ]}
    />
  );
}
