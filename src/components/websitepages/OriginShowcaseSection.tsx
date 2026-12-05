// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import Image, { type StaticImageData } from "next/image";
// import { motion, useScroll, useMotionValueEvent } from "framer-motion";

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
//   threshold: number;
// }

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
//     threshold: 0.2,
//   },
//   {
//     eyebrow: "OUR COMMUNITY",
//     title: "Organic Food from Karnali Mart.",
//     highlight: "to Your Kitchen.",
//     description:
//       "Karnali Mart brings you fresh, organic foods from Karnali’s farmers, including jimbu, timur, fapar, kodo, gahu, Marsi rice, and thousands of other organic products.",
//     mediaType: "image",
//     src: Homecoocking,
//     alt: "Organic food from Karnali Mart in a Nepali home kitchen",
//     threshold: 0.55,
//   },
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

// const OriginShowcaseSection = () => {
//   const [activeStage, setActiveStage] = useState<number>(0);
//   const sectionRef = useRef<HTMLElement | null>(null);

//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ["start start", "end end"],
//   });

//   const syncStageFromProgress = (latest: number) => {
//     let nextStage = 0;
//     if (latest >= STORIES[1].threshold) {
//       nextStage = 2;
//     } else if (latest >= STORIES[0].threshold) {
//       nextStage = 1;
//     }
//     setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
//   };

//   useMotionValueEvent(scrollYProgress, "change", syncStageFromProgress);

//   useEffect(() => {
//     syncStageFromProgress(scrollYProgress.get());
//   }, [scrollYProgress]);

//   const totalSteps = STORIES.length + 1; // 0: Shopping Image, 1: Farmers Video, 2: Organic Kitchen

//   return (
//     <section
//       ref={sectionRef}
//       className="relative z-20 h-[360vh] w-full overflow-clip rounded-t-[28px] bg-gradient-to-b from-[#E9F1DC] via-[#DFE6DA] to-[#D6E1CE] text-[#1E3A1E] shadow-[0_-8px_24px_rgba(20,32,25,0.08)]"
//     >
//       <div className="sticky top-0 h-screen min-h-[600px] w-full overflow-hidden">
//         {/* BACKGROUND GLOWS */}
//         <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#84CC16]/20 blur-[100px]" />
//         <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#00652c]/15 blur-[110px]" />

//         {/* STAGE 0: FIRST SHOPPING IMAGE */}
//         <motion.div
//           animate={{
//             opacity: activeStage === 0 ? 1 : 0,
//             y: activeStage === 0 ? 0 : -16,
//           }}
//           transition={{ duration: 0.25, ease: "easeOut" }}
//           style={{
//             pointerEvents: activeStage === 0 ? "auto" : "none",
//           }}
//           className="absolute inset-0 z-20 flex flex-col items-center justify-start px-3 pt-4 sm:px-6"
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

//         {/* STORY STAGES (STAGE 1 & STAGE 2) */}
//         {STORIES.map((story, index) => {
//           const stageNumber = index + 1;
//           const isActive = activeStage === stageNumber;
//           const imageFirst = index % 2 === 1;
//           const showVideo = isVideoSource(story);

//           return (
//             // <motion.div
//             //   key={story.eyebrow}
//             //   animate={{
//             //     opacity: isActive ? 1 : 0,
//             //     y: isActive ? 0 : 18,
//             //   }}
//             //   transition={{ duration: 0.28, ease: "easeOut" }}
//             //   style={{
//             //     pointerEvents: isActive ? "auto" : "none",
//             //   }}
//             //   className="absolute inset-0 z-10 flex items-center justify-center px-5 sm:px-8 lg:px-12"
//             // >
//             //   <div
//             //     className={`mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-7 lg:grid-cols-2 lg:gap-16 ${
//             //       imageFirst ? "lg:[&>div:first-child]:order-2" : ""
//             //     }`}
//             //   >
//             //     <div className="flex flex-col items-start">
//             //       <h2 className="text-2xl font-medium leading-[1.2] tracking-tight text-[#1E3A1E] sm:text-3xl lg:text-6xl">
//             //         {story.title}
//             //         <span className="mt-1 block italic font-normal text-[#00652c]">
//             //           {story.highlight}
//             //         </span>
//             //       </h2>

