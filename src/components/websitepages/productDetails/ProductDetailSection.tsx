"use client";

import React, { useMemo, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { Check, Leaf, ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";

import grainImg from "@/public/assets/images/Product1.png";
import kitchenImg from "@/public/assets/images/product2.png";
import ProductTabs from "./ProductTabs";
import KarnaliProductZoom from "./KarnaliProductZoom";
import RelatedProducts from "../../common/RelatedProducts";

export interface PackOption {
  id: string;
  label: string;
  subtitle: string;
  price: number;
  compareAtPrice?: number;
  badge?: string;
}

export interface ProductDetailData {
  slug: string;
  title: string;
  subtitle: string;
  origin: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  description: string;
  highlights: string[];
  images: (string | StaticImageData)[];
  packs: PackOption[];
}

const DEFAULT_PRODUCT: ProductDetailData = {
  slug: "jumli-marsi-organic-red-rice",
  title: "Jumli Marsi Organic Red Rice",
  subtitle: "High-Altitude Heritage Grain • Unpolished",
  origin: "Jumla Valley, Karnali (2,600m+)",
  rating: 4.9,
  reviewCount: 48,
  inStock: true,
  description:
    "Grown in the high hills of Karnali with pure mountain meltwater and zero synthetic chemicals. Nutty aroma, rich texture, and traditional Himalayan nourishment.",
  highlights: [
    "100% unpolished & chemical-free harvest",
    "Sourced directly from Karnali smallholder farmers",
    "Naturally rich in fiber, antioxidants & minerals",
    "Naturally rich in fiber, antioxidants & minerals",
    "Naturally rich in fiber, antioxidants & minerals",
    "Naturally rich in fiber, antioxidants & minerals",
    "Naturally rich in fiber, antioxidants & minerals",
    "Naturally rich in fiber, antioxidants & minerals",
  ],
  images: [grainImg, kitchenImg, grainImg, kitchenImg],
  packs: [
    {
      id: "pack-3",
      label: "Pack of 3 (500g × 3)",
      subtitle: "Family value • Save 10%",
      price: 945,
      compareAtPrice: 1050,
      badge: "BEST VALUE",
    },
    {
      id: "pack-1",
      label: "Pack of 1 (500g)",
      subtitle: "Single starter pack",
      price: 350,
      compareAtPrice: 390,
    },
  ],
};

interface ProductDetailSectionProps {
  slug?: string;
  product?: ProductDetailData;
  onAddToCart?: (payload: {
    slug: string;
    title: string;
    pack: PackOption;
    quantity: number;
  }) => void;
  onBuyNow?: (payload: {
    slug: string;
    title: string;
    pack: PackOption;
    quantity: number;
  }) => void;
}

export default function ProductDetailSection({
  product = DEFAULT_PRODUCT,
  onAddToCart,
  onBuyNow,
}: ProductDetailSectionProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedPackId, setSelectedPackId] = useState<string>(
    product.packs[0]?.id ?? "",
  );
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedPack = useMemo(
    () =>
      product.packs.find((p) => p.id === selectedPackId) ?? product.packs[0],
    [product.packs, selectedPackId],
  );

  const unitPrice = selectedPack?.price ?? 0;
  const comparePrice = selectedPack?.compareAtPrice;
  const savingsAmount =
    comparePrice && comparePrice > unitPrice ? comparePrice - unitPrice : 0;

  const handleAdd = () => {
    if (!selectedPack) return;
    onAddToCart?.({
      slug: product.slug,
      title: product.title,
      pack: selectedPack,
      quantity: 1,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuy = () => {
    if (!selectedPack) return;
    onBuyNow?.({
      slug: product.slug,
      title: product.title,
      pack: selectedPack,
      quantity: 1,
    });
  };

  return (
    <section className="min-h-screen bg-[#F5F9F6] text-[#143625]">
      <div className="px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        {/* Main 2-Column Product Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Zoom Image + Thumbnails */}
          <div className="lg:col-span-6">
            <KarnaliProductZoom
              src={product.images[selectedImageIdx] ?? product.images[0]}
              alt={`${product.title} view ${selectedImageIdx + 1}`}
              origin={product.origin}
            />

            {product.images.length > 1 && (
              <div className="mt-3.5 grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => {
                  const active = idx === selectedImageIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      aria-label={`Select product image ${idx + 1}`}
                      className={`relative aspect-square overflow-hidden rounded-2xl border-2 transition ${
                        active
                          ? "border-[#00652c] ring-2 ring-[#00652c]/15"
                          : "border-[#DCEAD9] opacity-80 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.title} thumbnail ${idx + 1}`}
                        fill
                        sizes="140px"
                        className="object-cover object-center"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Scrollable Details + Fixed Bottom CTA */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:max-h-[640px]">
            <div className="min-h-0 flex-1 overflow-y-auto pr-1 no-scrollbar">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2.5 text-xs font-medium">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F0E8] px-3 py-1 text-[#143625]">
                    <span className="text-amber-500">★</span>
                    <span>{product.rating.toFixed(1)}</span>
                    <span className="text-[#143625]/65">
                      ({product.reviewCount} reviews)
                    </span>
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${
                      product.inStock
                        ? "bg-[#DCEAD9] text-[#00652c]"
                        : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        product.inStock ? "bg-[#00652c]" : "bg-amber-500"
                      }`}
                    />
                    {product.inStock ? "In Stock" : "Limited Batch"}
                  </span>
                </div>

                <h1 className="text-2xl font-semibold tracking-tight text-[#143625]">
                  {product.title}
                </h1>
                <p className="mt-1.5 text-sm text-[#143625]/70">
                  {product.subtitle}
                </p>

                {/* Price Row */}
                <div className="mt-5 flex flex-wrap items-baseline gap-3 border-y border-[#DCEAD9] py-4">
                  <span className="text-2xl font-bold text-[#00652c]">
                    Rs. {unitPrice.toLocaleString()}
                  </span>
                  {comparePrice && comparePrice > unitPrice && (
                    <span className="text-sm text-[#143625]/45 line-through">
                      Rs. {comparePrice.toLocaleString()}
                    </span>
                  )}
                  {savingsAmount > 0 && (
                    <span className="rounded-full bg-amber-300/70 px-2.5 py-0.5 text-xs font-semibold text-[#143625]">
                      SAVE Rs. {savingsAmount}
                    </span>
                  )}
                </div>

                {/* Pack Selector */}
                <div className="mt-5">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#143625]/70">
                    Choose Pack Size
                  </span>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {product.packs.map((pack) => {
                      const isSelected = pack.id === selectedPack?.id;
                      return (
                        <button
                          key={pack.id}
                          type="button"
                          onClick={() => setSelectedPackId(pack.id)}
                          className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition ${
                            isSelected
                              ? "border-[#00652c] bg-[#E6F0E8] ring-2 ring-[#00652c]/15"
                              : "border-[#DCEAD9] bg-white/70 hover:border-[#166534]/50"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-semibold text-[#143625]">
                              {pack.label}
                            </span>
                            {pack.badge && (
                              <span className="shrink-0 rounded-full bg-amber-300 px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#143625]">
                                {pack.badge}
                              </span>
                            )}
                          </div>
                          <div className="mt-2 flex items-baseline justify-between gap-2">
                            <span className="text-xs text-[#143625]/65">
                              {pack.subtitle}
                            </span>
                            <span className="text-sm font-bold text-[#00652c]">
                              Rs. {pack.price.toLocaleString()}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Description & Highlights */}
                <p className="mt-4 text-sm leading-relaxed text-[#143625]/80">
                  {product.description}
                </p>

                <ul className="mt-3.5 space-y-2 text-xs text-[#143625]/85 sm:text-sm">
                  {product.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#DCEAD9] text-[#00652c]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Trust Strip */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 rounded-2xl border border-[#DCEAD9] bg-[#E6F0E8]/60 p-3 text-center text-[11px] text-[#143625]/80">
                <div className="flex flex-col items-center gap-1">
                  <Leaf className="h-4 w-4 text-[#00652c]" />
                  <span>Pure Karnali</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  <span>Freshly Packed</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="h-4 w-4 text-[#166534]" />
                  <span>Quality Checked</span>
                </div>
              </div>
            </div>

            {/* Action Buttons Outside Scrollable Div */}
            <div className="mt-4 flex shrink-0 flex-col gap-2.5 border-t border-[#DCEAD9] pt-3.5 sm:flex-row">
              <button
                type="button"
                onClick={handleAdd}
                disabled={!product.inStock}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-[#00652c] px-5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(0,101,44,0.22)] transition hover:bg-[#166534] disabled:opacity-50"
              >
                <ShoppingBag className="h-4 w-4 text-amber-300" />
                <span>
                  {addedFeedback
                    ? "Added to Cart"
                    : `Add to Cart — Rs. ${unitPrice.toLocaleString()}`}
                </span>
              </button>

              <button
                type="button"
                onClick={handleBuy}
                disabled={!product.inStock}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl border border-[#00652c] bg-[#E6F0E8] px-5 text-sm font-semibold text-[#00652c] transition hover:bg-[#DCEAD9] disabled:opacity-50"
              >
                <span>Buy Now</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <ProductTabs />
        </div>

        <RelatedProducts />
      </div>
    </section>
  );
}
