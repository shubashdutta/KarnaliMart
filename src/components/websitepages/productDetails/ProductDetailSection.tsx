// "use client";

// import React, { useEffect, useMemo, useState } from "react";
// import Image, { type StaticImageData } from "next/image";
// import { Check, Leaf, ShieldCheck, ShoppingBag, Sparkles } from "lucide-react";

// import grainImg from "@/public/assets/images/Product1.png";
// import kitchenImg from "@/public/assets/images/product2.png";
// import { useGetProductById } from "@/src/hooks/useProductList";
// import ProductTabs from "./ProductTabs";
// import KarnaliProductZoom from "./KarnaliProductZoom";
// import RelatedProducts from "../../common/RelatedProducts";

// export interface WeightAttribute {
//   id: string;
//   label: string;
//   price: number;
//   compareAtPrice?: number;
//   note?: string;
// }

// export interface ProductDetailData {
//   id: string;
//   slug: string;
//   title: string;
//   subtitle: string;
//   origin: string;
//   rating: number;
//   reviewCount: number;
//   inStock: boolean;
//   description: string;
//   highlights: string[];
//   images: (string | StaticImageData)[];
//   weights: WeightAttribute[];
// }

// const DEFAULT_PRODUCT: ProductDetailData = {
//   id: "sdfcvcxa",
//   slug: "jumli-marsi-organic-red-rice",
//   title: "Jumli Marsi Organic Red Rice",
//   subtitle: "High-Altitude Heritage Grain • Unpolished",
//   origin: "Jumla Valley, Karnali (2,600m+)",
//   rating: 4.9,
//   reviewCount: 48,
//   inStock: true,
//   description:
//     "Grown in the high hills of Karnali with pure mountain meltwater and zero synthetic chemicals. Nutty aroma, rich texture, and traditional Himalayan nourishment.",
//   highlights: [
//     "100% unpolished & chemical-free harvest",
//     "Sourced directly from Karnali smallholder farmers",
//     "Naturally rich in fiber, antioxidants & minerals",
//   ],
//   images: [grainImg, kitchenImg, grainImg, kitchenImg],
//   weights: [
//     {
//       id: "wt-1kg",
//       label: "1kg",
//       price: 680,
//       compareAtPrice: 740,
//       note: "Everyday pack",
//     },
//     {
//       id: "wt-2kg",
//       label: "2kg",
//       price: 1320,
//       compareAtPrice: 1450,
//       note: "Popular choice",
//     },
//     {
//       id: "wt-5kg",
//       label: "5kg",
//       price: 3150,
//       compareAtPrice: 3500,
//       note: "Bulk household",
//     },
//   ],
// };

// function mapApiProduct(raw: any, fallbackId?: string): ProductDetailData {
//   const item = raw?.data?.data ?? raw?.data ?? raw;
//   if (!item || typeof item !== "object") {
//     return { ...DEFAULT_PRODUCT, id: fallbackId ?? DEFAULT_PRODUCT.id };
//   }

//   const rawImages = Array.isArray(item.images)
//     ? item.images
//     : Array.isArray(item.imageUrls)
//       ? item.imageUrls
//       : [];

//   const rawWeights = Array.isArray(item.weights)
//     ? item.weights
//     : Array.isArray(item.variants)
//       ? item.variants
//       : [];

//   const weights: WeightAttribute[] =
//     rawWeights.length > 0
//       ? rawWeights.map((w: any, idx: number) => ({
//           id: String(w.id ?? w._id ?? `wt-${idx}`),
//           label: String(w.label ?? w.weight ?? w.name ?? "Standard"),
//           price: Number(w.price ?? item.price ?? 0),
//           compareAtPrice:
//             w.compareAtPrice != null ? Number(w.compareAtPrice) : undefined,
//           note: w.note,
//         }))
//       : item.price != null
//         ? [
//             {
//               id: "default-wt",
//               label: item.unit ?? item.weight ?? "Pack",
//               price: Number(item.price),
//               compareAtPrice:
//                 item.compareAtPrice != null
//                   ? Number(item.compareAtPrice)
//                   : undefined,
//             },
//           ]
//         : DEFAULT_PRODUCT.weights;

