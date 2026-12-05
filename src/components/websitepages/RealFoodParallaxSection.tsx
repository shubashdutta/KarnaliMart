// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import Link from "next/link";

// type PyramidFoodItem = {
//   id: string;
//   label: string;
//   src: string;
//   href: string;
//   leftPct: number;
//   topPct: number;
//   revealAt: number;
//   risePx: number;
//   driftX: number;
//   parallaxY: number;
//   rotate: number;
//   sizeClass: string;
// };

// const PYRAMID_ITEMS: PyramidFoodItem[] = [
//   {
//     id: "cheese-ghee",
//     label: "Pure Ghee & Dairy",
//     src: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=oil-ghee",
//     leftPct: 34,
//     topPct: 15,
//     revealAt: 0.05,
//     risePx: 52,
//     driftX: -12,
//     parallaxY: -20,
//     rotate: -5,
//     sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
//   },
//   {
//     id: "poultry",
//     label: "Fresh Cuts",
//     src: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=meat-fish",
//     leftPct: 43,
//     topPct: 13,
//     revealAt: 0.09,
//     risePx: 58,
//     driftX: -7,
//     parallaxY: -26,
//     rotate: 3,
//     sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
//   },
//   {
//     id: "greens",
//     label: "Farm Greens",
//     src: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=veg-fruits",
//     leftPct: 54,
//     topPct: 14,
//     revealAt: 0.11,
//     risePx: 58,
//     driftX: 7,
//     parallaxY: -24,
//     rotate: -3,
//     sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
//   },
//   {
//     id: "spices-pack",
//     label: "Spices",
//     src: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=spices",
//     leftPct: 63,
//     topPct: 16,
//     revealAt: 0.15,
//     risePx: 52,
//     driftX: 12,
//     parallaxY: -18,
//     rotate: 5,
//     sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
//   },
//   {
//     id: "meat-cut",
//     label: "Prime Cuts",
//     src: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=meat-fish",
//     leftPct: 27,
//     topPct: 31,
//     revealAt: 0.17,
//     risePx: 50,
//     driftX: -14,
//     parallaxY: -14,
//     rotate: -6,
//     sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
//   },
//   {
//     id: "milk-carton",
//     label: "Fresh Milk",
//     src: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=dairy",
//     leftPct: 38,
//     topPct: 32,
//     revealAt: 0.21,
//     risePx: 50,
//     driftX: -7,
//     parallaxY: -12,
//     rotate: 2,
//     sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
//   },
//   {
//     id: "dal-bowl",
//     label: "Organic Dal",
//     src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=grains",
//     leftPct: 49,
//     topPct: 32,
//     revealAt: 0.23,
//     risePx: 50,
//     driftX: 0,
//     parallaxY: -15,
//     rotate: -2,
//     sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
//   },
//   {
//     id: "root-veg",
//     label: "Vegetables",
//     src: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=veg-fruits",
//     leftPct: 59,
//     topPct: 33,
//     revealAt: 0.25,
//     risePx: 50,
//     driftX: 7,
//     parallaxY: -12,
//     rotate: 4,
//     sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
//   },
//   {
//     id: "leafy-veg",
//     label: "Fresh Greens",
//     src: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=veg-fruits",
//     leftPct: 70,
//     topPct: 31,
//     revealAt: 0.27,
//     risePx: 50,
//     driftX: 14,
//     parallaxY: -14,
//     rotate: -4,
//     sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
//   },
//   {
//     id: "brown-rice",
//     label: "Unpolished Rice",
//     src: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=rice-flour",
//     leftPct: 36,
//     topPct: 50,
//     revealAt: 0.33,
//     risePx: 46,
//     driftX: -9,
//     parallaxY: -6,
//     rotate: 3,
//     sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
//   },
//   {
//     id: "red-rice",
//     label: "Red Rice",
//     src: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=rice-flour",
//     leftPct: 46,
//     topPct: 51,
//     revealAt: 0.37,
//     risePx: 46,
//     driftX: -4,
//     parallaxY: -8,
//     rotate: -3,
//     sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
//   },
//   {
//     id: "fruits-bowl",
//     label: "Fruits",
//     src: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=veg-fruits",
//     leftPct: 56,
//     topPct: 51,
//     revealAt: 0.39,
//     risePx: 46,
//     driftX: 4,
//     parallaxY: -8,
//     rotate: 4,
//     sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
//   },
//   {
//     id: "black-rice",
//     label: "Black Rice",
//     src: "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=rice-flour",
//     leftPct: 65,
//     topPct: 49,
//     revealAt: 0.42,
//     risePx: 46,
//     driftX: 9,
//     parallaxY: -6,
//     rotate: -4,
//     sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
//   },
//   {
//     id: "grains-mix",
//     label: "Heritage Grains",
//     src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=grains-pulses",
//     leftPct: 44,
//     topPct: 70,
//     revealAt: 0.48,
//     risePx: 40,
//     driftX: -5,
//     parallaxY: 4,
//     rotate: -3,
//     sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
//   },
//   {
//     id: "stone-flour",
//     label: "Whole Grains",
//     src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=rice-flour",
//     leftPct: 56,
//     topPct: 71,
//     revealAt: 0.52,
//     risePx: 40,
//     driftX: 5,
//     parallaxY: 6,
//     rotate: 4,
//     sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
//   },
// ];

