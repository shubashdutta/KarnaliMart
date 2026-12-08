// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import type { StaticImageData } from "next/image";

// import HerosectionImage from "@/public/assets/images/Family Shopping at Karnali Mart.png";
// import {
//   ChevronLeft,
//   ChevronRight,
//   Pause,
//   Play,
//   Volume2,
//   VolumeX,
// } from "lucide-react";

// type SlideItem = {
//   id: number;
//   type: "video" | "image";
//   src: string | StaticImageData;
//   poster?: string;
//   href: string;
//   alt: string;
// };

// const HERO_SLIDES: SlideItem[] = [
//   {
//     id: 1,
//     type: "video",
//     src: "/assets/video/HeroSectionVideo.mp4",
//     href: "/products",
//     alt: "Karnali Mart Family Feast",
//   },
//   {
//     id: 2,
//     type: "image",
//     src: HerosectionImage,
//     href: "/products?category=dry-fruits",
//     alt: "Karnali Mart Dry Fruits Banner",
//   },
// ];

// const getMediaSrc = (src: string | StaticImageData) =>
//   typeof src === "string" ? src : src.src;

// const HeroSection = () => {
//   const [current, setCurrent] = useState(0);
//   const [isMuted, setIsMuted] = useState(true);
//   const [isPaused, setIsPaused] = useState(false);

//   const sectionRef = useRef<HTMLElement | null>(null);
//   const parallaxRef = useRef<HTMLDivElement | null>(null);
//   const parallaxYRef = useRef(0);
//   const videoRef = useRef<HTMLVideoElement | null>(null);

//   const activeSlide = HERO_SLIDES[current] ?? HERO_SLIDES[0];
//   const mediaSrc = getMediaSrc(activeSlide.src);
//   const isImageSlide = activeSlide.type === "image";

//   useEffect(() => {
//     const videoEl = videoRef.current;
//     if (activeSlide.type === "video" && videoEl) {
//       videoEl.muted = isMuted;
//       if (!isPaused) {
//         videoEl.play().catch(() => {});
//       } else {
//         videoEl.pause();
//       }
//     }
//   }, [current, activeSlide.type, mediaSrc, isMuted, isPaused]);

//   useEffect(() => {
//     let frameId: number | null = null;

//     const updateParallax = () => {
//       frameId = null;
//       const section = sectionRef.current;
//       if (!section) return;

//       const rect = section.getBoundingClientRect();
//       const windowHeight = window.innerHeight || 1;

//       if (rect.bottom > 0 && rect.top < windowHeight) {
//         const progress = Math.min(
//           Math.max((windowHeight - rect.top) / (windowHeight + rect.height), 0),
//           1,
//         );
//         const parallaxY = (progress - 0.5) * 24;
//         parallaxYRef.current = parallaxY;
//         if (parallaxRef.current) {
//           parallaxRef.current.style.transform = `translate3d(0, ${parallaxY}px, 0) scale(1.03)`;
//         }
//       }
//     };

//     const onScroll = () => {
//       if (frameId === null) {
//         frameId = window.requestAnimationFrame(updateParallax);
//       }
//     };

//     updateParallax();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     window.addEventListener("resize", onScroll);

//     return () => {
//       if (frameId !== null) {
//         window.cancelAnimationFrame(frameId);
//       }
//       window.removeEventListener("scroll", onScroll);
//       window.removeEventListener("resize", onScroll);
//     };
//   }, []);

//   const goToSlide = (nextIndex: number) => {
//     setIsPaused(false);
//     setCurrent(nextIndex);
//   };

//   const prevSlide = (e: React.MouseEvent<HTMLButtonElement>) => {
//     e.preventDefault();
//     e.stopPropagation();
//     goToSlide(current === 0 ? HERO_SLIDES.length - 1 : current - 1);
//   };

//   const nextSlide = (e: React.MouseEvent<HTMLButtonElement>) => {
//     e.preventDefault();
//     e.stopPropagation();
//     goToSlide(current === HERO_SLIDES.length - 1 ? 0 : current + 1);
//   };

//   const toggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsMuted((prev) => !prev);
//   };

//   const togglePlay = (e: React.MouseEvent<HTMLButtonElement>) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsPaused((prev) => !prev);
//   };

