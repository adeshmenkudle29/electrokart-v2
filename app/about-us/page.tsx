import type { Metadata } from "next";
import InfoPageLayout from "@/components/InfoPageLayout";
import { BUSINESS, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "ElectroKart is an Indian online store for electronic components, drone parts, lithium batteries and EV parts, with custom PCB manufacturing and 3D printing.",
  alternates: { canonical: "/about-us" },
};

export default function AboutUsPage() {
  return (
    <InfoPageLayout
      title="About Us"
      subtitle="Electronic parts and custom manufacturing for makers, students, startups and robotics teams across India."
      category="Information"
      highlights={[
        { label: "What we sell", value: "Components, drone, battery & EV parts" },
        { label: "What we make", value: "Custom PCBs & 3D prints" },
        { label: "We deliver", value: "All over India" },
        { label: "Support", value: BUSINESS.hours.split(",")[0] + " support" },
      ]}
      sections={[
        {
          heading: "Who We Are",
          paragraphs: [
            `${SITE_NAME} is an online electronics store and fabrication service run as a sole proprietorship. We started ${SITE_NAME} to make it easy for hobbyists, students, startups and small industries to get genuine electronic parts and custom-made boards and prints from one website.`,
            "Everything on this website is sold and handled directly by us. When you place an order, you deal with the same small team from checkout to delivery.",
          ],
        },
        {
          heading: "What We Offer",
          bullets: [
            "Electronic components and development boards such as Arduino, ESP32, sensors, modules, motors and drivers.",
            "Drone parts, lithium batteries and EV parts.",
            "Custom PCB manufacturing: upload your Gerber file, choose the options and see the price instantly.",
            "3D printing service: upload your 3D model, choose material and quality, and order.",
            "Custom lithium battery packs made to your voltage, capacity and current needs.",
            "Bulk and B2B enquiries for colleges, labs and businesses.",
          ],
        },
        {
          heading: "How We Work",
          paragraphs: [
            "Standard component orders are packed and dispatched within 24 hours of confirmation and shipped all over India through Shiprocket courier partners. Custom PCB, 3D printing and battery pack orders are checked by us first, so that your files and specifications are correct before production starts.",
            "You can follow every order on our Track Order page using your Order ID and phone number.",
          ],
        },
        {
          heading: "Business Details",
          table: {
            head: ["Detail", "Information"],
            rows: [
              ["Business name", BUSINESS.legalName],
              ["Business type", BUSINESS.businessType],
              ["Website", BUSINESS.domain],
              ["Email", BUSINESS.email],
              ["Phone / WhatsApp", BUSINESS.phone],
              ["Address", BUSINESS.address],
            ],
          },
        },
      ]}
    />
  );
}