// const RealFoodParallaxSection = () => {
//   const sectionRef = useRef<HTMLElement | null>(null);
//   const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
//   const headlineRef = useRef<HTMLHeadingElement | null>(null);
//   const bottomLabelRef = useRef<HTMLParagraphElement | null>(null);
//   const [activeId, setActiveId] = useState<string | null>(null);

//   useEffect(() => {
//     const prefersReducedMotion =
//       typeof window !== "undefined" &&
//       window.matchMedia("(prefers-reduced-motion: reduce)").matches;

//     if (prefersReducedMotion) {
//       if (headlineRef.current) {
//         headlineRef.current.style.opacity = "1";
//         headlineRef.current.style.transform = "none";
//       }
//       if (bottomLabelRef.current) {
//         bottomLabelRef.current.style.opacity = "1";
//         bottomLabelRef.current.style.transform = "none";
//       }
//       PYRAMID_ITEMS.forEach((item, idx) => {
//         const node = itemRefs.current[idx];
//         if (node) {
//           node.style.opacity = "1";
//           node.style.transform = `translate3d(-50%, -50%, 0) rotate(${item.rotate}deg)`;
//         }
//       });
//       return;
//     }

//     let rafId: number | null = null;

//     const updateScroll = () => {
//       rafId = null;
//       const el = sectionRef.current;
//       if (!el) return;

//       const rect = el.getBoundingClientRect();
//       const vh = window.innerHeight || 1;
//       const totalDistance = vh * 0.9 + rect.height * 0.5;
//       const currentDistance = vh - rect.top;
//       const p = Math.min(Math.max(currentDistance / totalDistance, 0), 1);

//       if (headlineRef.current) {
//         const hProg = Math.min(Math.max((p - 0.02) / 0.16, 0), 1);
//         const hEased = 1 - Math.pow(1 - hProg, 2.4);
//         const hParallaxY = (1 - hEased) * 24 - (p - 0.5) * 12;
//         headlineRef.current.style.opacity = String(Math.min(hProg * 1.4, 1));
//         headlineRef.current.style.transform = `translate3d(0, ${hParallaxY.toFixed(1)}px, 0)`;
//       }

//       if (bottomLabelRef.current) {
//         const bProg = Math.min(Math.max((p - 0.44) / 0.16, 0), 1);
//         const bEased = 1 - Math.pow(1 - bProg, 2.2);
//         const bOffsetY = (1 - bEased) * 18 - (p - 0.5) * 8;
//         bottomLabelRef.current.style.opacity = String(
//           Math.min(bProg * 1.35, 1),
//         );
//         bottomLabelRef.current.style.transform = `translate3d(0, ${bOffsetY.toFixed(1)}px, 0)`;
//       }

