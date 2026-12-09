// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import { useRouter } from "next/navigation";
// import { useGetServiceList } from "@/src/hooks/useCategory";

// type PyramidFoodItem = {
//   id: string;
//   label: string;
//   src: string;
//   href: string;
//   targetXRatio: number; // 0 to 1 across canvas width
//   targetYRatio: number; // 0 to 1 across canvas height
//   dropDelay: number; // seconds before starting fall
//   rotate: number;
//   size: number; // base desktop size in px
// };

// const PYRAMID_ITEMS: PyramidFoodItem[] = [
//   {
//     id: "cheese-ghee",
//     label: "Pure Ghee & Dairy",
//     src: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=oil-ghee",
//     targetXRatio: 0.35,
//     targetYRatio: 0.25,
//     dropDelay: 0.05,
//     rotate: -6,
//     size: 76,
//   },
//   {
//     id: "poultry",
//     label: "Fresh Cuts",
//     src: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=meat-fish",
//     targetXRatio: 0.44,
//     targetYRatio: 0.22,
//     dropDelay: 0.14,
//     rotate: 4,
//     size: 84,
//   },
//   {
//     id: "greens",
//     label: "Farm Greens",
//     src: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=veg-fruits",
//     targetXRatio: 0.54,
//     targetYRatio: 0.23,
//     dropDelay: 0.22,
//     rotate: -4,
//     size: 84,
//   },
//   {
//     id: "spices-pack",
//     label: "Spices",
//     src: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=spices",
//     targetXRatio: 0.63,
//     targetYRatio: 0.26,
//     dropDelay: 0.3,
//     rotate: 6,
//     size: 84,
//   },
//   {
//     id: "meat-cut",
//     label: "Prime Cuts",
//     src: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=meat-fish",
//     targetXRatio: 0.29,
//     targetYRatio: 0.42,
//     dropDelay: 0.38,
//     rotate: -7,
//     size: 84,
//   },
//   {
//     id: "milk-carton",
//     label: "Fresh Milk",
//     src: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=dairy",
//     targetXRatio: 0.39,
//     targetYRatio: 0.43,
//     dropDelay: 0.46,
//     rotate: 3,
//     size: 76,
//   },
//   {
//     id: "dal-bowl",
//     label: "Organic Dal",
//     src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=grains",
//     targetXRatio: 0.49,
//     targetYRatio: 0.43,
//     dropDelay: 0.54,
//     rotate: -3,
//     size: 76,
//   },
//   {
//     id: "root-veg",
//     label: "Vegetables",
//     src: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=veg-fruits",
//     targetXRatio: 0.59,
//     targetYRatio: 0.44,
//     dropDelay: 0.62,
//     rotate: 5,
//     size: 84,
//   },
//   {
//     id: "leafy-veg",
//     label: "Fresh Greens",
//     src: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=veg-fruits",
//     targetXRatio: 0.69,
//     targetYRatio: 0.42,
//     dropDelay: 0.7,
//     rotate: -5,
//     size: 76,
//   },
//   {
//     id: "brown-rice",
//     label: "Unpolished Rice",
//     src: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=rice-flour",
//     targetXRatio: 0.37,
//     targetYRatio: 0.61,
//     dropDelay: 0.78,
//     rotate: 4,
//     size: 76,
//   },
//   {
//     id: "red-rice",
//     label: "Red Rice",
//     src: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=rice-flour",
//     targetXRatio: 0.46,
//     targetYRatio: 0.62,
//     dropDelay: 0.86,
//     rotate: -4,
//     size: 84,
//   },
//   {
//     id: "fruits-bowl",
//     label: "Fruits",
//     src: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=veg-fruits",
//     targetXRatio: 0.56,
//     targetYRatio: 0.62,
//     dropDelay: 0.94,
//     rotate: 5,
//     size: 84,
//   },
//   {
//     id: "black-rice",
//     label: "Black Rice",
//     src: "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=rice-flour",
//     targetXRatio: 0.65,
//     targetYRatio: 0.6,
//     dropDelay: 1.02,
//     rotate: -4,
//     size: 76,
//   },
//   {
//     id: "grains-mix",
//     label: "Heritage Grains",
//     src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=grains-pulses",
//     targetXRatio: 0.44,
//     targetYRatio: 0.79,
//     dropDelay: 1.1,
//     rotate: -3,
//     size: 84,
//   },
//   {
//     id: "stone-flour",
//     label: "Whole Grains",
//     src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80",
//     href: "/products?category=rice-flour",
//     targetXRatio: 0.56,
//     targetYRatio: 0.8,
//     dropDelay: 1.18,
//     rotate: 4,
//     size: 84,
//   },
// ];

