import type { Metadata } from "next";
import { SITE_URL, SITE_NAME, jsonLd } from "@/lib/site";

const TITLE = "Online 3D Printing Service in India - Upload Your Model";
const DESCRIPTION =
  "Upload your 3D model, choose material, quality and infill, and order custom 3D prints online. FDM and resin printing for prototypes, enclosures and functional parts.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/3d-printing" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    url: "/3d-printing",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "ElectroKart" }],
  },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "3D Printing Service",
  serviceType: "3D Printing Service",
  areaServed: { "@type": "Country", name: "India" },
  provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  url: `${SITE_URL}/3d-printing`,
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