//   return {
//     id: String(item.id ?? item._id ?? fallbackId ?? DEFAULT_PRODUCT.id),
//     slug: String(item.slug ?? DEFAULT_PRODUCT.slug),
//     title: String(item.title ?? item.name ?? DEFAULT_PRODUCT.title),
//     subtitle: String(
//       item.subtitle ?? item.shortDescription ?? DEFAULT_PRODUCT.subtitle,
//     ),
//     origin: String(item.origin ?? DEFAULT_PRODUCT.origin),
//     rating: Number(item.rating ?? DEFAULT_PRODUCT.rating),
//     reviewCount: Number(item.reviewCount ?? DEFAULT_PRODUCT.reviewCount),
//     inStock:
//       typeof item.inStock === "boolean"
//         ? item.inStock
//         : typeof item.isAvailable === "boolean"
//           ? item.isAvailable
//           : DEFAULT_PRODUCT.inStock,
//     description: String(item.description ?? DEFAULT_PRODUCT.description),
//     highlights: Array.isArray(item.highlights)
//       ? item.highlights
//       : DEFAULT_PRODUCT.highlights,
//     images: rawImages.length > 0 ? rawImages : DEFAULT_PRODUCT.images,
//     weights,
//   };
// }

// interface ProductDetailSectionProps {
//   id?: string;
//   product?: ProductDetailData;
//   onAddToCart?: (payload: {
//     id: string;
//     slug: string;
//     title: string;
//     weight: WeightAttribute;
//     quantity: number;
//   }) => void;
//   onBuyNow?: (payload: {
//     id: string;
//     slug: string;
//     title: string;
//     weight: WeightAttribute;
//     quantity: number;
//   }) => void;
// }

// export default function ProductDetailSection({
//   id,
//   product,
//   onAddToCart,
//   onBuyNow,
// }: ProductDetailSectionProps) {
//   const { data: apiData, isLoading } = useGetProductById(id);

//   const activeProduct = useMemo(() => {
//     if (product) return product;
//     if (apiData) return mapApiProduct(apiData, id);
//     return { ...DEFAULT_PRODUCT, id: id ?? DEFAULT_PRODUCT.id };
//   }, [product, apiData, id]);

//   const [quantity, setQuantity] = useState(1);
//   const [selectedImageIdx, setSelectedImageIdx] = useState(0);
//   const [selectedWeightId, setSelectedWeightId] = useState<string>(
//     activeProduct.weights[0]?.id ?? "",
//   );
//   const [addedFeedback, setAddedFeedback] = useState(false);

//   useEffect(() => {
//     setSelectedWeightId(activeProduct.weights[0]?.id ?? "");
//     setSelectedImageIdx(0);
//   }, [activeProduct]);

//   const selectedWeight = useMemo(
//     () =>
//       activeProduct.weights.find((w) => w.id === selectedWeightId) ??
//       activeProduct.weights[0],
//     [activeProduct.weights, selectedWeightId],
//   );

//   const unitPrice = selectedWeight?.price ?? 0;
//   const comparePrice = selectedWeight?.compareAtPrice;
//   const savingsAmount =
//     comparePrice && comparePrice > unitPrice ? comparePrice - unitPrice : 0;

//   const totalPrice = unitPrice * quantity;

//   const handleAdd = () => {
//     if (!selectedWeight || quantity < 1) return;
//     onAddToCart?.({
//       id: activeProduct.id,
//       slug: activeProduct.slug,
//       title: activeProduct.title,
//       weight: selectedWeight,
//       quantity,
//     });
//     setAddedFeedback(true);
//     window.setTimeout(() => setAddedFeedback(false), 1800);
//   };

//   const handleBuy = () => {
//     if (!selectedWeight || quantity < 1) return;
//     onBuyNow?.({
//       id: activeProduct.id,
//       slug: activeProduct.slug,
//       title: activeProduct.title,
//       weight: selectedWeight,
//       quantity,
//     });
//   };