// interface BodyState {
//   x: number;
//   y: number;
//   vx: number;
//   vy: number;
//   angle: number;
//   vAngle: number;
//   settled: boolean;
//   scale: number;
//   img: HTMLImageElement | null;
//   loaded: boolean;
// }

// function drawRoundedRectPath(
//   ctx: CanvasRenderingContext2D,
//   x: number,
//   y: number,
//   w: number,
//   h: number,
//   r: number,
// ) {
//   const radius = Math.min(r, w / 2, h / 2);
//   ctx.beginPath();
//   ctx.moveTo(x + radius, y);
//   ctx.arcTo(x + w, y, x + w, y + h, radius);
//   ctx.arcTo(x + w, y + h, x, y + h, radius);
//   ctx.arcTo(x, y + h, x, y, radius);
//   ctx.arcTo(x, y, x + w, y, radius);
//   ctx.closePath();
// }

// const RealFoodParallaxSection = () => {
//   const router = useRouter();
//   const sectionRef = useRef<HTMLElement | null>(null);
//   const canvasRef = useRef<HTMLCanvasElement | null>(null);
//   const bodiesRef = useRef<BodyState[]>([]);
//   const hoveredIndexRef = useRef<number | null>(null);
//   const hasStartedDropRef = useRef(false);
//   const startTimeRef = useRef<number | null>(null);

//   const { data } = useGetServiceList();
//   console.log("🚀 ~ RealFoodParallaxSection ~ dataa:", data);

//   const categoryList = data?.records;
//   console.log("🚀 ~ RealFoodParallaxSection ~ categoryList:", categoryList);

//   const [hoveredItem, setHoveredItem] = useState<PyramidFoodItem | null>(null);
//   const [cursorPointer, setCursorPointer] = useState(false);

//   const triggerDropSequence = () => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const width = canvas.clientWidth || 800;
//     const height = canvas.clientHeight || 420;
//     const isMobile = width < 640;

//     bodiesRef.current = PYRAMID_ITEMS.map((item, idx) => {
//       const size = isMobile ? Math.round(item.size * 0.78) : item.size;
//       const startX = width * item.targetXRatio + (idx % 2 === 0 ? -18 : 18);
//       const startY = -size - 24 - idx * 14;

//       const img = new Image();
//       img.crossOrigin = "anonymous";
//       img.src = item.src;

//       const body: BodyState = {
//         x: startX,
//         y: startY,
//         vx: (idx % 2 === 0 ? 1 : -1) * 18,
//         vy: 0,
//         angle: ((idx % 3) - 1) * 0.25,
//         vAngle: (idx % 2 === 0 ? 1 : -1) * 1.4,
//         settled: false,
//         scale: 1,
//         img,
//         loaded: false,
//       };

//       img.onload = () => {
//         body.loaded = true;
//       };

//       return body;
//     });

//     hasStartedDropRef.current = true;
//     startTimeRef.current = null;
//   };

//   useEffect(() => {
//     const sectionEl = sectionRef.current;
//     if (!sectionEl) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting && !hasStartedDropRef.current) {
//             triggerDropSequence();
//           }
//         });
//       },
//       { threshold: 0.2 },
//     );

//     observer.observe(sectionEl);
//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = canvas.getContext("2d");
//     if (!ctx) return;

//     let rafId = 0;
//     let lastTime = performance.now();

