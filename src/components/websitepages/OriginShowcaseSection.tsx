// "use client";

// import React, { useRef } from "react";
// import Image, { type StaticImageData } from "next/image";
// import { motion, useScroll, useTransform } from "framer-motion";

// import shoopigImage from "@/public/assets/images/Family Shopping at Karnali Mart.png";

// import Homecoocking from "@/public/assets/images/Green Kurti, Kathmandu Through the Window.png";

// type MediaType = "image" | "video";

// interface Story {
//   eyebrow: string;
//   title: string;
//   highlight: string;
//   description: string;
//   mediaType?: MediaType;
//   src: string | StaticImageData;
//   poster?: string | StaticImageData;
//   alt: string;
//   scrollRange: [number, number, number];
// }

// type ScrollProgress = ReturnType<typeof useScroll>["scrollYProgress"];

// const STORIES: Story[] = [
//   {
//     eyebrow: "LOCAL TO KARNALI MART",
//     title: "From Karnali Fields.",
//     highlight: "To Karnali Mart.",
//     description:
//       "Pure grains, fresh harvests, and honest organic food—grown by Karnali farmers and brought straight to your kitchen.",
//     mediaType: "video",
//     src: "/assets/video/HappyFarmer.mp4",
//     poster: shoopigImage,
//     alt: "Happy farmer and natural food ingredients",
//     scrollRange: [0.2, 0.23, 0.48],
//   },
//   {
//     eyebrow: "OUR COMMUNITY",
//     title: "Organic Food from Karnali Mart.",
//     highlight: "to Your Kitchen.",
//     description:
//       "Karnali Mart brings you fresh, organic foods from Karnali’s farmers, including jimbu, timur, fapar, kodo, gahu, Marsi rice, and thousands of other organic products.",
//     mediaType: "image",
//     src: Homecoocking,
//     alt: "Beautiful agricultural farmland",
//     scrollRange: [0.53, 0.56, 0.71],
//   },
//   //   {
//   //     eyebrow: "OUR PROMISE",
//   //     title: "From Our Land.",
//   //     highlight: "To Your Home.",
//   //     description:
//   //       "Bringing Nepal's agricultural richness closer to every family through quality products, trusted sourcing and convenient shopping.",
//   //     mediaType: "image",
//   //     src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1600&q=90",
//   //     alt: "Fresh grocery products",
//   //     scrollRange: [0.76, 0.79, 0.94],
//   //   },
// ];

// const isVideoSource = (story: Story): boolean => {
//   if (story.mediaType) return story.mediaType === "video";
//   if (typeof story.src === "string") {
//     return /\.(mp4|webm|ogg)(\?.*)?$/i.test(story.src);
//   }
//   return false;
// };

// const resolvePosterUrl = (
//   poster: string | StaticImageData | undefined,
// ): string | undefined => {
//   if (!poster) return undefined;
//   return typeof poster === "string" ? poster : poster.src;
// };

// interface StoryStageProps {
//   story: Story;
//   index: number;
//   progress: ScrollProgress;
// }

// const StoryStage = ({ story, index, progress }: StoryStageProps) => {
//   const [start, enter] = story.scrollRange;
//   const nextStory = STORIES[index + 1];
//   const opacity = useTransform(progress, (value) =>
//     value >= start && (!nextStory || value < nextStory.scrollRange[0]) ? 1 : 0,
//   );
//   const textY = useTransform(progress, [start, enter], [24, 0], {
//     clamp: true,
//   });
//   const imageFirst = index % 2 === 1;
//   const showVideo = isVideoSource(story);

//   return (
//     <motion.div
//       style={{ opacity, pointerEvents: "none" }}
//       className="absolute inset-0 z-10 flex items-center justify-center px-5 sm:px-8 lg:px-12 will-change-[opacity]"
//     >
//       <div
//         className={`mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-7 lg:grid-cols-2 lg:gap-16 ${
//           imageFirst ? "lg:[&>div:first-child]:order-2" : ""
//         }`}
//       >
//         <motion.div
//           style={{ y: textY }}
//           className="flex flex-col items-start will-change-transform"
//         >
//           <h2 className="text-2xl font-medium leading-[1.2] tracking-tight text-[#1E3A1E] sm:text-3xl lg:text-6xl">
//             {story.title}
//             <span className="mt-1 block italic font-normal text-[#00652c]">
//               {story.highlight}
//             </span>
//           </h2>

//           <p className="mt-2 max-w-lg text-sm leading-7 text-[#1E3A1E]/75 sm:text-base sm:leading-8">
//             {story.description}
//           </p>