//       PYRAMID_ITEMS.forEach((item, idx) => {
//         const node = itemRefs.current[idx];
//         if (!node) return;

//         const localProgress = Math.min(
//           Math.max((p - item.revealAt) / 0.24, 0),
//           1,
//         );
//         const eased = 1 - Math.pow(1 - localProgress, 2.4);
//         const continuousOffset = (p - 0.5) * item.parallaxY;
//         const horizontalParallax = (p - 0.5) * (item.driftX * 0.16);
//         const translateX = (1 - eased) * item.driftX + horizontalParallax;
//         const translateY = (1 - eased) * item.risePx + continuousOffset;
//         const hoverBoost = node.dataset.hovered === "true" ? 1.09 : 1;
//         const scale = (0.83 + eased * 0.17) * hoverBoost;
//         const dynamicRotate =
//           item.rotate + (1 - eased) * (idx % 2 === 0 ? -4 : 4) + (p - 0.5) * 3;

//         node.style.opacity = String(Math.min(localProgress * 2.1, 1));
//         node.style.transform = `translate3d(calc(-50% + ${translateX.toFixed(1)}px), calc(-50% + ${translateY.toFixed(1)}px), 0) scale(${scale.toFixed(3)}) rotate(${dynamicRotate.toFixed(2)}deg)`;
//       });
//     };

//     const onScroll = () => {
//       if (rafId === null) {
//         rafId = window.requestAnimationFrame(updateScroll);
//       }
//     };

//     updateScroll();
//     window.addEventListener("scroll", onScroll, { passive: true });
//     window.addEventListener("resize", onScroll, { passive: true });

//     return () => {
//       if (rafId !== null) window.cancelAnimationFrame(rafId);
//       window.removeEventListener("scroll", onScroll);
//       window.removeEventListener("resize", onScroll);
//     };
//   }, []);

//   const activeItem = PYRAMID_ITEMS.find((item) => item.id === activeId);

//   return (
//     <section
//       ref={sectionRef}
//       aria-labelledby="organic-food-heading"
//       className="relative z-20 w-full overflow-hidden rounded-t-[32px] bg-[#166534] px-4 py-14 font-sans text-[#142019] shadow-[0_-18px_45px_rgba(0,0,0,0.2)] sm:px-8 lg:py-20"
//     >
//       <div className="mx-auto max-w-5xl">
//         <h2
//           id="organic-food-heading"
//           ref={headlineRef}
//           style={{ opacity: 0, willChange: "transform, opacity" }}
//           className="text-center font-sans text-3xl font-bold tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
//         >
//           <span className="block text-white">Buy Organic Food</span>
//           <span className="block italic text-white/75">from Karnali Mart</span>
//         </h2>

//         <div className="mt-8 border-t border-white/15 pt-3.5 sm:mt-10">
//           <div className="flex items-start justify-between gap-4">
//             <p className="max-w-[160px] text-left text-xs font-extrabold leading-tight text-yellow-300 sm:max-w-[225px] sm:text-[15px]">
//               Protein, Dal, Ghee &amp; Healthy Fats
//             </p>
//             <p className="max-w-[160px] text-right text-xs font-extrabold leading-tight text-amber-300 sm:max-w-[225px] sm:text-[15px]">
//               Vegetables &amp; Fruits
//             </p>
//           </div>
//         </div>

