"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

export type PackOption = {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  compareAtPrice?: number;
  badge?: string;
};

export type ProductItem = {
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  origin: string;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  freeDeliveryThreshold: number;
  description: string;
  highlights: string[];
  images: { src: string; alt: string }[];
  packs: PackOption[];
};

const PRODUCTS: Record<string, ProductItem> = {
  "jumli-marsh-rice": {
    slug: "jumli-marsh-rice",
    name: "Jumli Marsi Organic Red Rice",
    subtitle: "High-Altitude Heritage Grain • 500g",
    category: "Grains & Staples",
    origin: "Jumla, Karnali",
    inStock: true,
    rating: 4.9,
    reviewCount: 48,
    freeDeliveryThreshold: 1500,
    description:
      "Grown in the high hills of Karnali with pure mountain water and zero synthetic chemicals. Rich aroma, hearty texture, and authentic Himalayan nutrition.",
    highlights: [
      "100% unpolished & chemical-free harvest",
      "Sourced directly from Karnali mountain farmers",
      "Rich in natural fiber and minerals",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=900&q=85",
        alt: "Jumli Marsi organic red rice",
      },
      {
        src: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85",
        alt: "Organic grains in bowl",
      },
      {
        src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85",
        alt: "Karnali organic pantry staples",
      },
      {
        src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
        alt: "Whole grain texture",
      },
    ],
    packs: [
      {
        id: "pack-3",
        title: "Pack of 3 (500g × 3)",
        subtitle: "Best value • Save 10%",
        price: 945,
        compareAtPrice: 1050,
        badge: "BEST VALUE",
      },
      {
        id: "pack-1",
        title: "Pack of 1 (500g)",
        subtitle: "Standard pack",
        price: 350,
        compareAtPrice: 390,
      },
    ],
  },
  "kodo-millet-flour": {
    slug: "kodo-millet-flour",
    name: "Karnali Kodo Millet Flour",
    subtitle: "Stone-Ground Whole Finger Millet • 1kg",
    category: "Grains & Staples",
    origin: "Karnali Region",
    inStock: true,
    rating: 4.8,
    reviewCount: 36,
    freeDeliveryThreshold: 1500,
    description:
      "Slow stone-ground whole kodo millet from Karnali farms for wholesome rotis, porridge, and everyday Himalayan meals.",
    highlights: [
      "100% organic & unbleached whole grain",
      "Rich in calcium, iron, and dietary fiber",
      "Freshly milled for authentic taste",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85",
        alt: "Karnali Kodo millet flour and pantry essentials",
      },
      {
        src: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85",
        alt: "Natural grains bowl",
      },
    ],
    packs: [
      {
        id: "pack-2",
        title: "Pack of 2 (1kg × 2)",
        subtitle: "Family pack • Save 8%",
        price: 480,
        compareAtPrice: 520,
        badge: "SAVE 8%",
      },
      {
        id: "pack-1",
        title: "Pack of 1 (1kg)",
        subtitle: "Standard pouch",
        price: 260,
        compareAtPrice: 310,
      },
    ],
  },
};

interface ProductDetailSectionProps {
  slug?: string;
  product?: ProductItem;
}