//     const resizeCanvas = () => {
//       const parent = canvas.parentElement;
//       if (!parent) return;
//       const dpr = Math.min(window.devicePixelRatio || 1, 2);
//       const w = parent.clientWidth;
//       const h = parent.clientHeight;
//       if (
//         canvas.width !== Math.floor(w * dpr) ||
//         canvas.height !== Math.floor(h * dpr)
//       ) {
//         canvas.width = Math.floor(w * dpr);
//         canvas.height = Math.floor(h * dpr);
//       }
//       ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
//     };

//     resizeCanvas();
//     window.addEventListener("resize", resizeCanvas, { passive: true });

//     const render = (now: number) => {
//       const dt = Math.min((now - lastTime) / 1000, 0.033);
//       lastTime = now;

//       const width = canvas.clientWidth || 800;
//       const height = canvas.clientHeight || 420;
//       const isMobile = width < 640;

//       ctx.clearRect(0, 0, width, height);

//       // Subtle basket / bucket guide ring in the center (same green theme)
//       ctx.save();
//       ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
//       ctx.lineWidth = 1.5;
//       ctx.beginPath();
//       ctx.ellipse(
//         width * 0.5,
//         height * 0.54,
//         isMobile ? width * 0.38 : Math.min(width * 0.25, 215),
//         isMobile ? height * 0.34 : height * 0.38,
//         0,
//         0,
//         Math.PI * 2,
//       );
//       ctx.stroke();
//       ctx.restore();

//       if (hasStartedDropRef.current && startTimeRef.current === null) {
//         startTimeRef.current = now;
//       }

//       const elapsed =
//         startTimeRef.current !== null ? (now - startTimeRef.current) / 1000 : 0;

//       const bodies = bodiesRef.current;

//       // Update falling & bouncing physics toward pyramid / basket spot
//       bodies.forEach((body, idx) => {
//         const item = PYRAMID_ITEMS[idx];
//         if (elapsed < item.dropDelay) return;

//         const size = isMobile ? Math.round(item.size * 0.78) : item.size;
//         const half = size / 2;
//         const targetX = width * item.targetXRatio;
//         const targetY = height * item.targetYRatio;
//         const targetAngle = (item.rotate * Math.PI) / 180;

//         // Gravity pull + spring pull toward basket position
//         const gravity = 760;
//         body.vy += gravity * dt;

//         const dx = targetX - body.x;
//         const dy = targetY - body.y;

//         // Soft horizontal & basket centering force while falling
//         body.vx += dx * 7.5 * dt;
//         body.vx *= Math.pow(0.18, dt);

//         if (body.y > targetY) {
//           // Cushion / bounce when landing in the basket area
//           body.vy += dy * 38 * dt;
//           body.vy *= Math.pow(0.06, dt);
//         }

//         // Floor guard
//         const floorY = height - half - 8;
//         if (body.y > floorY) {
//           body.y = floorY;
//           body.vy = -body.vy * 0.32;
//         }

//         body.x += body.vx * dt;
//         body.y += body.vy * dt;

//         // Angular settling
//         const angleDiff = targetAngle - body.angle;
//         body.vAngle += angleDiff * 16 * dt;
//         body.vAngle *= Math.pow(0.08, dt);
//         body.angle += body.vAngle * dt;

//         // Hover scale smoothing
//         const targetScale = hoveredIndexRef.current === idx ? 1.12 : 1;
//         body.scale += (targetScale - body.scale) * Math.min(dt * 14, 1);
//       });

//       // Draw each card on canvas
//       bodies.forEach((body, idx) => {
//         const item = PYRAMID_ITEMS[idx];
//         if (elapsed < item.dropDelay) return;

//         const size = isMobile ? Math.round(item.size * 0.78) : item.size;
//         const half = size / 2;
//         const isHovered = hoveredIndexRef.current === idx;

//         ctx.save();
//         ctx.translate(body.x, body.y);
//         ctx.rotate(body.angle);
//         ctx.scale(body.scale, body.scale);

