import HeroSection from "@/components/HeroSection";
import CategoryGrid from "@/components/CategoryGrid";
import FeaturedProducts from "@/components/FeaturedProducts";
import ServicesAndTrust from "@/components/ServicesAndTrust";


export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f9fa] flex flex-col justify-between">
      <div>
        <HeroSection />
        <CategoryGrid />
        <FeaturedProducts />
        <ServicesAndTrust />
      </div>
    
    </main>
  );
}