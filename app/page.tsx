import FarmTickerStorySection from "@/src/components/websitepages/FarmTickerStorySection";
import HappyClientsSection from "@/src/components/websitepages/HappyClientsSection";
import HeroSection from "@/src/components/websitepages/HeroSection";
import LimitedDealsSection from "@/src/components/websitepages/LimitedDealsSection";
import NewProductsSection from "@/src/components/websitepages/NewProductsSection";
import OriginShowcaseSection from "@/src/components/websitepages/OriginShowcaseSection";
import PromoBannersSection from "@/src/components/websitepages/PromoBannersSection";
import RealFoodParallaxSection from "@/src/components/websitepages/RealFoodParallaxSection";
import ShopByConcernSection from "@/src/components/websitepages/ShopByConcernSection";
import TasteDifferenceSection from "@/src/components/websitepages/TasteDifferenceSection";
import "react-inner-image-zoom/lib/styles.min.css";

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full bg-[#00652c]">
      <div className="sticky top-0 z-0 w-full">
        <HeroSection />
      </div>

      <RealFoodParallaxSection />

      <OriginShowcaseSection />

      <div className="relative z-30 w-full bg-white">
        {/* <TasteDifferenceSection /> */}
        <PromoBannersSection />
        <NewProductsSection />

        <ShopByConcernSection />

        <LimitedDealsSection />

        <FarmTickerStorySection />
        <HappyClientsSection />
      </div>
    </main>
  );
}