//         // Card shadow
//         ctx.shadowColor = isHovered
//           ? "rgba(0, 0, 0, 0.42)"
//           : "rgba(20, 32, 25, 0.25)";
//         ctx.shadowBlur = isHovered ? 20 : 12;
//         ctx.shadowOffsetX = 0;
//         ctx.shadowOffsetY = isHovered ? 10 : 6;

//         drawRoundedRectPath(ctx, -half, -half, size, size, 14);
//         ctx.fillStyle = "#F8FAF6";
//         ctx.fill();

//         // Clip inside rounded card for photo
//         ctx.shadowColor = "transparent";
//         ctx.save();
//         drawRoundedRectPath(ctx, -half, -half, size, size, 14);
//         ctx.clip();

//         if (body.loaded && body.img) {
//           ctx.drawImage(body.img, -half, -half, size, size);
//         } else {
//           ctx.fillStyle = "#E6F0E8";
//           ctx.fillRect(-half, -half, size, size);
//         }
//         ctx.restore();

//         // Border / hover ring
//         drawRoundedRectPath(ctx, -half, -half, size, size, 14);
//         ctx.lineWidth = isHovered ? 2.5 : 1;
//         ctx.strokeStyle = isHovered
//           ? "rgba(253, 224, 71, 0.95)"
//           : "rgba(255, 255, 255, 0.35)";
//         ctx.stroke();

//         ctx.restore();
//       });

//       rafId = window.requestAnimationFrame(render);
//     };

//     rafId = window.requestAnimationFrame(render);

//     return () => {
//       window.cancelAnimationFrame(rafId);
//       window.removeEventListener("resize", resizeCanvas);
//     };
//   }, []);

//   const hitTest = (clientX: number, clientY: number): number | null => {
//     const canvas = canvasRef.current;
//     if (!canvas) return null;
//     const rect = canvas.getBoundingClientRect();
//     const px = clientX - rect.left;
//     const py = clientY - rect.top;
//     const isMobile = (canvas.clientWidth || 800) < 640;

//     // Check from top-most rendered item (last index) to first
//     for (let i = bodiesRef.current.length - 1; i >= 0; i--) {
//       const body = bodiesRef.current[i];
//       const item = PYRAMID_ITEMS[i];
//       const size =
//         (isMobile ? Math.round(item.size * 0.78) : item.size) * body.scale;
//       const half = size / 2;
//       if (
//         px >= body.x - half &&
//         px <= body.x + half &&
//         py >= body.y - half &&
//         py <= body.y + half
//       ) {
//         return i;
//       }
//     }
//     return null;
//   };

//   const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
//     const idx = hitTest(e.clientX, e.clientY);
//     hoveredIndexRef.current = idx;
//     if (idx !== null) {
//       setHoveredItem(PYRAMID_ITEMS[idx]);
//       setCursorPointer(true);
//     } else {
//       setHoveredItem(null);
//       setCursorPointer(false);
//     }
//   };

//   const handlePointerLeave = () => {
//     hoveredIndexRef.current = null;
//     setHoveredItem(null);
//     setCursorPointer(false);
//   };

//   const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
//     const idx = hitTest(e.clientX, e.clientY);
//     if (idx === null) return;

//     // Give a playful upward pop + navigate to category
//     const body = bodiesRef.current[idx];
//     if (body) {
//       body.vy = -140;
//       body.vAngle += (idx % 2 === 0 ? 1 : -1) * 4;
//     }
//     router.push(PYRAMID_ITEMS[idx].href);
//   };

//   return (
//     <section
//       ref={sectionRef}
//       aria-labelledby="organic-food-heading"
//       className="relative z-20 w-full overflow-hidden rounded-t-[32px] bg-[#166534] px-4 py-14 font-sans text-[#142019] shadow-[0_-18px_45px_rgba(0,0,0,0.2)] sm:px-8 lg:py-20"
//     >
//       <div className="mx-auto max-w-5xl">
//         <h2
//           id="organic-food-heading"
//           className="text-center font-sans text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
//         >
//           <span className="block text-white">Buy Organic Food</span>
//           <span className="block italic text-white/75">from Karnali Mart</span>
//         </h2>