//   return (
//     <section
//       ref={sectionRef}
//       className={
//         isImageSlide
//           ? "relative h-[100svh] w-full overflow-hidden bg-[#f6efe2]"
//           : "hero-section"
//       }
//     >
//       <Link
//         href={activeSlide.href}
//         className={
//           isImageSlide
//             ? "group relative block h-full w-full"
//             : "hero-video-wrapper group block"
//         }
//       >
//         {isImageSlide ? (
//           <img
//             src={mediaSrc}
//             alt={activeSlide.alt}
//             className="block h-full w-full object-fill object-center [-webkit-mask-image:none] [mask-image:none]"
//           />
//         ) : (
//           <div
//             ref={(element) => {
//               parallaxRef.current = element;
//               if (element) {
//                 element.style.transform = `translate3d(0, ${parallaxYRef.current}px, 0) scale(1.03)`;
//               }
//             }}
//             className="h-full w-full transition-transform duration-200 ease-out will-change-transform"
//           >
//             <video
//               ref={videoRef}
//               src={mediaSrc}
//               poster={activeSlide.poster}
//               autoPlay
//               loop
//               muted={isMuted}
//               playsInline
//               preload="auto"
//               className="hero-video"
//             />
//           </div>
//         )}

//         {/* Minimal bottom media controls */}
//         <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex items-center justify-between px-4 sm:px-8">
//           <div className="pointer-events-auto flex items-center gap-2">
//             {activeSlide.type === "video" && (
//               <>
//                 <button
//                   type="button"
//                   onClick={togglePlay}
//                   aria-label={isPaused ? "Play video" : "Pause video"}
//                   className="flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-amber-300 backdrop-blur-md transition hover:scale-105 hover:bg-black/45"
//                 >
//                   {isPaused ? (
//                     <Play className="h-4 w-4 fill-current" />
//                   ) : (
//                     <Pause className="h-4 w-4 fill-current" />
//                   )}
//                 </button>

//                 <button
//                   type="button"
//                   onClick={toggleMute}
//                   aria-label={isMuted ? "Unmute video" : "Mute video"}
//                   className="flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/45"
//                 >
//                   {isMuted ? (
//                     <VolumeX className="h-4 w-4" />
//                   ) : (
//                     <Volume2 className="h-4 w-4 text-amber-300" />
//                   )}
//                 </button>
//               </>
//             )}
//           </div>

//           {HERO_SLIDES.length > 1 && (
//             <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-black/30 px-3 py-1.5 backdrop-blur-md">
//               {HERO_SLIDES.map((slide, idx) => (
//                 <button
//                   key={slide.id}
//                   type="button"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     e.stopPropagation();
//                     goToSlide(idx);
//                   }}
//                   aria-label={`Go to slide ${idx + 1}`}
//                   className={`h-2 rounded-full transition-all ${
//                     current === idx
//                       ? "w-7 bg-amber-400"
//                       : "w-2 bg-white/50 hover:bg-white/80"
//                   }`}
//                 />
//               ))}
//             </div>
//           )}
//         </div>
//       </Link>

//       {HERO_SLIDES.length > 1 && (
//         <>
//           <button
//             type="button"
//             onClick={prevSlide}
//             aria-label="Previous slide"
//             className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/30 p-2.5 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/45"
//           >
//             <ChevronLeft className="h-5 w-5" />
//           </button>

//           <button
//             type="button"
//             onClick={nextSlide}
//             aria-label="Next slide"
//             className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/30 p-2.5 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/45"
//           >
//             <ChevronRight className="h-5 w-5" />
//           </button>
//         </>
//       )}
//     </section>
//   );
// };

// export default HeroSection;

"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { StaticImageData } from "next/image";

import HerosectionImage from "@/public/assets/images/Family Shopping at Karnali Mart.png";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";

type SlideItem = {
  id: number;
  type: "video" | "image";
  src: string | StaticImageData;
  poster?: string;
  href: string;
  alt: string;
};

const HERO_SLIDES: SlideItem[] = [
  {
    id: 1,
    type: "video",
    src: "/assets/video/HeroSectionVideo.mp4",
    href: "/products",
    alt: "Karnali Mart Family Feast",
  },
  {
    id: 2,
    type: "image",
    src: HerosectionImage,
    href: "/products?category=dry-fruits",
    alt: "Karnali Mart Dry Fruits Banner",
  },
];

const getMediaSrc = (src: string | StaticImageData) =>
  typeof src === "string" ? src : src.src;