//         <div className="relative mx-auto mt-2 h-[350px] w-full max-w-4xl sm:h-[410px]">
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute left-1/2 top-[44%] h-[250px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-[48%] border border-white/15 sm:h-[290px] sm:w-[340px]"
//           />

//           {activeItem && (
//             <div className="pointer-events-none absolute left-1/2 top-1 z-40 -translate-x-1/2 rounded-full bg-[#064e3b] px-4 py-1 text-xs font-bold text-[#F6F8F4] shadow-md ring-1 ring-yellow-300/40">
//               {activeItem.label}
//             </div>
//           )}

//           {PYRAMID_ITEMS.map((item, idx) => {
//             const isHovered = activeId === item.id;

//             return (
//               <Link
//                 key={item.id}
//                 ref={(el) => {
//                   itemRefs.current[idx] = el;
//                 }}
//                 href={item.href}
//                 aria-label={item.label}
//                 data-hovered={isHovered ? "true" : "false"}
//                 onMouseEnter={() => setActiveId(item.id)}
//                 onMouseLeave={() => setActiveId(null)}
//                 onFocus={() => setActiveId(item.id)}
//                 onBlur={() => setActiveId(null)}
//                 style={{
//                   left: `${item.leftPct}%`,
//                   top: `${item.topPct}%`,
//                   opacity: 0,
//                   willChange: "transform, opacity",
//                 }}
//                 className={`group absolute z-10 overflow-hidden rounded-2xl bg-[#F8FAF6] transition-shadow duration-200 ${
//                   isHovered
//                     ? "z-30 shadow-[0_16px_32px_rgba(0,0,0,0.35)] ring-2 ring-yellow-300"
//                     : "shadow-[0_8px_22px_rgba(20,32,25,0.18)] ring-1 ring-white/20"
//                 } ${item.sizeClass}`}
//               >
//                 <img
//                   src={item.src}
//                   alt={item.label}
//                   loading="lazy"
//                   className="h-full w-full object-cover"
//                 />
//               </Link>
//             );
//           })}
//         </div>

//         <p
//           ref={bottomLabelRef}
//           style={{ opacity: 0, willChange: "transform, opacity" }}
//           className="-mt-3 text-center font-sans text-lg font-bold text-white sm:text-2xl"
//         >
//           Whole Grains
//         </p>
//       </div>
//     </section>
//   );
// };

// export default RealFoodParallaxSection;

"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type PyramidFoodItem = {
  id: string;
  label: string;
  src: string;
  href: string;
  targetXRatio: number; // 0 to 1 across canvas width
  targetYRatio: number; // 0 to 1 across canvas height
  dropDelay: number; // seconds before starting fall
  rotate: number;
  size: number; // base desktop size in px
};