//         <div className="mt-8 border-t border-white/15 pt-3.5 sm:mt-10">
//           <div className="flex items-start justify-between gap-4">
//             <p className="max-w-[160px] text-left text-xs font-extrabold leading-tight text-yellow-300 sm:max-w-[225px] sm:text-[15px]">
//               Protein, Dal, Ghee &amp; Healthy Fats
//             </p>
//             <button
//               type="button"
//               onClick={triggerDropSequence}
//               className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/90 ring-1 ring-white/20 transition hover:bg-white/20"
//             >
//               Drop Again
//             </button>
//             <p className="max-w-[160px] text-right text-xs font-extrabold leading-tight text-amber-300 sm:max-w-[225px] sm:text-[15px]">
//               Vegetables &amp; Fruits
//             </p>
//           </div>
//         </div>

//         <div className="relative mx-auto mt-2 h-[370px] w-full max-w-4xl sm:h-[430px]">
//           {hoveredItem && (
//             <div className="pointer-events-none absolute left-1/2 top-1 z-40 -translate-x-1/2 rounded-full bg-[#064e3b] px-4 py-1 text-xs font-bold text-[#F6F8F4] shadow-md ring-1 ring-yellow-300/40">
//               {hoveredItem.label}
//             </div>
//           )}

//           <canvas
//             ref={canvasRef}
//             onPointerMove={handlePointerMove}
//             onPointerLeave={handlePointerLeave}
//             onClick={handleCanvasClick}
//             className={`h-full w-full ${cursorPointer ? "cursor-pointer" : "cursor-default"}`}
//           />
//         </div>

//         <p className="mt-2 text-center font-sans text-lg font-bold text-white sm:text-2xl">
//           Whole Grains
//         </p>
//       </div>
//     </section>
//   );
// };

// export default RealFoodParallaxSection;

"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useGetServiceList } from "@/src/hooks/useCategory";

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