//           <div className="mt-8 flex items-center gap-4">
//             <span className="text-3xl font-semibold text-[#00652c]">
//               0{index + 2}
//             </span>
//             <span className="h-px w-12 bg-[#00652c]/40" />
//             <span className="text-[10px] font-bold tracking-[0.2em] text-[#1E3A1E]/60">
//               KARNALI MART
//             </span>
//           </div>
//         </motion.div>

//         <div className="relative h-[35vh] min-h-[230px] max-h-[480px] w-full lg:h-[min(62vh,480px)]">
//           <div className="absolute  rounded-[28px] border border-[#00652c]/15" />
//           <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#00652c] shadow-[0_20px_50px_rgba(6,78,59,0.22)] sm:rounded-3xl">
//             {showVideo && typeof story.src === "string" ? (
//               <video
//                 src={story.src}
//                 poster={resolvePosterUrl(story.poster)}
//                 aria-label={story.alt}
//                 autoPlay
//                 loop
//                 muted
//                 playsInline
//                 preload="metadata"
//                 className="h-full w-full object-cover object-center"
//               />
//             ) : (
//               <Image
//                 src={story.src}
//                 alt={story.alt}
//                 fill
//                 unoptimized
//                 sizes="(max-width: 1024px) 100vw, 50vw"
//                 className="object-cover object-center"
//               />
//             )}
//             <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102B20]/30 to-transparent" />
//           </div>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// interface ProgressSegmentProps {
//   index: number;
//   progress: ScrollProgress;
// }

// const ProgressSegment = ({ index, progress }: ProgressSegmentProps) => {
//   const start = index === 0 ? 0 : STORIES[index - 1].scrollRange[0];
//   const end =
//     index === 0 ? STORIES[0].scrollRange[0] : STORIES[index]?.scrollRange[0] ?? 1;
//   const scaleX = useTransform(progress, [start, end], [0, 1], {
//     clamp: true,
//   });

//   return (
//     <div className="h-1 w-8 overflow-hidden rounded-full bg-[#1E3A1E]/15 sm:w-12">
//       <motion.div
//         className="h-full rounded-full bg-[#00652c]"
//         style={{ scaleX, transformOrigin: "left" }}
//       />
//     </div>
//   );
// };

// const OriginShowcaseSection = () => {
//   const sectionRef = useRef<HTMLElement | null>(null);

//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ["start start", "end end"],
//   });

//   // First screen stays visible during the first part of scrolling.
//   const firstOpacity = useTransform(
//     scrollYProgress,
//     [0, 0.12, 0.18, 0.2],
//     [1, 1, 0, 0],
//   );

//   return (
//     <section
//       ref={sectionRef}
//       className="relative z-20 h-[500vh] w-full overflow-clip rounded-t-[28px] bg-gradient-to-b from-[#E9F1DC] via-[#DFE6DA] to-[#D6E1CE] text-[#1E3A1E] shadow-[0_-8px_24px_rgba(20,32,25,0.08)]"
//     >
//       <div className="sticky top-0 h-screen min-h-[600px] w-full overflow-hidden">
//         {/* BACKGROUND GLOWS */}
//         <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#84CC16]/20 blur-[100px]" />
//         <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#00652c]/15 blur-[110px]" />

//         <motion.div
//           style={{
//             opacity: firstOpacity,
//             pointerEvents: "none",
//           }}
//           className="absolute inset-0 z-20 flex flex-col items-center justify-start px-3 pt-4 sm:px-6 will-change-[opacity]"
//         >
//           <div className="mx-auto mt-6 w-full max-w-7xl">
//             <div className="relative h-[260px] w-full overflow-hidden rounded-2xl sm:h-[360px] lg:h-[640px]">
//               <Image
//                 src={shoopigImage}
//                 alt="Family Shopping at Karnali Mart"
//                 fill
//                 priority
//                 sizes="(max-width: 1280px) 100vw, 1280px"
//                 className="object-cover object-center"
//               />
//             </div>
//           </div>
//         </motion.div>

//         {/* STORY SCREENS */}
//         {STORIES.map((story, index) => (
//           <StoryStage
//             key={story.eyebrow}
//             story={story}
//             index={index}
//             progress={scrollYProgress}
//           />
//         ))}

//         {/* BOTTOM PROGRESS */}
//         <div className="absolute bottom-5 left-0 z-30 w-full px-5 sm:px-8 lg:px-12">
//           <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
//             <span className="text-[10px] font-bold tracking-[0.15em] text-[#1E3A1E]/60">
//               OUR STORY
//             </span>