//   if (isLoading && !product && !apiData) {
//     return (
//       <section className="min-h-screen bg-[#F5F9F6] text-[#143625]">
//         <div className="px-4 py-16 text-center text-sm font-medium text-[#143625]/75">
//           Loading product details...
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="min-h-screen bg-[#F5F9F6] text-[#143625]">
//       <div className="px-4 pb-20 pt-6 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
//           <div className="lg:col-span-6">
//             <KarnaliProductZoom
//               src={
//                 activeProduct.images[selectedImageIdx] ??
//                 activeProduct.images[0]
//               }
//               alt={`${activeProduct.title} view ${selectedImageIdx + 1}`}
//               origin={activeProduct.origin}
//             />

//             {activeProduct.images.length > 1 && (
//               <div className="mt-3.5 grid grid-cols-4 gap-3">
//                 {activeProduct.images.map((img, idx) => {
//                   const active = idx === selectedImageIdx;
//                   return (
//                     <button
//                       key={idx}
//                       type="button"
//                       onClick={() => setSelectedImageIdx(idx)}
//                       aria-label={`Select product image ${idx + 1}`}
//                       className={`relative aspect-square overflow-hidden rounded-2xl border-2 transition ${
//                         active
//                           ? "border-[#00652c] ring-2 ring-[#00652c]/15"
//                           : "border-[#DCEAD9] opacity-80 hover:opacity-100"
//                       }`}
//                     >
//                       <Image
//                         src={img}
//                         alt={`${activeProduct.title} thumbnail ${idx + 1}`}
//                         fill
//                         sizes="140px"
//                         className="object-cover object-center"
//                       />
//                     </button>
//                   );
//                 })}
//               </div>
//             )}
//           </div>

//           <div className="flex flex-col justify-between lg:col-span-6 lg:max-h-[680px]">
//             <div className="min-h-0 flex-1 overflow-y-auto pr-1 no-scrollbar">
//               <div>
//                 <div className="mb-3 flex flex-wrap items-center gap-2.5 text-xs font-medium">
//                   <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F0E8] px-3 py-1 text-[#143625]">
//                     <span className="text-amber-500">★</span>
//                     <span>{activeProduct.rating.toFixed(1)}</span>
//                     <span className="text-[#143625]/65">
//                       ({activeProduct.reviewCount} reviews)
//                     </span>
//                   </span>

//                   <span
//                     className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${
//                       activeProduct.inStock
//                         ? "bg-[#DCEAD9] text-[#00652c]"
//                         : "bg-amber-100 text-amber-900"
//                     }`}
//                   >
//                     <span
//                       className={`h-2 w-2 rounded-full ${
//                         activeProduct.inStock ? "bg-[#00652c]" : "bg-amber-500"
//                       }`}
//                     />
//                     {activeProduct.inStock ? "In Stock" : "Limited Batch"}
//                   </span>
//                 </div>

//                 <h1 className="text-2xl font-semibold tracking-tight text-[#143625]">
//                   {activeProduct.title}
//                 </h1>
//                 <p className="mt-1.5 text-sm text-[#143625]/70">
//                   {activeProduct.subtitle}
//                 </p>

//                 <div className="mt-5 flex flex-wrap items-baseline gap-3 border-y border-[#DCEAD9] py-4">
//                   <span className="text-2xl font-bold text-[#00652c]">
//                     Rs. {unitPrice.toLocaleString()}
//                   </span>
//                   {comparePrice && comparePrice > unitPrice && (
//                     <span className="text-sm text-[#143625]/45 line-through">
//                       Rs. {comparePrice.toLocaleString()}
//                     </span>
//                   )}
//                   {savingsAmount > 0 && (
//                     <span className="rounded-full bg-amber-300/70 px-2.5 py-0.5 text-xs font-semibold text-[#143625]">
//                       SAVE Rs. {savingsAmount.toLocaleString()}
//                     </span>
//                   )}
//                 </div>

//                 {activeProduct.weights.length > 0 && (
//                   <div className="mt-5">
//                     <div className="flex items-center justify-between">
//                       <span className="text-xs font-medium text-[#143625]/75">
//                         Select Weight
//                       </span>
//                       {selectedWeight?.note && (
//                         <span className="text-xs text-[#143625]/60">
//                           {selectedWeight.note}
//                         </span>
//                       )}
//                     </div>

