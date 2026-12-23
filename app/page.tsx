import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import CategoryGrid from "@/components/CategoryGrid";
import FeaturedProducts from "@/components/FeaturedProducts";
import ServicesAndTrust from "@/components/ServicesAndTrust";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  // The <main> element already exists in app/layout.tsx, so a plain <div> is used here.
  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col justify-between">
      <div>
        <HeroSection />
        <CategoryGrid />
        <FeaturedProducts />
        <ServicesAndTrust />
      </div>
    </div>
  );
}
