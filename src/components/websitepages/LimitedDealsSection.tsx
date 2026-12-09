"use client";

import React, { useEffect, useState } from "react";
import ProductCard, { ProductCardData } from "../common/ProductCard";
import { useGetProductList } from "@/src/hooks/useProductList";

export const LIMITED_DEALS_PRODUCTS: ProductCardData[] = [
  {
    id: "millet-noodles-combo-8",
    title: "Millet Noodles Combo (180g X 8)",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/1_2.jpg?v=1750669407&width=800",
    href: "/products/millet-noodles-combo-8",
    price: 1143,
    compareAtPrice: 1429,
    currency: "Rs.",
  },
  {
    id: "instant-millet-noodles-60g-8",
    title: "Instant Millet Noodles Combo (60g X 8)",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/Moringa_Instant_Noodles.jpg?v=1786015565&width=800",
    href: "/products/instant-millet-noodles-60g-8",
    price: 429,
    compareAtPrice: 536,
    currency: "Rs.",
  },
  {
    id: "multi-millet-instant-noodles-60g",
    title: "Multi Millet Instant Noodles 60g",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/Mapillai_Samba_Noodles.jpg?v=1781597211&width=800",
    href: "/products/multi-millet-instant-noodles-60g",
    price: 58,
    compareAtPrice: 72,
    currency: "Rs.",
  },
  {
    id: "nutri-noodles-combo-220g",
    title: "Nutri Noodles Combo 220g (Pack Of 4)",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/ChatGPTImageJul8_2026_02_56_59PM.png?v=1783503634&width=800",
    href: "/products/nutri-noodles-combo-220g",
    price: 636,
    compareAtPrice: 795,
    currency: "Rs.",
  },
  {
    id: "nutri-noodles-combo-220g",
    title: "Nutri Noodles Combo 220g (Pack Of 4)",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/ChatGPTImageJul8_2026_02_56_59PM.png?v=1783503634&width=800",
    href: "/products/nutri-noodles-combo-220g",
    price: 636,
    compareAtPrice: 795,
    currency: "Rs.",
  },
  {
    id: "nutri-noodles-combo-220g",
    title: "Nutri Noodles Combo 220g (Pack Of 4)",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/ChatGPTImageJul8_2026_02_56_59PM.png?v=1783503634&width=800",
    href: "/products/nutri-noodles-combo-220g",
    price: 636,
    compareAtPrice: 795,
    currency: "Rs.",
  },
  {
    id: "nutri-noodles-combo-220g",
    title: "Nutri Noodles Combo 220g (Pack Of 4)",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/ChatGPTImageJul8_2026_02_56_59PM.png?v=1783503634&width=800",
    href: "/products/nutri-noodles-combo-220g",
    price: 636,
    compareAtPrice: 795,
    currency: "Rs.",
  },
  {
    id: "nutri-noodles-combo-220g",
    title: "Nutri Noodles Combo 220g (Pack Of 4)",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/ChatGPTImageJul8_2026_02_56_59PM.png?v=1783503634&width=800",
    href: "/products/nutri-noodles-combo-220g",
    price: 636,
    compareAtPrice: 795,
    currency: "Rs.",
  },
  {
    id: "nutri-noodles-combo-220g",
    title: "Nutri Noodles Combo 220g (Pack Of 4)",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/ChatGPTImageJul8_2026_02_56_59PM.png?v=1783503634&width=800",
    href: "/products/nutri-noodles-combo-220g",
    price: 636,
    compareAtPrice: 795,
    currency: "Rs.",
  },
  {
    id: "nutri-noodles-combo-220g",
    title: "Nutri Noodles Combo 220g (Pack Of 4)",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/ChatGPTImageJul8_2026_02_56_59PM.png?v=1783503634&width=800",
    href: "/products/nutri-noodles-combo-220g",
    price: 636,
    compareAtPrice: 795,
    currency: "Rs.",
  },
];

interface LimitedDealsSectionProps {
  products?: ProductCardData[];
  itemsPerSlide?: number;
  autoPlayMs?: number;
  title?: string;
  onAddToCart?: (product: ProductCardData, quantity: number) => void;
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

const LimitedDealsSection: React.FC<LimitedDealsSectionProps> = ({
  products = LIMITED_DEALS_PRODUCTS,
  itemsPerSlide = 4,
  autoPlayMs = 4500,
  title = "Limited Time Deals! Grab now",
  onAddToCart,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const { data } = useGetProductList(true);
  const totalSlides = Math.max(1, Math.ceil(products.length / itemsPerSlide));
  const safeSlide = Math.min(slideIndex, totalSlides - 1);

  const goToSlide = (nextIndex: number) => {
    const normalized = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
    if (normalized === safeSlide) return;
    setIsTransitioning(true);
    window.setTimeout(() => {
      setSlideIndex(normalized);
      setIsTransitioning(false);
    }, 180);
  };

  useEffect(() => {
    if (totalSlides <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      goToSlide(safeSlide + 1);
    }, autoPlayMs);
    return () => window.clearInterval(timer);
  }, [totalSlides, isPaused, autoPlayMs, safeSlide]);

  const start = safeSlide * itemsPerSlide;
  const visibleProducts = getWrappedSlideItems(products, start, itemsPerSlide);

  return (
    <section
      aria-labelledby="limited-deals-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full bg-white px-4 py-14 font-sans text-[#142019] sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="limited-deals-heading"
          className="text-center text-lg font-bold tracking-tight text-[#142019] sm:text-xl"
        >
          {title} <span aria-hidden="true">⏳</span>
        </h2>

        <div
          className={`mt-9 grid grid-cols-1 gap-6 transition-all duration-300 ease-out sm:grid-cols-2 lg:grid-cols-4 ${
            isTransitioning
              ? "translate-x-3 opacity-0"
              : "translate-x-0 opacity-100"
          }`}
        >
          {visibleProducts.map((product, idx) => (
            <div
              key={`${product.id}-${safeSlide}-${idx}`}
              style={{ transitionDelay: `${idx * 35}ms` }}
              className="transition-all duration-300"
            >
              <ProductCard product={product} onAddToCart={onAddToCart} />
            </div>
          ))}
        </div>

        {totalSlides > 1 && (
          <div
            className="mt-8 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Limited deals slides"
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
                  onClick={() => goToSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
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

export default LimitedDealsSection;