//                     <div className="mt-2 flex flex-wrap gap-2.5">
//                       {activeProduct.weights.map((wt) => {
//                         const active = wt.id === selectedWeight?.id;
//                         return (
//                           <button
//                             key={wt.id}
//                             type="button"
//                             onClick={() => setSelectedWeightId(wt.id)}
//                             className={`inline-flex cursor-pointer min-w-[84px] items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition ${
//                               active
//                                 ? "border-[#00652c] bg-[#00652c] text-white"
//                                 : "border-[#DCEAD9] bg-white text-[#143625] hover:border-[#00652c]/50"
//                             }`}
//                           >
//                             <span>{wt.label}</span>
//                             <span
//                               className={`text-xs tabular-nums ${
//                                 active ? "text-amber-200" : "text-[#143625]/65"
//                               }`}
//                             >
//                               Rs. {wt.price.toLocaleString()}
//                             </span>
//                           </button>
//                         );
//                       })}
//                     </div>
//                   </div>
//                 )}

//                 <p className="mt-4 text-sm leading-relaxed text-[#143625]/80">
//                   {activeProduct.description}
//                 </p>

//                 <ul className="mt-3.5 space-y-2 text-xs text-[#143625]/85 sm:text-sm">
//                   {activeProduct.highlights.map((item, idx) => (
//                     <li key={idx} className="flex items-start gap-2.5">
//                       <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#DCEAD9] text-[#00652c]">
//                         <Check className="h-3 w-3" />
//                       </span>
//                       <span>{item}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>

//               <div className="mt-6 grid grid-cols-3 gap-2.5 rounded-2xl border border-[#DCEAD9] bg-[#E6F0E8]/60 p-3 text-center text-[11px] text-[#143625]/80">
//                 <div className="flex flex-col items-center gap-1">
//                   <Leaf className="h-4 w-4 text-[#00652c]" />
//                   <span>Pure Karnali</span>
//                 </div>
//                 <div className="flex flex-col items-center gap-1">
//                   <Sparkles className="h-4 w-4 text-amber-500" />
//                   <span>Freshly Packed</span>
//                 </div>
//                 <div className="flex flex-col items-center gap-1">
//                   <ShieldCheck className="h-4 w-4 text-[#166534]" />
//                   <span>Quality Checked</span>
//                 </div>
//               </div>
//             </div>

//             <div className="mt-7 flex shrink-0 flex-row items-center gap-2.5 border-t border-[#DCEAD9] pt-5">
//               <div className="inline-flex h-11 shrink-0 items-center rounded-full border border-[#143625]/35 bg-white px-1.5 text-[#143625]">
//                 <button
//                   type="button"
//                   onClick={() => setQuantity((q) => Math.max(1, q - 1))}
//                   aria-label="Decrease quantity"
//                   className="flex h-8 w-8 items-center justify-center rounded-full text-base font-medium transition hover:bg-[#E6F0E8] active:scale-95"
//                 >
//                   −
//                 </button>
//                 <span className="min-w-7 text-center text-sm font-semibold tabular-nums">
//                   {quantity}
//                 </span>
//                 <button
//                   type="button"
//                   onClick={() => setQuantity((q) => q + 1)}
//                   aria-label="Increase quantity"
//                   className="flex h-8 w-8 items-center justify-center rounded-full text-base font-medium transition hover:bg-[#E6F0E8] active:scale-95"
//                 >
//                   +
//                 </button>
//               </div>

//               <button
//                 type="button"
//                 onClick={handleAdd}
//                 disabled={!activeProduct.inStock}
//                 className="inline-flex cursor-pointer h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#00652c] px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(0,101,44,0.18)] transition hover:bg-[#166534] active:scale-[0.99] disabled:opacity-50"
//               >
//                 <ShoppingBag className="h-4 w-4 shrink-0 text-amber-300" />
//                 <span className="truncate">
//                   {addedFeedback
//                     ? `Added (${quantity})`
//                     : `Add to Cart · Rs. ${totalPrice.toLocaleString()}`}
//                 </span>
//               </button>

