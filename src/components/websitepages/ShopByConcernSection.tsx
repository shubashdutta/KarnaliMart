"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

export interface ConcernItem {
  id: string;
  label: string;
  emoji?: string;
  imageUrl: string;
  href: string;
  alt?: string;
}

export const CONCERN_ITEMS: ConcernItem[] = [
  {
    id: "weight-gain",
    label: "Weight Gain",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/Mapillai_Samba.png?v=1779262503&width=600",
    href: "/products?concern=weight-gain",
  },
  {
    id: "pregnancy-care",
    label: "Pregnancy Care",
    emoji: "🧡",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/Ueir_Vector_Designs-01-min.jpg?v=1756743246&width=600",
    href: "/products?concern=pregnancy-care",
  },
  {
    id: "kids-wellness",
    label: "Kids Wellness",
    emoji: "🌟",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/Ueir_Vector_Designs-02-min.jpg?v=1756743279&width=600",
    href: "/products?concern=kids-wellness",
  },
  {
    id: "diabetes-friendly",
    label: "Diabetes-Friendly",
    emoji: "🩺",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/Ueir_Vector_Designs-03-min.jpg?v=1756743300&width=600",
    href: "/products?concern=diabetes-friendly",
  },
  {
    id: "immunity-energy",
    label: "Immunity & Energy",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/WhatsApp_Image_2026-05-20_at_13.11.53.jpg?v=1779264418&width=600",
    href: "/products?concern=immunity-energy",
  },
  {
    id: "heart-digestion",
    label: "Heart & Digestion",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/Ueir_Vector_Designs-04-min.jpg?v=1756743320&width=600",
    href: "/products?concern=heart-digestion",
  },
];

interface ShopByConcernSectionProps {
  items?: ConcernItem[];
  itemsPerSlide?: number;
  autoPlayMs?: number;
  title?: string;
  subtitle?: string;
}

function getWrappedSlideItems<T>(
  items: T[],
  startIndex: number,
  count: number,
): T[] {
  if (items.length === 0) return [];
  const total = Math.min(count, items.length);
  return Array.from(
    { length: total },
    (_, i) => items[(startIndex + i) % items.length],
  );
}

const ShopByConcernSection: React.FC<ShopByConcernSectionProps> = ({
  items = CONCERN_ITEMS,
  itemsPerSlide = 4,
  autoPlayMs = 4000,
  title = "SHOP BY CONCERN",
  subtitle = "Choose organic staples tailored to your family's daily health and wellness needs.",
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = Math.max(1, Math.ceil(items.length / itemsPerSlide));
  const safeSlide = Math.min(slideIndex, totalSlides - 1);

  useEffect(() => {
    if (totalSlides <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % totalSlides);
    }, autoPlayMs);
    return () => window.clearInterval(timer);
  }, [totalSlides, isPaused, autoPlayMs]);

  const start = safeSlide * itemsPerSlide;
  const visibleItems = getWrappedSlideItems(items, start, itemsPerSlide);

  return (
    <section
      aria-labelledby="shop-by-concern-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full bg-white px-4 py-12 font-sans text-[#142019] sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <h2
            id="shop-by-concern-heading"
            className="text-base font-bold uppercase tracking-[0.12em] text-[#142019] sm:text-xl"
          >
            {title}
          </h2>
          <p className="mt-2 max-w-xl text-xs text-[#6B7280] sm:text-sm">
            {subtitle}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {visibleItems.map((item, idx) => (
            <Link
              key={`${item.id}-${idx}`}
              href={item.href}
              className="group flex flex-col items-center text-center focus:outline-none"
            >
              <div className="relative flex aspect-square w-44 items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105 sm:w-48">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.alt || item.label}
                    loading="lazy"
                    className="h-full w-full object-contain object-center"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center text-xs font-medium text-[#143625]/65">
                    Add Illustration URL
                  </span>
                )}
              </div>

              <span className="mt-4 text-sm font-semibold text-[#142019] transition-colors group-hover:text-[#00652c] sm:text-[15px]">
                {item.label} {item.emoji ? <span>{item.emoji}</span> : null}
              </span>
            </Link>
          ))}
        </div>

        {totalSlides > 1 && (
          <div
            className="mt-8 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Concern slides"
          >
            {Array.from({ length: totalSlides }, (_, idx) => {
              const active = idx === safeSlide;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    active
                      ? "w-5 bg-[#1F2924]"
                      : "w-2 bg-[#9CA3AF] hover:bg-[#6B7280]"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ShopByConcernSection;