//             //       <p className="mt-2 max-w-lg text-sm leading-7 text-[#1E3A1E]/80 sm:text-base sm:leading-8">
//             //         {story.description}
//             //       </p>
//             //     </div>

//             //     <div className="relative h-[35vh] min-h-[230px] max-h-[480px] w-full lg:h-[min(62vh,480px)]">
//             //       <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#00652c] shadow-[0_20px_50px_rgba(6,78,59,0.22)] sm:rounded-3xl">
//             //         {showVideo && typeof story.src === "string" ? (
//             //           <video
//             //             src={story.src}
//             //             poster={resolvePosterUrl(story.poster)}
//             //             aria-label={story.alt}
//             //             autoPlay
//             //             loop
//             //             muted
//             //             playsInline
//             //             preload="metadata"
//             //             className="h-full w-full object-cover object-center"
//             //           />
//             //         ) : (
//             //           <Image
//             //             src={story.src}
//             //             alt={story.alt}
//             //             fill
//             //             unoptimized
//             //             sizes="(max-width: 1024px) 100vw, 50vw"
//             //             className="object-cover object-center"
//             //           />
//             //         )}
//             //         <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102B20]/20 to-transparent" />
//             //       </div>
//             //     </div>
//             //   </div>
//             // </motion.div>

//             <motion.div
//               key={story.eyebrow}
//               animate={{
//                 opacity: isActive ? 1 : 0,
//               }}
//               transition={{ duration: 0.25, ease: "easeOut" }}
//               style={{
//                 pointerEvents: isActive ? "auto" : "none",
//               }}
//               className="absolute inset-0 z-10 flex items-center justify-center px-5 sm:px-8 lg:px-12"
//             >
//               <div
//                 className={`mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-7 lg:grid-cols-2 lg:gap-16 ${
//                   imageFirst ? "lg:[&>div:first-child]:order-2" : ""
//                 }`}
//               >
//                 {/* TEXT COMES FROM LEFT */}
//                 <motion.div
//                   animate={{
//                     opacity: isActive ? 1 : 0,
//                     x: isActive ? 0 : -40,
//                   }}
//                   transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
//                   className="flex flex-col items-start will-change-transform"
//                 >
//                   <h2 className="text-2xl font-medium leading-[1.2] tracking-tight text-[#1E3A1E] sm:text-3xl lg:text-6xl">
//                     {story.title}
//                     <span className="mt-1 block italic font-normal text-[#00652c]">
//                       {story.highlight}
//                     </span>
//                   </h2>

//                   <p className="mt-2 max-w-lg text-sm leading-7 text-[#1E3A1E]/80 sm:text-base sm:leading-8">
//                     {story.description}
//                   </p>
//                 </motion.div>

//                 {/* IMAGE / VIDEO COMES FROM RIGHT */}
//                 <motion.div
//                   animate={{
//                     opacity: isActive ? 1 : 0,
//                     x: isActive ? 0 : 40,
//                   }}
//                   transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
//                   className="relative h-[35vh] min-h-[230px] max-h-[480px] w-full lg:h-[min(62vh,480px)] will-change-transform"
//                 >
//                   <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#00652c] shadow-[0_20px_50px_rgba(6,78,59,0.22)] sm:rounded-3xl">
//                     {showVideo && typeof story.src === "string" ? (
//                       <video
//                         src={story.src}
//                         poster={resolvePosterUrl(story.poster)}
//                         aria-label={story.alt}
//                         autoPlay
//                         loop
//                         muted
//                         playsInline
//                         preload="metadata"
//                         className="h-full w-full object-cover object-center"
//                       />
//                     ) : (
//                       <Image
//                         src={story.src}
//                         alt={story.alt}
//                         fill
//                         unoptimized
//                         sizes="(max-width: 1024px) 100vw, 50vw"
//                         className="object-cover object-center"
//                       />
//                     )}
//                     <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102B20]/20 to-transparent" />
//                   </div>
//                 </motion.div>
//               </div>
//             </motion.div>
//           );
//         })}