const PYRAMID_ITEMS: PyramidFoodItem[] = [
  {
    id: "cheese-ghee",
    label: "Pure Ghee & Dairy",
    src: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=oil-ghee",
    targetXRatio: 0.35,
    targetYRatio: 0.25,
    dropDelay: 0.05,
    rotate: -6,
    size: 76,
  },
  {
    id: "poultry",
    label: "Fresh Cuts",
    src: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=meat-fish",
    targetXRatio: 0.44,
    targetYRatio: 0.22,
    dropDelay: 0.14,
    rotate: 4,
    size: 84,
  },
  {
    id: "greens",
    label: "Farm Greens",
    src: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=veg-fruits",
    targetXRatio: 0.54,
    targetYRatio: 0.23,
    dropDelay: 0.22,
    rotate: -4,
    size: 84,
  },
  {
    id: "spices-pack",
    label: "Spices",
    src: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=spices",
    targetXRatio: 0.63,
    targetYRatio: 0.26,
    dropDelay: 0.3,
    rotate: 6,
    size: 84,
  },
  {
    id: "meat-cut",
    label: "Prime Cuts",
    src: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=meat-fish",
    targetXRatio: 0.29,
    targetYRatio: 0.42,
    dropDelay: 0.38,
    rotate: -7,
    size: 84,
  },
  {
    id: "milk-carton",
    label: "Fresh Milk",
    src: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=dairy",
    targetXRatio: 0.39,
    targetYRatio: 0.43,
    dropDelay: 0.46,
    rotate: 3,
    size: 76,
  },
  {
    id: "dal-bowl",
    label: "Organic Dal",
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=grains",
    targetXRatio: 0.49,
    targetYRatio: 0.43,
    dropDelay: 0.54,
    rotate: -3,
    size: 76,
  },
  {
    id: "root-veg",
    label: "Vegetables",
    src: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=veg-fruits",
    targetXRatio: 0.59,
    targetYRatio: 0.44,
    dropDelay: 0.62,
    rotate: 5,
    size: 84,
  },
  {
    id: "leafy-veg",
    label: "Fresh Greens",
    src: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=veg-fruits",
    targetXRatio: 0.69,
    targetYRatio: 0.42,
    dropDelay: 0.7,
    rotate: -5,
    size: 76,
  },
  {
    id: "brown-rice",
    label: "Unpolished Rice",
    src: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=rice-flour",
    targetXRatio: 0.37,
    targetYRatio: 0.61,
    dropDelay: 0.78,
    rotate: 4,
    size: 76,
  },
  {
    id: "red-rice",
    label: "Red Rice",
    src: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=rice-flour",
    targetXRatio: 0.46,
    targetYRatio: 0.62,
    dropDelay: 0.86,
    rotate: -4,
    size: 84,
  },
  {
    id: "fruits-bowl",
    label: "Fruits",
    src: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=veg-fruits",
    targetXRatio: 0.56,
    targetYRatio: 0.62,
    dropDelay: 0.94,
    rotate: 5,
    size: 84,
  },
  {
    id: "black-rice",
    label: "Black Rice",
    src: "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=rice-flour",
    targetXRatio: 0.65,
    targetYRatio: 0.6,
    dropDelay: 1.02,
    rotate: -4,
    size: 76,
  },
  {
    id: "grains-mix",
    label: "Heritage Grains",
    src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=grains-pulses",
    targetXRatio: 0.44,
    targetYRatio: 0.79,
    dropDelay: 1.1,
    rotate: -3,
    size: 84,
  },
  {
    id: "stone-flour",
    label: "Whole Grains",
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=rice-flour",
    targetXRatio: 0.56,
    targetYRatio: 0.8,
    dropDelay: 1.18,
    rotate: 4,
    size: 84,
  },
];

interface BodyState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  settled: boolean;
  scale: number;
  img: HTMLImageElement | null;
  loaded: boolean;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

