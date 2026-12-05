"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

type PyramidFoodItem = {
  id: string;
  label: string;
  src: string;
  href: string;
  leftPct: number;
  topPct: number;
  revealAt: number;
  risePx: number;
  driftX: number;
  parallaxY: number;
  rotate: number;
  activeAnim: string;
  sizeClass: string;
};

const PYRAMID_ITEMS: PyramidFoodItem[] = [
  // Row 1 (Top wide band)
  {
    id: "cheese-ghee",
    label: "Pure Ghee & Dairy",
    src: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=oil-ghee",
    leftPct: 34,
    topPct: 15,
    revealAt: 0.05,
    risePx: 52,
    driftX: -12,
    parallaxY: -20,
    rotate: -5,
    activeAnim: "animate__fadeInDown",
    sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
  },
  {
    id: "poultry",
    label: "Fresh Cuts",
    src: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=meat-fish",
    leftPct: 43,
    topPct: 13,
    revealAt: 0.09,
    risePx: 58,
    driftX: -7,
    parallaxY: -26,
    rotate: 3,
    activeAnim: "animate__zoomIn",
    sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
  },
  {
    id: "greens",
    label: "Farm Greens",
    src: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=veg-fruits",
    leftPct: 54,
    topPct: 14,
    revealAt: 0.11,
    risePx: 58,
    driftX: 7,
    parallaxY: -24,
    rotate: -3,
    activeAnim: "animate__zoomIn",
    sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
  },
  {
    id: "spices-pack",
    label: "Spices",
    src: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=spices",
    leftPct: 63,
    topPct: 16,
    revealAt: 0.15,
    risePx: 52,
    driftX: 12,
    parallaxY: -18,
    rotate: 5,
    activeAnim: "animate__fadeInDown",
    sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
  },

  // Row 2 (Upper-mid taper)
  {
    id: "meat-cut",
    label: "Prime Cuts",
    src: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=meat-fish",
    leftPct: 27,
    topPct: 31,
    revealAt: 0.17,
    risePx: 50,
    driftX: -14,
    parallaxY: -14,
    rotate: -6,
    activeAnim: "animate__fadeInLeft",
    sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
  },
  {
    id: "milk-carton",
    label: "Fresh Milk",
    src: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=dairy",
    leftPct: 38,
    topPct: 32,
    revealAt: 0.21,
    risePx: 50,
    driftX: -7,
    parallaxY: -12,
    rotate: 2,
    activeAnim: "animate__zoomIn",
    sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
  },
  {
    id: "dal-bowl",
    label: "Organic Dal",
    src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=grains",
    leftPct: 49,
    topPct: 32,
    revealAt: 0.23,
    risePx: 50,
    driftX: 0,
    parallaxY: -15,
    rotate: -2,
    activeAnim: "animate__zoomIn",
    sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
  },
  {
    id: "root-veg",
    label: "Vegetables",
    src: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=veg-fruits",
    leftPct: 59,
    topPct: 33,
    revealAt: 0.25,
    risePx: 50,
    driftX: 7,
    parallaxY: -12,
    rotate: 4,
    activeAnim: "animate__zoomIn",
    sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
  },
  {
    id: "leafy-veg",
    label: "Fresh Greens",
    src: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=veg-fruits",
    leftPct: 70,
    topPct: 31,
    revealAt: 0.27,
    risePx: 50,
    driftX: 14,
    parallaxY: -14,
    rotate: -4,
    activeAnim: "animate__fadeInRight",
    sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
  },

  // Row 3 (Middle inner taper)
  {
    id: "brown-rice",
    label: "Unpolished Rice",
    src: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=rice-flour",
    leftPct: 36,
    topPct: 50,
    revealAt: 0.33,
    risePx: 46,
    driftX: -9,
    parallaxY: -6,
    rotate: 3,
    activeAnim: "animate__fadeInUp",
    sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
  },
  {
    id: "red-rice",
    label: "Red Rice",
    src: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=rice-flour",
    leftPct: 46,
    topPct: 51,
    revealAt: 0.37,
    risePx: 46,
    driftX: -4,
    parallaxY: -8,
    rotate: -3,
    activeAnim: "animate__zoomIn",
    sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
  },
  {
    id: "fruits-bowl",
    label: "Fruits",
    src: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=veg-fruits",
    leftPct: 56,
    topPct: 51,
    revealAt: 0.39,
    risePx: 46,
    driftX: 4,
    parallaxY: -8,
    rotate: 4,
    activeAnim: "animate__zoomIn",
    sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
  },
  {
    id: "black-rice",
    label: "Black Rice",
    src: "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=rice-flour",
    leftPct: 65,
    topPct: 49,
    revealAt: 0.42,
    risePx: 46,
    driftX: 9,
    parallaxY: -6,
    rotate: -4,
    activeAnim: "animate__fadeInUp",
    sizeClass: "h-16 w-16 sm:h-20 sm:w-20",
  },

  // Row 4 (Lower narrow tip)
  {
    id: "grains-mix",
    label: "Heritage Grains",
    src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=grains-pulses",
    leftPct: 44,
    topPct: 70,
    revealAt: 0.48,
    risePx: 40,
    driftX: -5,
    parallaxY: 4,
    rotate: -3,
    activeAnim: "animate__fadeInUp",
    sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
  },
  {
    id: "stone-flour",
    label: "Whole Grains",
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80",
    href: "/products?category=rice-flour",
    leftPct: 56,
    topPct: 71,
    revealAt: 0.52,
    risePx: 40,
    driftX: 5,
    parallaxY: 6,
    rotate: 4,
    activeAnim: "animate__fadeInUp",
    sizeClass: "h-16 w-20 sm:h-20 sm:w-24",
  },
];

const RealFoodParallaxSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoverNonce, setHoverNonce] = useState(0);

  useEffect(() => {
    let rafId: number | null = null;

    const updateScroll = () => {
      rafId = null;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      const totalDistance = vh * 0.85 + rect.height * 0.45;
      const currentDistance = vh - rect.top;
      const clamped = Math.min(Math.max(currentDistance / totalDistance, 0), 1);
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeItem = PYRAMID_ITEMS.find((item) => item.id === activeId);
  const headlineActive = scrollProgress > 0.04;
  const bottomLabelActive = scrollProgress > 0.5;

  return (
    <section
      ref={sectionRef}
      className="relative z-20 w-full overflow-hidden rounded-t-[32px] bg-green-800/100 px-4 py-14 font-sans text-[#142019] shadow-[0_-18px_45px_rgba(0,0,0,0.2)] sm:px-8 lg:py-20"
      style={{
        backgroundImage:
          "radial-gradient(circle at 15% 16%, rgba(6, 78, 59, 0.14), transparent 45%), radial-gradient(circle at 85% 24%, rgba(217, 119, 6, 0.11), transparent 45%), radial-gradient(rgba(20, 32, 25, 0.05) 1px, transparent 0)",
        backgroundSize: "100% 100%, 100% 100%, 22px 22px",
      }}
    >
      <div className="mx-auto max-w-5xl">
        {/* Clean 2-Line Headline */}
        <h2
          className={`text-center font-serif text-3xl font-bold tracking-[-0.03em] text-[#142019] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] ${
            headlineActive
              ? "animate__animated animate__fadeInUp opacity-100"
              : "opacity-0"
          }`}
        >
          <span className="block text-white">Buy Organic Food</span>
          <span className="block italic text-white/70">from Karnali Mart</span>
        </h2>

        {/* Left & Right Pillar Labels with Horizontal Rule */}
        <div className="mt-8 border-t border-[#142019]/20 pt-3.5 sm:mt-10">
          <div className="flex items-start justify-between gap-4">
            <p className="max-w-[160px] text-left text-xs font-extrabold leading-tight text-yellow-300 sm:max-w-[225px] sm:text-[15px]">
              Protein, Dal, Ghee &amp; Healthy Fats
            </p>

            <p className="max-w-[160px] text-right text-xs font-extrabold leading-tight text-amber-600 sm:max-w-[225px] sm:text-[15px]">
              Vegetables &amp; Fruits
            </p>
          </div>
        </div>

        {/* Staggered Scroll-Driven Inverted Pyramid */}
        <div className="relative mx-auto mt-2 h-[350px] w-full max-w-4xl sm:h-[410px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#064e3b]/[0.09] blur-3xl sm:h-80 sm:w-80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] h-[250px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-[48%] border border-[#064e3b]/10 sm:h-[290px] sm:w-[340px]"
          />

          {activeItem && (
            <div
              key={`pill-${activeItem.id}-${hoverNonce}`}
              className="animate__animated animate__fadeInDown animate__faster pointer-events-none absolute left-1/2 top-1 z-40 -translate-x-1/2 rounded-full bg-[#064e3b] px-4 py-1 text-xs font-bold text-[#F6F8F4] shadow-md"
            >
              {activeItem.label}
            </div>
          )}

          {PYRAMID_ITEMS.map((item) => {
            const localProgress = Math.min(
              Math.max((scrollProgress - item.revealAt) / 0.22, 0),
              1,
            );
            const eased = 1 - Math.pow(1 - localProgress, 2.5);
            const isRevealed = localProgress > 0.05;
            const isHovered = activeId === item.id;
            const isCardActive =
              isHovered || (isRevealed && localProgress < 0.96);

            const continuousOffset = (scrollProgress - 0.5) * item.parallaxY;
            const translateX = (1 - eased) * item.driftX;
            const translateY = (1 - eased) * item.risePx + continuousOffset;
            const scale = 0.8 + eased * 0.2;

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-label={item.label}
                onMouseEnter={() => {
                  setActiveId(item.id);
                  setHoverNonce((n) => n + 1);
                }}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => {
                  setActiveId(item.id);
                  setHoverNonce((n) => n + 1);
                }}
                onBlur={() => setActiveId(null)}
                style={{
                  left: `${item.leftPct}%`,
                  top: `${item.topPct}%`,
                  opacity: isRevealed ? 1 : 0,
                  transform: `translate3d(calc(-50% + ${translateX}px), calc(-50% + ${translateY}px), 0) scale(${scale}) rotate(${item.rotate}deg)`,
                }}
                className={`group absolute z-10 overflow-hidden rounded-2xl bg-[#F8FAF6] transition-[box-shadow,ring-color] duration-200 will-change-transform ${
                  isCardActive
                    ? "z-30 shadow-[0_14px_28px_rgba(6,78,59,0.22)] ring-2 ring-[#064e3b]/35"
                    : "shadow-[0_8px_22px_rgba(20,32,25,0.12)] ring-1 ring-[#064e3b]/10"
                } ${item.sizeClass}`}
              >
                <img
                  key={`${item.id}-${isHovered ? `hover-${hoverNonce}` : isCardActive ? "active" : "idle"}`}
                  src={item.src}
                  alt={item.label}
                  className={`h-full w-full object-cover mix-blend-multiply transition-transform duration-300 ${
                    isHovered ? "scale-110" : ""
                  } ${
                    isCardActive
                      ? `animate__animated animate__faster ${item.activeAnim}`
                      : ""
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Bottom Pyramid Tip Label */}
        <p
          className={`-mt-3 text-center font-serif text-lg font-bold text-[#142019] sm:text-2xl ${
            bottomLabelActive
              ? "animate__animated animate__fadeInUp opacity-100"
              : "opacity-0"
          }`}
        >
          Whole Grains
        </p>
      </div>
    </section>
  );
};

export default RealFoodParallaxSection;