//         {/* BOTTOM STEP BARS (ACTIVE STEP IS SOLID GREEN) */}
//         <div className="absolute bottom-5 left-0 z-30 w-full px-5 sm:px-8 lg:px-12">
//           <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
//             <div className="flex flex-1 justify-end gap-2">
//               {Array.from({ length: totalSteps }, (_, idx) => {
//                 const isFilled = idx <= activeStage;
//                 return (
//                   <button
//                     key={idx}
//                     type="button"
//                     onClick={() => setActiveStage(idx)}
//                     aria-label={`Story step ${idx + 1}`}
//                     className="h-1.5 w-10 overflow-hidden rounded-full bg-[#1E3A1E]/15 transition-colors sm:w-14"
//                   >
//                     <div
//                       className={`h-full rounded-full bg-[#00652c] transition-all duration-300 ${
//                         isFilled ? "w-full" : "w-0"
//                       }`}
//                     />
//                   </button>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default OriginShowcaseSection;

"use client";

import React, { useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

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
  range: [number, number, number, number]; // [flipInStart, peakStart, peakEnd, flipOutEnd]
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
    range: [0.16, 0.3, 0.48, 0.6],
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
    range: [0.56, 0.7, 0.96, 1],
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

interface StorySlideProps {
  story: Story;
  index: number;
  smoothProgress: MotionValue<number>;
}

const StorySlide = ({ story, index, smoothProgress }: StorySlideProps) => {
  const [inStart, peakStart, peakEnd, outEnd] = story.range;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const imageFirst = index % 2 === 1;
  const showVideo = isVideoSource(story);
  const isLast = index === STORIES.length - 1;

  const rotateY = useTransform(
    smoothProgress,
    [inStart, peakStart, peakEnd, outEnd],
    isLast ? [-82, 0, 0, 0] : [-82, 0, 0, -92],
    { clamp: true },
  );

  const opacity = useTransform(
    smoothProgress,
    [inStart, peakStart, peakEnd, outEnd],
    isLast ? [0, 1, 1, 1] : [0, 1, 1, 0],
    { clamp: true },
  );

  const scale = useTransform(
    smoothProgress,
    [inStart, peakStart, peakEnd, outEnd],
    isLast ? [0.96, 1, 1, 1] : [0.96, 1, 1, 0.96],
    { clamp: true },
  );

  const pointerEvents = useTransform(smoothProgress, (v) => {
    const active = v >= inStart + 0.05 && v <= (isLast ? 1.05 : outEnd - 0.05);
    return active ? "auto" : "none";
  });

  useEffect(() => {
    if (!showVideo) return;

    const syncPlayback = (v: number) => {
      const video = videoRef.current;
      if (!video) return;
      const inRange = v >= inStart && v <= outEnd + 0.03;
      if (inRange && video.paused) {
        video.play().catch(() => {});
      } else if (!inRange && !video.paused) {
        video.pause();
      }
    };

    syncPlayback(smoothProgress.get());
    const unsubscribe = smoothProgress.on("change", syncPlayback);
    return () => unsubscribe();
  }, [showVideo, smoothProgress, inStart, outEnd]);

  return (
    <motion.div
      style={{
        opacity,
        rotateY,
        scale,
        pointerEvents,
        transformOrigin: "left center",
        transformStyle: "preserve-3d",
      }}
      className="absolute inset-0 z-10 flex items-center justify-center px-5 sm:px-8 lg:px-12 will-change-transform"
    >
      <div
        className={`mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-7 lg:grid-cols-2 lg:gap-16 ${
          imageFirst ? "lg:[&>div:first-child]:order-2" : ""
        }`}
      >
        <div className="flex flex-col items-start">
          <span className="mb-2 text-[11px] font-semibold tracking-[0.18em] text-[#00652c]/80">
            {story.eyebrow}
          </span>
          <h2 className="text-2xl font-medium leading-[1.2] tracking-tight text-[#1E3A1E] sm:text-3xl lg:text-6xl">
            {story.title}
            <span className="mt-1 block italic font-normal text-[#00652c]">
              {story.highlight}
            </span>
          </h2>

          <p className="mt-3 max-w-lg text-sm leading-7 text-[#1E3A1E]/80 sm:text-base sm:leading-8">
            {story.description}
          </p>
        </div>

        <div className="relative h-[35vh] min-h-[230px] max-h-[480px] w-full lg:h-[min(62vh,480px)]">
          <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#00652c] shadow-[0_20px_50px_rgba(6,78,59,0.2)] sm:rounded-3xl">
            {showVideo && typeof story.src === "string" ? (
              <video
                ref={videoRef}
                src={story.src}
                poster={resolvePosterUrl(story.poster)}
                aria-label={story.alt}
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
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102B20]/20 to-transparent" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const OriginShowcaseSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.75,
    restDelta: 0.0005,
  });

  const firstRotateY = useTransform(smoothProgress, [0.02, 0.22], [0, -92], {
    clamp: true,
  });
  const firstOpacity = useTransform(
    smoothProgress,
    [0.02, 0.16, 0.22],
    [1, 1, 0],
    { clamp: true },
  );
  const firstScale = useTransform(smoothProgress, [0.02, 0.22], [1, 0.96], {
    clamp: true,
  });

  const bar0Scale = useTransform(smoothProgress, [0, 0.22], [0, 1], {
    clamp: true,
  });
  const bar1Scale = useTransform(smoothProgress, [0.22, 0.6], [0, 1], {
    clamp: true,
  });
  const bar2Scale = useTransform(smoothProgress, [0.6, 0.98], [0, 1], {
    clamp: true,
  });

  const scrollToProgress = (targetProgress: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top =
      el.offsetTop + (el.offsetHeight - window.innerHeight) * targetProgress;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Karnali Mart origin story"
      className="relative z-20 h-[380vh] w-full overflow-clip rounded-t-[28px] bg-gradient-to-b from-[#E9F1DC] via-[#DFE6DA] to-[#D6E1CE] text-[#1E3A1E] shadow-[0_-8px_24px_rgba(20,32,25,0.08)]"
    >
      <div
        style={{ perspective: "1800px" }}
        className="sticky top-0 h-screen min-h-[600px] w-full overflow-hidden"
      >
        {/* STAGE 0: FIRST SHOPPING IMAGE */}
        <motion.div
          style={{
            opacity: firstOpacity,
            rotateY: firstRotateY,
            scale: firstScale,
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
          }}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-start px-3 pt-4 sm:px-6 will-change-transform"
        >
          <div className="mx-auto mt-6 w-full max-w-7xl">
            <div className="relative h-[260px] w-full overflow-hidden rounded-2xl shadow-[0_24px_55px_rgba(30,58,30,0.18)] sm:h-[360px] lg:h-[640px]">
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

        {/* STORY STAGES */}
        {STORIES.map((story, index) => (
          <StorySlide
            key={story.eyebrow}
            story={story}
            index={index}
            smoothProgress={smoothProgress}
          />
        ))}

        {/* BOTTOM STEP BARS */}
        <div className="absolute bottom-5 left-0 z-30 w-full px-5 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <span className="text-[10px] font-bold tracking-[0.15em] text-[#1E3A1E]/60">
              OUR STORY
            </span>
            <div className="flex flex-1 justify-end gap-2">
              {[
                { scale: bar0Scale, target: 0.04 },
                { scale: bar1Scale, target: 0.36 },
                { scale: bar2Scale, target: 0.74 },
              ].map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToProgress(item.target)}
                  aria-label={`Story step ${idx + 1}`}
                  className="h-1.5 w-10 cursor-pointer overflow-hidden rounded-full bg-[#1E3A1E]/15 transition-colors hover:bg-[#1E3A1E]/25 sm:w-14"
                >
                  <motion.div
                    style={{ scaleX: item.scale, transformOrigin: "left" }}
                    className="h-full w-full rounded-full bg-[#00652c]"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OriginShowcaseSection;