//               <button
//                 type="button"
//                 onClick={handleBuy}
//                 disabled={!activeProduct.inStock}
//                 className="inline-flex cursor-pointer h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#00652c] bg-[#E6F0E8] px-4 text-sm font-semibold text-[#00652c] transition hover:bg-[#DCEAD9] active:scale-[0.99] disabled:opacity-50"
//               >
//                 <span>Buy Now</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="mt-10">
//           <ProductTabs />
//         </div>

//         <RelatedProducts />
//       </div>
//     </section>
//   );
// }

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Leaf,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

import grainImg from "@/public/assets/images/Product1.png";
import kitchenImg from "@/public/assets/images/product2.png";
import { useGetProductById } from "@/src/hooks/useProductList";
import ProductTabs from "./ProductTabs";
import KarnaliProductZoom from "./KarnaliProductZoom";
import RelatedProducts from "../../common/RelatedProducts";

export interface WeightAttribute {
  id: string;
  label: string;
  price: number;
  compareAtPrice?: number;
  note?: string;
}

export interface ProductDetailData {
  id: string;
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
  id: "sdfcvcxa",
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

function parseAmount(val: unknown): number {
  if (typeof val === "number") return Number.isFinite(val) ? val : 0;
  if (typeof val === "string") {
    const cleaned = Number(val.replace(/,/g, "").trim());
    return Number.isFinite(cleaned) ? cleaned : 0;
  }
  return 0;
}

function stripHtmlTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function mapApiProduct(raw: any, fallbackId?: string): ProductDetailData {
  const item = raw?.data?.data ?? raw?.data ?? raw;
  if (!item || typeof item !== "object") {
    return { ...DEFAULT_PRODUCT, id: fallbackId ?? DEFAULT_PRODUCT.id };
  }

  const rawImages: unknown[] = Array.isArray(item.productImage)
    ? item.productImage
    : Array.isArray(item.images)
      ? item.images
      : Array.isArray(item.imageUrls)
        ? item.imageUrls
        : [];

  const validImages = rawImages.filter(
    (img): img is string | StaticImageData =>
      (typeof img === "string" && img.trim().length > 0) ||
      (typeof img === "object" && img !== null && "src" in img),
  );

  const rawWeights = Array.isArray(item.weights)
    ? item.weights
    : Array.isArray(item.variants) && item.variants.length > 0
      ? item.variants
      : [];

  const basePrice = parseAmount(item.price ?? item.defaultVariant?.price);
  const rawCompare = parseAmount(
    item.comparePrice ?? item.defaultVariant?.comparePrice,
  );
  const baseCompareAtPrice = rawCompare > basePrice ? rawCompare : undefined;

  const weights: WeightAttribute[] =
    rawWeights.length > 0
      ? rawWeights.map((w: any, idx: number) => {
          const wPrice = parseAmount(w.price ?? basePrice);
          const wCompare = parseAmount(w.comparePrice ?? w.compareAtPrice);
          return {
            id: String(w.id ?? w._id ?? `wt-${idx}`),
            label: String(w.label ?? w.weight ?? w.name ?? "Standard"),
            price: wPrice,
            compareAtPrice: wCompare > wPrice ? wCompare : undefined,
            note: w.note,
          };
        })
      : [
          {
            id: "default-unit",
            label: String(
              item.unit ??
                item.weight ??
                item.productCode ??
                item.brand?.name ??
                "Unit",
            ),
            price: basePrice,
            compareAtPrice: baseCompareAtPrice,
          },
        ];

  const tagHighlights = Array.isArray(item.tags)
    ? item.tags
        .map((t: any) => t?.tag?.name)
        .filter(
          (name: unknown): name is string =>
            typeof name === "string" && name.trim().length > 0,
        )
    : [];

  const warrantyHighlight = item.refundAndWarranty?.warrantyPeriod
    ? [`${item.refundAndWarranty.warrantyPeriod}-month warranty`]
    : [];

  const returnHighlight =
    item.refundAndWarranty?.isReturnable && item.refundAndWarranty?.returnPeriod
      ? [`${item.refundAndWarranty.returnPeriod}-day return policy`]
      : [];

  const derivedHighlights = Array.isArray(item.highlights)
    ? item.highlights
    : [...warrantyHighlight, ...returnHighlight, ...tagHighlights].length > 0
      ? [...warrantyHighlight, ...returnHighlight, ...tagHighlights]
      : DEFAULT_PRODUCT.highlights;

  const rawDescription =
    typeof item.description === "string" && item.description.trim().length > 0
      ? stripHtmlTags(item.description)
      : DEFAULT_PRODUCT.description;

  const resolvedInStock =
    typeof item.inStock === "boolean"
      ? item.inStock
      : typeof item.isAvailable === "boolean"
        ? item.isAvailable
        : item.status
          ? String(item.status).toUpperCase() === "ACTIVE"
          : DEFAULT_PRODUCT.inStock;

  return {
    id: String(item.id ?? item._id ?? fallbackId ?? DEFAULT_PRODUCT.id),
    slug: String(item.slug ?? DEFAULT_PRODUCT.slug),
    title: String(item.name ?? item.title ?? DEFAULT_PRODUCT.title),
    subtitle: String(
      item.shortDescription ??
        item.subtitle ??
        item.metaTitle ??
        DEFAULT_PRODUCT.subtitle,
    ),
    origin: String(
      item.origin ??
        item.brand?.name ??
        item.category?.name ??
        DEFAULT_PRODUCT.origin,
    ),
    rating: Number(item.rating ?? DEFAULT_PRODUCT.rating),
    reviewCount: Number(item.reviewCount ?? DEFAULT_PRODUCT.reviewCount),
    inStock: resolvedInStock,
    description: rawDescription,
    highlights: derivedHighlights,
    images: validImages.length > 0 ? validImages : DEFAULT_PRODUCT.images,
    weights,
  };
}

interface ProductDetailSectionProps {
  id?: string;
  product?: ProductDetailData;
  onAddToCart?: (payload: {
    id: string;
    slug: string;
    title: string;
    weight: WeightAttribute;
    quantity: number;
  }) => void;
  onBuyNow?: (payload: {
    id: string;
    slug: string;
    title: string;
    weight: WeightAttribute;
    quantity: number;
  }) => void;
}

export default function ProductDetailSection({
  id,
  product,
  onAddToCart,
  onBuyNow,
}: ProductDetailSectionProps) {
  const { data: apiData, isLoading } = useGetProductById(id);

  const activeProduct = useMemo(() => {
    if (product) return product;
    if (apiData) return mapApiProduct(apiData, id);
    return { ...DEFAULT_PRODUCT, id: id ?? DEFAULT_PRODUCT.id };
  }, [product, apiData, id]);

  const [quantity, setQuantity] = useState(1);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedWeightId, setSelectedWeightId] = useState<string>(
    activeProduct.weights[0]?.id ?? "",
  );
  const [addedFeedback, setAddedFeedback] = useState(false);