//             <div className="flex flex-1 justify-end gap-2">
//               {Array.from({ length: STORIES.length + 1 }, (_, index) => (
//                 <ProgressSegment
//                   key={index}
//                   index={index}
//                   progress={scrollYProgress}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default OriginShowcaseSection;

"use client";

import React, { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

import shoopigImage from "@/public/assets/images/Family Shopping at Karnali Mart.png";
import Homecoocking from "@/public/assets/images/Green Kurti, Kathmandu Through the Window.png";

type MediaType = "image" | "video";

interface Story {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  mediaType?: MediaType;
  src: string | StaticImageData;
  poster?: string | StaticImageData;
  alt: string;
  threshold: number;
}

const STORIES: Story[] = [
  {
    eyebrow: "LOCAL TO KARNALI MART",
    title: "From Karnali Fields.",
    highlight: "To Karnali Mart.",
    description:
      "Pure grains, fresh harvests, and honest organic food—grown by Karnali farmers and brought straight to your kitchen.",
    mediaType: "video",
    src: "/assets/video/HappyFarmer.mp4",
    poster: shoopigImage,
    alt: "Happy farmer and natural food ingredients",
    threshold: 0.2,
  },
  {
    eyebrow: "OUR COMMUNITY",
    title: "Organic Food from Karnali Mart.",
    highlight: "to Your Kitchen.",
    description:
      "Karnali Mart brings you fresh, organic foods from Karnali’s farmers, including jimbu, timur, fapar, kodo, gahu, Marsi rice, and thousands of other organic products.",
    mediaType: "image",
    src: Homecoocking,
    alt: "Organic food from Karnali Mart in a Nepali home kitchen",
    threshold: 0.55,
  },
];

const isVideoSource = (story: Story): boolean => {
  if (story.mediaType) return story.mediaType === "video";
  if (typeof story.src === "string") {
    return /\.(mp4|webm|ogg)(\?.*)?$/i.test(story.src);
  }
  return false;
};

const resolvePosterUrl = (
  poster: string | StaticImageData | undefined,
): string | undefined => {
  if (!poster) return undefined;
  return typeof poster === "string" ? poster : poster.src;
};

const OriginShowcaseSection = () => {
  const [activeStage, setActiveStage] = useState<number>(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const syncStageFromProgress = (latest: number) => {
    let nextStage = 0;
    if (latest >= STORIES[1].threshold) {
      nextStage = 2;
    } else if (latest >= STORIES[0].threshold) {
      nextStage = 1;
    }
    setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
  };

  useMotionValueEvent(scrollYProgress, "change", syncStageFromProgress);

  useEffect(() => {
    syncStageFromProgress(scrollYProgress.get());
  }, [scrollYProgress]);

  const totalSteps = STORIES.length + 1; // 0: Shopping Image, 1: Farmers Video, 2: Organic Kitchen

  return (
    <section
      ref={sectionRef}
      className="relative z-20 h-[360vh] w-full overflow-clip rounded-t-[28px] bg-gradient-to-b from-[#E9F1DC] via-[#DFE6DA] to-[#D6E1CE] text-[#1E3A1E] shadow-[0_-8px_24px_rgba(20,32,25,0.08)]"
    >
      <div className="sticky top-0 h-screen min-h-[600px] w-full overflow-hidden">
        {/* BACKGROUND GLOWS */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#84CC16]/20 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#00652c]/15 blur-[110px]" />

        {/* STAGE 0: FIRST SHOPPING IMAGE */}
        <motion.div
          animate={{
            opacity: activeStage === 0 ? 1 : 0,
            y: activeStage === 0 ? 0 : -16,
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          style={{
            pointerEvents: activeStage === 0 ? "auto" : "none",
          }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-start px-3 pt-4 sm:px-6"
        >
          <div className="mx-auto mt-6 w-full max-w-7xl">
            <div className="relative h-[260px] w-full overflow-hidden rounded-2xl sm:h-[360px] lg:h-[640px]">
              <Image
                src={shoopigImage}
                alt="Family Shopping at Karnali Mart"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </motion.div>

        {/* STORY STAGES (STAGE 1 & STAGE 2) */}
        {STORIES.map((story, index) => {
          const stageNumber = index + 1;
          const isActive = activeStage === stageNumber;
          const imageFirst = index % 2 === 1;
          const showVideo = isVideoSource(story);

          return (
            // <motion.div
            //   key={story.eyebrow}
            //   animate={{
            //     opacity: isActive ? 1 : 0,
            //     y: isActive ? 0 : 18,
            //   }}
            //   transition={{ duration: 0.28, ease: "easeOut" }}
            //   style={{
            //     pointerEvents: isActive ? "auto" : "none",
            //   }}
            //   className="absolute inset-0 z-10 flex items-center justify-center px-5 sm:px-8 lg:px-12"
            // >
            //   <div
            //     className={`mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-7 lg:grid-cols-2 lg:gap-16 ${
            //       imageFirst ? "lg:[&>div:first-child]:order-2" : ""
            //     }`}
            //   >
            //     <div className="flex flex-col items-start">
            //       <h2 className="text-2xl font-medium leading-[1.2] tracking-tight text-[#1E3A1E] sm:text-3xl lg:text-6xl">
            //         {story.title}
            //         <span className="mt-1 block italic font-normal text-[#00652c]">
            //           {story.highlight}
            //         </span>
            //       </h2>

            //       <p className="mt-2 max-w-lg text-sm leading-7 text-[#1E3A1E]/80 sm:text-base sm:leading-8">
            //         {story.description}
            //       </p>
            //     </div>

            //     <div className="relative h-[35vh] min-h-[230px] max-h-[480px] w-full lg:h-[min(62vh,480px)]">
            //       <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#00652c] shadow-[0_20px_50px_rgba(6,78,59,0.22)] sm:rounded-3xl">
            //         {showVideo && typeof story.src === "string" ? (
            //           <video
            //             src={story.src}
            //             poster={resolvePosterUrl(story.poster)}
            //             aria-label={story.alt}
            //             autoPlay
            //             loop
            //             muted
            //             playsInline
            //             preload="metadata"
            //             className="h-full w-full object-cover object-center"
            //           />
            //         ) : (
            //           <Image
            //             src={story.src}
            //             alt={story.alt}
            //             fill
            //             unoptimized
            //             sizes="(max-width: 1024px) 100vw, 50vw"
            //             className="object-cover object-center"
            //           />
            //         )}
            //         <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102B20]/20 to-transparent" />
            //       </div>
            //     </div>
            //   </div>
            // </motion.div>

            <motion.div
              key={story.eyebrow}
              animate={{
                opacity: isActive ? 1 : 0,
              }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              style={{
                pointerEvents: isActive ? "auto" : "none",
              }}
              className="absolute inset-0 z-10 flex items-center justify-center px-5 sm:px-8 lg:px-12"
            >
              <div
                className={`mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-7 lg:grid-cols-2 lg:gap-16 ${
                  imageFirst ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                {/* TEXT COMES FROM LEFT */}
                <motion.div
                  animate={{
                    opacity: isActive ? 1 : 0,
                    x: isActive ? 0 : -40,
                  }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-start will-change-transform"
                >
                  <h2 className="text-2xl font-medium leading-[1.2] tracking-tight text-[#1E3A1E] sm:text-3xl lg:text-6xl">
                    {story.title}
                    <span className="mt-1 block italic font-normal text-[#00652c]">
                      {story.highlight}
                    </span>
                  </h2>

                  <p className="mt-2 max-w-lg text-sm leading-7 text-[#1E3A1E]/80 sm:text-base sm:leading-8">
                    {story.description}
                  </p>
                </motion.div>

                {/* IMAGE / VIDEO COMES FROM RIGHT */}
                <motion.div
                  animate={{
                    opacity: isActive ? 1 : 0,
                    x: isActive ? 0 : 40,
                  }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-[35vh] min-h-[230px] max-h-[480px] w-full lg:h-[min(62vh,480px)] will-change-transform"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#00652c] shadow-[0_20px_50px_rgba(6,78,59,0.22)] sm:rounded-3xl">
                    {showVideo && typeof story.src === "string" ? (
                      <video
                        src={story.src}
                        poster={resolvePosterUrl(story.poster)}
                        aria-label={story.alt}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <Image
                        src={story.src}
                        alt={story.alt}
                        fill
                        unoptimized
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-center"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102B20]/20 to-transparent" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          );
        })}

        {/* BOTTOM STEP BARS (ACTIVE STEP IS SOLID GREEN) */}
        <div className="absolute bottom-5 left-0 z-30 w-full px-5 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <div className="flex flex-1 justify-end gap-2">
              {Array.from({ length: totalSteps }, (_, idx) => {
                const isFilled = idx <= activeStage;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    aria-label={`Story step ${idx + 1}`}
                    className="h-1.5 w-10 overflow-hidden rounded-full bg-[#1E3A1E]/15 transition-colors sm:w-14"
                  >
                    <div
                      className={`h-full rounded-full bg-[#00652c] transition-all duration-300 ${
                        isFilled ? "w-full" : "w-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OriginShowcaseSection;
