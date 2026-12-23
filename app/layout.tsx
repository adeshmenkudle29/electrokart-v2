import type { Metadata } from "next";
import "./globals.css";
import { ShopProvider } from "@/context/ShopContext";
import CartDrawer from "@/components/CartDrawer";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  BUSINESS,
  SOCIAL_LINKS,
  ADDRESS_IS_SET,
  jsonLd,
} from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ElectroKart | Robotics & Electronics Store",
    template: "%s | ElectroKart",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "electronics store India",
    "Arduino",
    "ESP32",
    "sensors",
    "robotics components",
    "drone parts",
    "lithium battery",
    "EV parts",
    "PCB manufacturing India",
    "3D printing service India",
    "custom lithium battery pack",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: "ElectroKart | Robotics & Electronics Store",
    description: SITE_DESCRIPTION,
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "ElectroKart" }],
  },
  twitter: {
    card: "summary",
    title: "ElectroKart | Robotics & Electronics Store",
    description: SITE_DESCRIPTION,
    images: ["/logo.png"],
  },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  legalName: BUSINESS.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description: SITE_DESCRIPTION,
  email: BUSINESS.email,
  telephone: `+91-${BUSINESS.phoneRaw}`,
  address: ADDRESS_IS_SET
    ? { "@type": "PostalAddress", streetAddress: BUSINESS.address, addressCountry: "IN" }
    : undefined,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: `+91-${BUSINESS.phoneRaw}`,
      email: BUSINESS.email,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  ],
  sameAs: Object.values(SOCIAL_LINKS).filter(Boolean),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className="antialiased min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(organizationJsonLd) }}
        />
        <ShopProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </ShopProvider>
      </body>
    </html>
  );
}