  const thumbStripRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSelectedWeightId(activeProduct.weights[0]?.id ?? "");
    setSelectedImageIdx(0);
  }, [activeProduct]);

  useEffect(() => {
    const container = thumbStripRef.current;
    if (!container) return;
    const activeThumb = container.children[selectedImageIdx] as
      | HTMLElement
      | undefined;
    activeThumb?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
  }, [selectedImageIdx]);

  const selectedWeight = useMemo(
    () =>
      activeProduct.weights.find((w) => w.id === selectedWeightId) ??
      activeProduct.weights[0],
    [activeProduct.weights, selectedWeightId],
  );

  const unitPrice = selectedWeight?.price ?? 0;
  const comparePrice = selectedWeight?.compareAtPrice;
  const savingsAmount =
    comparePrice && comparePrice > unitPrice ? comparePrice - unitPrice : 0;

  const totalPrice = unitPrice * quantity;

  const handlePrevImage = () => {
    setSelectedImageIdx((prev) =>
      prev === 0 ? activeProduct.images.length - 1 : prev - 1,
    );
  };

  const handleNextImage = () => {
    setSelectedImageIdx((prev) =>
      prev === activeProduct.images.length - 1 ? 0 : prev + 1,
    );
  };

  const handleAdd = () => {
    if (!selectedWeight || quantity < 1) return;
    onAddToCart?.({
      id: activeProduct.id,
      slug: activeProduct.slug,
      title: activeProduct.title,
      weight: selectedWeight,
      quantity,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleBuy = () => {
    if (!selectedWeight || quantity < 1) return;
    onBuyNow?.({
      id: activeProduct.id,
      slug: activeProduct.slug,
      title: activeProduct.title,
      weight: selectedWeight,
      quantity,
    });
  };

  if (isLoading && !product && !apiData) {
    return (
      <section className="min-h-screen bg-[#F5F9F6] text-[#143625]">
        <div className="px-4 py-16 text-center text-sm font-medium text-[#143625]/75">
          Loading product details...
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#F5F9F6] text-[#143625]">
      <div className="px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <KarnaliProductZoom
              src={
                activeProduct.images[selectedImageIdx] ??
                activeProduct.images[0]
              }
              alt={`${activeProduct.title} view ${selectedImageIdx + 1}`}
              origin={activeProduct.origin}
            />

            {activeProduct.images.length > 1 && (
              <div className="mt-3.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevImage}
                  aria-label="Previous product image"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#DCEAD9] bg-white text-[#143625] shadow-xs transition hover:border-[#00652c] hover:bg-[#E6F0E8] hover:text-[#00652c] active:scale-95"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div
                  ref={thumbStripRef}
                  className="flex min-w-0 flex-1 items-center gap-2.5 overflow-x-auto py-1 no-scrollbar"
                >
                  {activeProduct.images.map((img, idx) => {
                    const active = idx === selectedImageIdx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedImageIdx(idx)}
                        aria-label={`Select product image ${idx + 1}`}
                        className={`relative aspect-square w-16 shrink-0 cursor-pointer overflow-hidden rounded-2xl border-2 transition sm:w-[72px] ${
                          active
                            ? "border-[#00652c] ring-2 ring-[#00652c]/15"
                            : "border-[#DCEAD9] opacity-80 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={img}
                          alt={`${activeProduct.title} thumbnail ${idx + 1}`}
                          fill
                          sizes="80px"
                          className="object-cover object-center"
                        />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleNextImage}
                  aria-label="Next product image"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#DCEAD9] bg-white text-[#143625] shadow-xs transition hover:border-[#00652c] hover:bg-[#E6F0E8] hover:text-[#00652c] active:scale-95"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between lg:col-span-6 lg:max-h-[680px]">
            <div className="min-h-0 flex-1 overflow-y-auto pr-1 no-scrollbar">
              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2.5 text-xs font-medium">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F0E8] px-3 py-1 text-[#143625]">
                    <span className="text-amber-500">★</span>
                    <span>{activeProduct.rating.toFixed(1)}</span>
                    <span className="text-[#143625]/65">
                      ({activeProduct.reviewCount} reviews)
                    </span>
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${
                      activeProduct.inStock
                        ? "bg-[#DCEAD9] text-[#00652c]"
                        : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        activeProduct.inStock ? "bg-[#00652c]" : "bg-amber-500"
                      }`}
                    />
                    {activeProduct.inStock ? "In Stock" : "Limited Batch"}
                  </span>
                </div>

                <h1 className="text-2xl font-semibold tracking-tight text-[#143625]">
                  {activeProduct.title}
                </h1>
                <p className="mt-1.5 text-sm text-[#143625]/70">
                  {activeProduct.subtitle}
                </p>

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

                {activeProduct.weights.length > 0 && (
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
                      {activeProduct.weights.map((wt) => {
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
                  {activeProduct.description}
                </p>

                <ul className="mt-3.5 space-y-2 text-xs text-[#143625]/85 sm:text-sm">
                  {activeProduct.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#DCEAD9] text-[#00652c]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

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
                disabled={!activeProduct.inStock}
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
                disabled={!activeProduct.inStock}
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
