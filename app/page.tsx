// import FeaturedCategoriesSection from "@/src/components/websitepages/FeaturedCategoriesSection";
// import HeroSection from "@/src/components/websitepages/HeroSection";
// import RealFoodParallaxSection from "@/src/components/websitepages/RealFoodParallaxSection";
// import "animate.css";
// export default function HomePage() {
//   return (
//     <main className="relative min-h-screen w-full bg-[#00652c]">
//       <div className="sticky top-0 z-0 w-full">
//         <HeroSection />
//       </div>
//       <RealFoodParallaxSection />

//       <div className="relative z-20 -mt-8">
//         <FeaturedCategoriesSection />
//       </div>
//     </main>
//   );
// }

import FeaturedCategoriesSection from "@/src/components/websitepages/FeaturedCategoriesSection";
import HeroSection from "@/src/components/websitepages/HeroSection";
import OriginShowcaseSection from "@/src/components/websitepages/OriginShowcaseSection";
import RealFoodParallaxSection from "@/src/components/websitepages/RealFoodParallaxSection";
import "animate.css";

export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full bg-[#00652c]">
      <div className="sticky top-0 z-0 w-full">
        <HeroSection />
      </div>

      <div className="sticky top-0 z-10 w-full">
        <RealFoodParallaxSection />
      </div>

        {/* <div className="relative z-20 mt-2 w-full">
          <FeaturedCategoriesSection />
        </div> */}

      <OriginShowcaseSection />
    </main>
  );
}