export default function ProductDetailSection({
  slug,
  product: customProduct,
}: ProductDetailSectionProps) {
  const product = useMemo(() => {
    if (customProduct) return customProduct;
    if (slug && PRODUCTS[slug]) return PRODUCTS[slug];
    return PRODUCTS["jumli-marsh-rice"];
  }, [slug, customProduct]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedPackId, setSelectedPackId] = useState(
    product.packs[0]?.id ?? "",
  );
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setActiveIdx(0);
    setSelectedPackId(product.packs[0]?.id ?? "");
    setQty(1);
  }, [product]);

  const activePack =
    product.packs.find((p) => p.id === selectedPackId) ?? product.packs[0];

  const unitPrice = activePack?.price ?? 350;
  const comparePrice = activePack?.compareAtPrice;
  const totalPrice = unitPrice * qty;

  const savePercent =
    comparePrice && comparePrice > unitPrice
      ? Math.round(((comparePrice - unitPrice) / comparePrice) * 100)
      : 0;

  const remainingForFreeDelivery = Math.max(
    product.freeDeliveryThreshold - totalPrice,
    0,
  );
  const deliveryProgress = Math.min(
    100,
    Math.round((totalPrice / product.freeDeliveryThreshold) * 100),
  );

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  const handleAddToCart = () => {
    setToast(
      `Added ${qty} × ${activePack?.title ?? product.name} (Rs. ${totalPrice.toLocaleString()})`,
    );
    window.setTimeout(() => setToast(null), 2800);
  };

  const currentImage = product.images[activeIdx] ?? product.images[0];

  return (
    <section
      aria-label={product.name}
      className="bg-[#F5F9F6] pt-20 pb-28 text-[#143625] sm:pt-24"
    >
      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          className="fixed right-4 top-20 z-50 rounded-xl border border-[#166534]/25 bg-[#143625] px-4 py-3 text-sm font-medium text-[#F5F9F6] shadow-lg"
        >
          <span className="mr-2 font-bold text-amber-300">✓</span>
          {toast}
        </div>
      )}

      {/* Main Content Container */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Subtle Navigation Back Link */}
        <div className="mb-5 flex items-center justify-between border-b border-[#DCEAD9] pb-3 text-xs sm:text-sm">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-semibold text-[#166534] transition hover:text-[#00652c]"
          >
            <span>←</span>
            <span>Back to Karnali Mart</span>
          </Link>
          <span className="rounded-full bg-[#E6F0E8] px-3 py-1 text-xs font-semibold text-[#143625]/80">
            {product.category} • {product.origin}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Thumbnails + Main Image */}
          <div className="flex flex-col-reverse gap-3.5 sm:flex-row lg:col-span-7">
            <div className="flex flex-row gap-2.5 overflow-x-auto sm:w-20 sm:flex-col sm:overflow-visible">
              {product.images.map((img, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={img.src + idx}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-label={`Select product view ${idx + 1}`}
                    className={`relative h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition sm:h-20 sm:w-20 ${
                      isSelected
                        ? "border-[#00652c] ring-2 ring-[#00652c]/20"
                        : "border-[#DCEAD9] opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            <div className="relative aspect-square max-h-[520px] w-full flex-1 overflow-hidden rounded-2xl border border-[#DCEAD9] bg-[#E6F0E8] shadow-sm">
              {currentImage && (
                <img
                  src={currentImage.src}
                  alt={currentImage.alt}
                  className="h-full w-full object-cover transition-transform duration-300"
                />
              )}

              {product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#DCEAD9] bg-[#F5F9F6]/90 text-lg font-bold text-[#143625] shadow-sm transition hover:bg-[#E6F0E8]"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#DCEAD9] bg-[#F5F9F6]/90 text-lg font-bold text-[#143625] shadow-sm transition hover:bg-[#E6F0E8]"
                  >
                    ›
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Product Info & Pack Options */}
          <div className="flex flex-col rounded-2xl border border-[#DCEAD9] bg-[#E6F0E8]/45 p-5 sm:p-6 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900">
                ★ {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
              <span className="rounded-md bg-[#DCEAD9] px-2.5 py-1 text-xs font-semibold text-[#166534]">
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-bold leading-tight text-[#143625] sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-1 text-sm text-[#143625]/70">{product.subtitle}</p>

            {/* Price Block */}
            <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-[#DCEAD9] pb-4">
              <span className="text-2xl font-extrabold text-[#00652c] sm:text-3xl">
                Rs. {unitPrice.toLocaleString()}
              </span>
              {comparePrice && comparePrice > unitPrice && (
                <span className="text-sm text-[#143625]/50 line-through">
                  Rs. {comparePrice.toLocaleString()}
                </span>
              )}
              {savePercent > 0 && (
                <span className="rounded-md bg-[#166534] px-2.5 py-0.5 text-xs font-bold text-amber-300">
                  SAVE {savePercent}%
                </span>
              )}
            </div>

            {/* Free Delivery Progress */}
            <div className="mt-4 rounded-xl border border-[#DCEAD9] bg-[#F5F9F6] p-3.5 text-xs sm:text-sm">
              {remainingForFreeDelivery === 0 ? (
                <p className="font-semibold text-[#166534]">
                  ✓ Free delivery unlocked on this order
                </p>
              ) : (
                <p className="text-[#143625]/85">
                  Add{" "}
                  <span className="font-bold text-[#00652c]">
                    Rs. {remainingForFreeDelivery.toLocaleString()}
                  </span>{" "}
                  more for free delivery (above Rs.{" "}
                  {product.freeDeliveryThreshold.toLocaleString()})
                </p>
              )}
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DCEAD9]">
                <div
                  style={{ width: `${deliveryProgress}%` }}
                  className="h-full rounded-full bg-[#00652c] transition-all duration-300"
                />
              </div>
            </div>

            {/* Pack Selector */}
            <div className="mt-5">
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#143625]/70">
                Choose your pack
              </p>
              <div className="space-y-2.5">
                {product.packs.map((pack) => {
                  const selected = pack.id === activePack?.id;
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      onClick={() => setSelectedPackId(pack.id)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl border p-3.5 text-left transition ${
                        selected
                          ? "border-2 border-[#00652c] bg-[#DCEAD9]/70"
                          : "border-[#DCEAD9] bg-[#F5F9F6] hover:border-[#166534]/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? "border-[#00652c]"
                              : "border-[#143625]/40"
                          }`}
                        >
                          {selected && (
                            <span className="h-2 w-2 rounded-full bg-[#00652c]" />
                          )}
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-bold text-[#143625]">
                              {pack.title}
                            </span>
                            {pack.badge && (
                              <span className="rounded bg-[#166534] px-2 py-0.5 text-[10px] font-bold text-amber-300">
                                {pack.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#143625]/70">
                            {pack.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="ml-3 text-right">
                        <div className="text-sm font-extrabold text-[#143625]">
                          Rs. {pack.price.toLocaleString()}
                        </div>
                        {pack.compareAtPrice && (
                          <div className="text-xs text-[#143625]/45 line-through">
                            Rs. {pack.compareAtPrice.toLocaleString()}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Description & Bullet Points */}
            <p className="mt-5 text-sm leading-relaxed text-[#143625]/80">
              {product.description}
            </p>

            <ul className="mt-4 space-y-2 rounded-xl border border-[#DCEAD9] bg-[#F5F9F6] p-4 text-sm text-[#143625]">
              {product.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="font-bold text-[#00652c]">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Direct Add to Cart Button inside Card */}
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="mt-5 w-full cursor-pointer rounded-xl bg-[#00652c] px-5 py-3 text-sm font-bold tracking-wide text-amber-200 shadow-sm transition hover:bg-[#166534] disabled:cursor-not-allowed disabled:opacity-50"
            >
              ADD TO CART — RS. {totalPrice.toLocaleString()}
            </button>
          </div>
        </div>
      </div>

      {/* Clean Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DCEAD9] bg-[#F5F9F6]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[#143625]">
              {product.name}
            </p>
            <p className="truncate text-xs font-semibold text-[#00652c]">
              Rs. {totalPrice.toLocaleString()} • {activePack?.title}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <div className="flex items-center rounded-lg border border-[#DCEAD9] bg-[#E6F0E8]">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="cursor-pointer px-2.5 py-1.5 text-sm font-bold text-[#143625] hover:text-[#00652c]"
              >
                −
              </button>
              <span className="min-w-[1.75rem] text-center text-sm font-bold text-[#143625]">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="cursor-pointer px-2.5 py-1.5 text-sm font-bold text-[#143625] hover:text-[#00652c]"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="cursor-pointer rounded-xl bg-[#00652c] px-4 py-2.5 text-xs font-bold tracking-wide text-amber-200 transition hover:bg-[#166534] disabled:cursor-not-allowed disabled:opacity-50 sm:px-6 sm:text-sm"
            >
              ADD TO CART
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
