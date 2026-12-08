"use client";

import React, { useMemo, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { Check, Leaf, ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";

import grainImg from "@/public/assets/images/Product1.png";
import kitchenImg from "@/public/assets/images/product2.png";
import ProductTabs from "./ProductTabs";
import KarnaliProductZoom from "./KarnaliProductZoom";
import RelatedProducts from "../../common/RelatedProducts";

export interface WeightAttribute {
  id: string;
  label: string; // e.g., "1kg", "2kg", "5kg"
  price: number;
  compareAtPrice?: number;
  note?: string;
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
  weights: WeightAttribute[];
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
  ],
  images: [grainImg, kitchenImg, grainImg, kitchenImg],
  weights: [
    {
      id: "wt-1kg",
      label: "1kg",
      price: 680,
      compareAtPrice: 740,
      note: "Everyday pack",
    },
    {
      id: "wt-2kg",
      label: "2kg",
      price: 1320,
      compareAtPrice: 1450,
      note: "Popular choice",
    },
    {
      id: "wt-5kg",
      label: "5kg",
      price: 3150,
      compareAtPrice: 3500,
      note: "Bulk household",
    },
  ],
};

interface ProductDetailSectionProps {
  slug?: string;
  product?: ProductDetailData;
  onAddToCart?: (payload: {
    slug: string;
    title: string;
    weight: WeightAttribute;
    quantity: number;
  }) => void;
  onBuyNow?: (payload: {
    slug: string;
    title: string;
    weight: WeightAttribute;
    quantity: number;
  }) => void;
}

export default function ProductDetailSection({
  product = DEFAULT_PRODUCT,
  onAddToCart,
  onBuyNow,
}: ProductDetailSectionProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedWeightId, setSelectedWeightId] = useState<string>(
    product.weights[0]?.id ?? "",
  );
  const [addedFeedback, setAddedFeedback] = useState(false);

  const selectedWeight = useMemo(
    () =>
      product.weights.find((w) => w.id === selectedWeightId) ??
      product.weights[0],
    [product.weights, selectedWeightId],
  );

  const unitPrice = selectedWeight?.price ?? 0;
  const comparePrice = selectedWeight?.compareAtPrice;
  const savingsAmount =
    comparePrice && comparePrice > unitPrice ? comparePrice - unitPrice : 0;

  const totalPrice = unitPrice * quantity;

  const handleAdd = () => {
    if (!selectedWeight || quantity < 1) return;
    onAddToCart?.({
      slug: product.slug,
      title: product.title,
      weight: selectedWeight,
      quantity,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuy = () => {
    if (!selectedWeight || quantity < 1) return;
    onBuyNow?.({
      slug: product.slug,
      title: product.title,
      weight: selectedWeight,
      quantity,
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
          <div className="flex flex-col justify-between lg:col-span-6 lg:max-h-[680px]">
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
                      SAVE Rs. {savingsAmount.toLocaleString()}
                    </span>
                  )}
                </div>

                {/* Weight Attribute Selector (1kg, 2kg, 5kg) */}
                {product.weights.length > 0 && (
                  <div className="mt-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#143625]/75">
                        Select Weight
                      </span>
                      {selectedWeight?.note && (
                        <span className="text-xs text-[#143625]/60">
                          {selectedWeight.note}
                        </span>
                      )}
                    </div>

                    <div className="mt-2 flex flex-wrap gap-2.5">
                      {product.weights.map((wt) => {
                        const active = wt.id === selectedWeight?.id;
                        return (
                          <button
                            key={wt.id}
                            type="button"
                            onClick={() => setSelectedWeightId(wt.id)}
                            className={`inline-flex cursor-pointer min-w-[84px] items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition ${
                              active
                                ? "border-[#00652c] bg-[#00652c] text-white"
                                : "border-[#DCEAD9] bg-white text-[#143625] hover:border-[#00652c]/50"
                            }`}
                          >
                            <span>{wt.label}</span>
                            <span
                              className={`text-xs tabular-nums ${
                                active ? "text-amber-200" : "text-[#143625]/65"
                              }`}
                            >
                              Rs. {wt.price.toLocaleString()}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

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

            {/* Pill Quantity Stepper + Balanced Add to Cart & Buy Now */}
            <div className="mt-7 flex shrink-0 flex-row items-center gap-2.5 border-t border-[#DCEAD9] pt-5">
              <div className="inline-flex h-11 shrink-0 items-center rounded-full border border-[#143625]/35 bg-white px-1.5 text-[#143625]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-base font-medium transition hover:bg-[#E6F0E8] active:scale-95"
                >
                  −
                </button>
                <span className="min-w-7 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-base font-medium transition hover:bg-[#E6F0E8] active:scale-95"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                disabled={!product.inStock}
                className="inline-flex cursor-pointer h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#00652c] px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(0,101,44,0.18)] transition hover:bg-[#166534] active:scale-[0.99] disabled:opacity-50"
              >
                <ShoppingBag className="h-4 w-4 shrink-0 text-amber-300" />
                <span className="truncate">
                  {addedFeedback
                    ? `Added (${quantity})`
                    : `Add to Cart · Rs. ${totalPrice.toLocaleString()}`}
                </span>
              </button>

              <button
                type="button"
                onClick={handleBuy}
                disabled={!product.inStock}
                className="inline-flex cursor-pointer h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#00652c] bg-[#E6F0E8] px-4 text-sm font-semibold text-[#00652c] transition hover:bg-[#DCEAD9] active:scale-[0.99] disabled:opacity-50"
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