const RealFoodParallaxSection = () => {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bodiesRef = useRef<BodyState[]>([]);
  const hoveredIndexRef = useRef<number | null>(null);
  const hasStartedDropRef = useRef(false);
  const startTimeRef = useRef<number | null>(null);

  const [hoveredItem, setHoveredItem] = useState<PyramidFoodItem | null>(null);
  const [cursorPointer, setCursorPointer] = useState(false);

  const triggerDropSequence = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.clientWidth || 800;
    const height = canvas.clientHeight || 420;
    const isMobile = width < 640;

    bodiesRef.current = PYRAMID_ITEMS.map((item, idx) => {
      const size = isMobile ? Math.round(item.size * 0.78) : item.size;
      const startX = width * item.targetXRatio + (idx % 2 === 0 ? -18 : 18);
      const startY = -size - 24 - idx * 14;

      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = item.src;

      const body: BodyState = {
        x: startX,
        y: startY,
        vx: (idx % 2 === 0 ? 1 : -1) * 18,
        vy: 0,
        angle: ((idx % 3) - 1) * 0.25,
        vAngle: (idx % 2 === 0 ? 1 : -1) * 1.4,
        settled: false,
        scale: 1,
        img,
        loaded: false,
      };

      img.onload = () => {
        body.loaded = true;
      };

      return body;
    });

    hasStartedDropRef.current = true;
    startTimeRef.current = null;
  };

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasStartedDropRef.current) {
            triggerDropSequence();
          }
        });
      },
      { threshold: 0.2 },
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      if (
        canvas.width !== Math.floor(w * dpr) ||
        canvas.height !== Math.floor(h * dpr)
      ) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.033);
      lastTime = now;

      const width = canvas.clientWidth || 800;
      const height = canvas.clientHeight || 420;
      const isMobile = width < 640;

      ctx.clearRect(0, 0, width, height);

      // Subtle basket / bucket guide ring in the center (same green theme)
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(
        width * 0.5,
        height * 0.54,
        isMobile ? width * 0.38 : Math.min(width * 0.25, 215),
        isMobile ? height * 0.34 : height * 0.38,
        0,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
      ctx.restore();

      if (hasStartedDropRef.current && startTimeRef.current === null) {
        startTimeRef.current = now;
      }

      const elapsed =
        startTimeRef.current !== null ? (now - startTimeRef.current) / 1000 : 0;

      const bodies = bodiesRef.current;

      // Update falling & bouncing physics toward pyramid / basket spot
      bodies.forEach((body, idx) => {
        const item = PYRAMID_ITEMS[idx];
        if (elapsed < item.dropDelay) return;

        const size = isMobile ? Math.round(item.size * 0.78) : item.size;
        const half = size / 2;
        const targetX = width * item.targetXRatio;
        const targetY = height * item.targetYRatio;
        const targetAngle = (item.rotate * Math.PI) / 180;

        // Gravity pull + spring pull toward basket position
        const gravity = 760;
        body.vy += gravity * dt;

        const dx = targetX - body.x;
        const dy = targetY - body.y;

        // Soft horizontal & basket centering force while falling
        body.vx += dx * 7.5 * dt;
        body.vx *= Math.pow(0.18, dt);

        if (body.y > targetY) {
          // Cushion / bounce when landing in the basket area
          body.vy += dy * 38 * dt;
          body.vy *= Math.pow(0.06, dt);
        }

        // Floor guard
        const floorY = height - half - 8;
        if (body.y > floorY) {
          body.y = floorY;
          body.vy = -body.vy * 0.32;
        }

        body.x += body.vx * dt;
        body.y += body.vy * dt;

        // Angular settling
        const angleDiff = targetAngle - body.angle;
        body.vAngle += angleDiff * 16 * dt;
        body.vAngle *= Math.pow(0.08, dt);
        body.angle += body.vAngle * dt;

        // Hover scale smoothing
        const targetScale = hoveredIndexRef.current === idx ? 1.12 : 1;
        body.scale += (targetScale - body.scale) * Math.min(dt * 14, 1);
      });

      // Draw each card on canvas
      bodies.forEach((body, idx) => {
        const item = PYRAMID_ITEMS[idx];
        if (elapsed < item.dropDelay) return;

        const size = isMobile ? Math.round(item.size * 0.78) : item.size;
        const half = size / 2;
        const isHovered = hoveredIndexRef.current === idx;

        ctx.save();
        ctx.translate(body.x, body.y);
        ctx.rotate(body.angle);
        ctx.scale(body.scale, body.scale);

        // Card shadow
        ctx.shadowColor = isHovered
          ? "rgba(0, 0, 0, 0.42)"
          : "rgba(20, 32, 25, 0.25)";
        ctx.shadowBlur = isHovered ? 20 : 12;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = isHovered ? 10 : 6;

        drawRoundedRectPath(ctx, -half, -half, size, size, 14);
        ctx.fillStyle = "#F8FAF6";
        ctx.fill();

        // Clip inside rounded card for photo
        ctx.shadowColor = "transparent";
        ctx.save();
        drawRoundedRectPath(ctx, -half, -half, size, size, 14);
        ctx.clip();

        if (body.loaded && body.img) {
          ctx.drawImage(body.img, -half, -half, size, size);
        } else {
          ctx.fillStyle = "#E6F0E8";
          ctx.fillRect(-half, -half, size, size);
        }
        ctx.restore();

        // Border / hover ring
        drawRoundedRectPath(ctx, -half, -half, size, size, 14);
        ctx.lineWidth = isHovered ? 2.5 : 1;
        ctx.strokeStyle = isHovered
          ? "rgba(253, 224, 71, 0.95)"
          : "rgba(255, 255, 255, 0.35)";
        ctx.stroke();

        ctx.restore();
      });

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  const hitTest = (clientX: number, clientY: number): number | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;
    const isMobile = (canvas.clientWidth || 800) < 640;

    // Check from top-most rendered item (last index) to first
    for (let i = bodiesRef.current.length - 1; i >= 0; i--) {
      const body = bodiesRef.current[i];
      const item = PYRAMID_ITEMS[i];
      const size =
        (isMobile ? Math.round(item.size * 0.78) : item.size) * body.scale;
      const half = size / 2;
      if (
        px >= body.x - half &&
        px <= body.x + half &&
        py >= body.y - half &&
        py <= body.y + half
      ) {
        return i;
      }
    }
    return null;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const idx = hitTest(e.clientX, e.clientY);
    hoveredIndexRef.current = idx;
    if (idx !== null) {
      setHoveredItem(PYRAMID_ITEMS[idx]);
      setCursorPointer(true);
    } else {
      setHoveredItem(null);
      setCursorPointer(false);
    }
  };

  const handlePointerLeave = () => {
    hoveredIndexRef.current = null;
    setHoveredItem(null);
    setCursorPointer(false);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const idx = hitTest(e.clientX, e.clientY);
    if (idx === null) return;

    // Give a playful upward pop + navigate to category
    const body = bodiesRef.current[idx];
    if (body) {
      body.vy = -140;
      body.vAngle += (idx % 2 === 0 ? 1 : -1) * 4;
    }
    router.push(PYRAMID_ITEMS[idx].href);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="organic-food-heading"
      className="relative z-20 w-full overflow-hidden rounded-t-[32px] bg-[#166534] px-4 py-14 font-sans text-[#142019] shadow-[0_-18px_45px_rgba(0,0,0,0.2)] sm:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <h2
          id="organic-food-heading"
          className="text-center font-sans text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
        >
          <span className="block text-white">Buy Organic Food</span>
          <span className="block italic text-white/75">from Karnali Mart</span>
        </h2>

        <div className="mt-8 border-t border-white/15 pt-3.5 sm:mt-10">
          <div className="flex items-start justify-between gap-4">
            <p className="max-w-[160px] text-left text-xs font-extrabold leading-tight text-yellow-300 sm:max-w-[225px] sm:text-[15px]">
              Protein, Dal, Ghee &amp; Healthy Fats
            </p>
            <button
              type="button"
              onClick={triggerDropSequence}
              className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90 ring-1 ring-white/20 transition hover:bg-white/20"
            >
              Drop Again
            </button>
            <p className="max-w-[160px] text-right text-xs font-extrabold leading-tight text-amber-300 sm:max-w-[225px] sm:text-[15px]">
              Vegetables &amp; Fruits
            </p>
          </div>
        </div>

        <div className="relative mx-auto mt-2 h-[370px] w-full max-w-4xl sm:h-[430px]">
          {hoveredItem && (
            <div className="pointer-events-none absolute left-1/2 top-1 z-40 -translate-x-1/2 rounded-full bg-[#064e3b] px-4 py-1 text-xs font-bold text-[#F6F8F4] shadow-md ring-1 ring-yellow-300/40">
              {hoveredItem.label}
            </div>
          )}

          <canvas
            ref={canvasRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onClick={handleCanvasClick}
            className={`h-full w-full ${cursorPointer ? "cursor-pointer" : "cursor-default"}`}
          />
        </div>

        <p className="mt-2 text-center font-sans text-lg font-bold text-white sm:text-2xl">
          Whole Grains
        </p>
      </div>
    </section>
  );
};

export default RealFoodParallaxSection;