const HeroSection = () => {
  const [current, setCurrent] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const parallaxYRef = useRef(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeSlide = HERO_SLIDES[current] ?? HERO_SLIDES[0];
  const mediaSrc = getMediaSrc(activeSlide.src);
  const isImageSlide = activeSlide.type === "image";

  useEffect(() => {
    const videoEl = videoRef.current;
    if (activeSlide.type === "video" && videoEl) {
      videoEl.muted = isMuted;
      if (!isPaused) {
        videoEl.play().catch(() => {});
      } else {
        videoEl.pause();
      }
    }
  }, [current, activeSlide.type, mediaSrc, isMuted, isPaused]);

  useEffect(() => {
    let frameId: number | null = null;

    const updateParallax = () => {
      frameId = null;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight || 1;
      const isMobile = window.innerWidth < 640;

      if (rect.bottom > 0 && rect.top < windowHeight) {
        const progress = Math.min(
          Math.max((windowHeight - rect.top) / (windowHeight + rect.height), 0),
          1,
        );
        const maxShift = isMobile ? 8 : 24;
        const scaleVal = isMobile ? 1.01 : 1.03;
        const parallaxY = (progress - 0.5) * maxShift;
        parallaxYRef.current = parallaxY;
        if (parallaxRef.current) {
          parallaxRef.current.style.transform = `translate3d(0, ${parallaxY}px, 0) scale(${scaleVal})`;
        }
      }
    };

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const goToSlide = (nextIndex: number) => {
    setIsPaused(false);
    setCurrent(nextIndex);
  };

  const prevSlide = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    goToSlide(current === 0 ? HERO_SLIDES.length - 1 : current - 1);
  };

  const nextSlide = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    goToSlide(current === HERO_SLIDES.length - 1 ? 0 : current + 1);
  };

  const toggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsMuted((prev) => !prev);
  };

  const togglePlay = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsPaused((prev) => !prev);
  };

  return (
    <section
      ref={sectionRef}
      className="relative aspect-square w-full overflow-hidden bg-[#143625] sm:aspect-auto sm:h-[100svh]"
    >
      <div className="group relative block h-full w-full">
        {isImageSlide ? (
          <img
            src={mediaSrc}
            alt={activeSlide.alt}
            className="block h-full w-full object-cover object-[78%_center] sm:object-center [-webkit-mask-image:none] [mask-image:none]"
          />
        ) : (
          <div
            ref={(element) => {
              parallaxRef.current = element;
              if (element) {
                const scaleVal =
                  typeof window !== "undefined" && window.innerWidth < 640
                    ? 1.01
                    : 1.03;
                element.style.transform = `translate3d(0, ${parallaxYRef.current}px, 0) scale(${scaleVal})`;
              }
            }}
            className="h-full w-full transition-transform duration-200 ease-out will-change-transform"
          >
            <video
              ref={videoRef}
              src={mediaSrc}
              poster={activeSlide.poster}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="auto"
              className="block h-full w-full object-cover object-center"
            />
          </div>
        )}

        {/* Minimal bottom media controls */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex items-center justify-between px-3 sm:bottom-4 sm:px-8">
          <div className="pointer-events-auto flex items-center gap-2">
            {activeSlide.type === "video" && (
              <>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPaused ? "Play video" : "Pause video"}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-black/30 text-amber-300 backdrop-blur-md transition hover:scale-105 hover:bg-black/45 sm:h-9 sm:w-9"
                >
                  {isPaused ? (
                    <Play className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />
                  ) : (
                    <Pause className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/45 sm:h-9 sm:w-9"
                >
                  {isMuted ? (
                    <VolumeX className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5 text-amber-300 sm:h-4 sm:w-4" />
                  )}
                </button>
              </>
            )}
          </div>

          {HERO_SLIDES.length > 1 && (
            <div className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-1 backdrop-blur-md sm:gap-2 sm:px-3 sm:py-1.5">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    goToSlide(idx);
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all sm:h-2 ${
                    current === idx
                      ? "w-5 bg-amber-400 sm:w-7"
                      : "w-1.5 bg-white/50 hover:bg-white/80 sm:w-2"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {HERO_SLIDES.length > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/45 sm:left-4 sm:p-2.5"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/45 sm:right-4 sm:p-2.5"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </>
      )}
    </section>
  );
};

export default HeroSection;
