import type { Metadata } from "next";
import { SITE_URL, SITE_NAME, jsonLd } from "@/lib/site";

const TITLE = "Online PCB Manufacturing in India - Upload Gerber and Get a Price";
const DESCRIPTION =
  "Order custom PCBs online. Upload your Gerber file, choose layers, board size, thickness, surface finish and colour, and see the price instantly. Made for prototypes and small batches.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/pcb-manufacturing" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    url: "/pcb-manufacturing",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "ElectroKart" }],
  },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "PCB Manufacturing",
  serviceType: "PCB Manufacturing",
  areaServed: { "@type": "Country", name: "India" },
  provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  url: `${SITE_URL}/pcb-manufacturing`,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(serviceJsonLd) }}
      />
      {children}
    </>
  );
}