const PYRAMID_SLOTS: Array<{
  targetXRatio: number;
  targetYRatio: number;
  rotate: number;
  size: number;
}> = [
  { targetXRatio: 0.35, targetYRatio: 0.25, rotate: -6, size: 76 },
  { targetXRatio: 0.44, targetYRatio: 0.22, rotate: 4, size: 84 },
  { targetXRatio: 0.54, targetYRatio: 0.23, rotate: -4, size: 84 },
  { targetXRatio: 0.63, targetYRatio: 0.26, rotate: 6, size: 84 },
  { targetXRatio: 0.29, targetYRatio: 0.42, rotate: -7, size: 84 },
  { targetXRatio: 0.39, targetYRatio: 0.43, rotate: 3, size: 76 },
  { targetXRatio: 0.49, targetYRatio: 0.43, rotate: -3, size: 76 },
  { targetXRatio: 0.59, targetYRatio: 0.44, rotate: 5, size: 84 },
  { targetXRatio: 0.69, targetYRatio: 0.42, rotate: -5, size: 76 },
  { targetXRatio: 0.37, targetYRatio: 0.61, rotate: 4, size: 76 },
  { targetXRatio: 0.46, targetYRatio: 0.62, rotate: -4, size: 84 },
  { targetXRatio: 0.56, targetYRatio: 0.62, rotate: 5, size: 84 },
  { targetXRatio: 0.65, targetYRatio: 0.6, rotate: -4, size: 76 },
  { targetXRatio: 0.44, targetYRatio: 0.79, rotate: -3, size: 84 },
  { targetXRatio: 0.56, targetYRatio: 0.8, rotate: 4, size: 84 },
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

function mapRecordsToPyramidItems(rawData: any): PyramidFoodItem[] {
  const records = Array.isArray(rawData?.data?.records)
    ? rawData.data.records
    : Array.isArray(rawData?.records)
      ? rawData.records
      : [];

  return records
    .filter(
      (rec: any) =>
        !rec?.deletedAt && (!rec?.status || rec?.status === "ACTIVE"),
    )
    .map((rec: any, idx: number) => {
      const slot = PYRAMID_SLOTS[idx % PYRAMID_SLOTS.length];
      const extraRow = Math.floor(idx / PYRAMID_SLOTS.length) * 0.04;
      const slug =
        rec?.slug || encodeURIComponent(String(rec?.name || idx).toLowerCase());

      return {
        id: String(rec?.id ?? idx),
        label: rec?.name || "Category",
        src: rec?.logo || "",
        href: `/products?category=${encodeURIComponent(slug)}`,
        targetXRatio: slot.targetXRatio,
        targetYRatio: Math.min(0.86, slot.targetYRatio + extraRow),
        dropDelay: Number((0.05 + idx * 0.08).toFixed(2)),
        rotate: slot.rotate,
        size: slot.size,
      };
    });
}

const RealFoodParallaxSection = () => {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bodiesRef = useRef<BodyState[]>([]);
  const itemsRef = useRef<PyramidFoodItem[]>([]);
  const hoveredIndexRef = useRef<number | null>(null);
  const hasStartedDropRef = useRef(false);
  const isIntersectingRef = useRef(false);
  const startTimeRef = useRef<number | null>(null);

  const { data } = useGetServiceList();

  const [hoveredItem, setHoveredItem] = useState<PyramidFoodItem | null>(null);
  const [cursorPointer, setCursorPointer] = useState(false);

  const triggerDropSequence = useCallback((sourceItems?: PyramidFoodItem[]) => {
    const activeItems = sourceItems ?? itemsRef.current;
    const canvas = canvasRef.current;
    if (!canvas || activeItems.length === 0) return;

    const width = canvas.clientWidth || 800;
    const isMobile = width < 640;

    bodiesRef.current = activeItems.map((item, idx) => {
      const size = isMobile ? Math.round(item.size * 0.78) : item.size;
      const startX = width * item.targetXRatio + (idx % 2 === 0 ? -18 : 18);
      const startY = -size - 24 - idx * 14;

      const body: BodyState = {
        x: startX,
        y: startY,
        vx: (idx % 2 === 0 ? 1 : -1) * 18,
        vy: 0,
        angle: ((idx % 3) - 1) * 0.25,
        vAngle: (idx % 2 === 0 ? 1 : -1) * 1.4,
        settled: false,
        scale: 1,
        img: null,
        loaded: false,
      };

      if (item.src) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = item.src;
        img.onload = () => {
          body.loaded = true;
        };
        body.img = img;
      }

      return body;
    });

    hasStartedDropRef.current = true;
    startTimeRef.current = null;
  }, []);

  useEffect(() => {
    const mapped = mapRecordsToPyramidItems(data);
    itemsRef.current = mapped;

    if (mapped.length > 0 && isIntersectingRef.current) {
      triggerDropSequence(mapped);
    }
  }, [data, triggerDropSequence]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isIntersectingRef.current = entry.isIntersecting;
          if (
            entry.isIntersecting &&
            !hasStartedDropRef.current &&
            itemsRef.current.length > 0
          ) {
            triggerDropSequence(itemsRef.current);
          }
        });
      },
      { threshold: 0.2 },
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, [triggerDropSequence]);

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
      const currentItems = itemsRef.current;

      // Update falling & bouncing physics toward pyramid / basket spot
      bodies.forEach((body, idx) => {
        const item = currentItems[idx];
        if (!item || elapsed < item.dropDelay) return;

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
        const item = currentItems[idx];
        if (!item || elapsed < item.dropDelay) return;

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
      const item = itemsRef.current[i];
      if (!item) continue;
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
    if (idx !== null && itemsRef.current[idx]) {
      setHoveredItem(itemsRef.current[idx]);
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

    const targetItem = itemsRef.current[idx];
    if (!targetItem) return;

    // Give a playful upward pop + navigate to category
    const body = bodiesRef.current[idx];
    if (body) {
      body.vy = -140;
      body.vAngle += (idx % 2 === 0 ? 1 : -1) * 4;
    }
    router.push(targetItem.href);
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
              onClick={() => triggerDropSequence()}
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
