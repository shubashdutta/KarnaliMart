// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useState, type MouseEvent } from "react";

// export interface ProductCardData {
//   id: string;
//   title: string;
//   imageUrl: string;
//   href: string;
//   price: number;
//   compareAtPrice?: number;
//   currency?: string;
//   alt?: string;
// }

// interface ProductCardProps {
//   product: ProductCardData;
//   onAddToCart?: (product: ProductCardData, quantity: number) => void;
// }

// const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
//   const [quantity, setQuantity] = useState(1);
//   const currency = product.currency ?? "Rs.";

//   const handleAddToCart = (event: MouseEvent<HTMLButtonElement>) => {
//     event.preventDefault();
//     event.stopPropagation();
//     onAddToCart?.(product, quantity);
//   };

//   return (
//     <article className="group flex flex-col font-sans text-[#143625]">
//       <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-md bg-[#F5F9F6]">
//         <Link href={product.href} className="block h-full w-full">
//           {product.imageUrl ? (
//             <Image
//               src={product.imageUrl}
//               alt={product.alt ?? product.title}
//               width={600}
//               height={645}
//               unoptimized
//               loading="lazy"
//               className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
//             />
//           ) : (
//             <div className="flex h-full w-full items-center justify-center bg-[#E6F0E8] text-xs font-medium text-[#143625]/60">
//               Add Product Image URL
//             </div>
//           )}
//         </Link>

//         {product.compareAtPrice !== undefined &&
//           product.compareAtPrice > product.price && (
//             <span className="absolute left-3 top-3 z-10 rounded-md bg-[#00652c] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
//               Save
//             </span>
//           )}

//         <div className="absolute inset-x-0 bottom-0 flex h-10 items-stretch bg-[#00652c] text-white opacity-100 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
//           <div className="flex items-center border-r border-white/20">
//             <button
//               type="button"
//               aria-label={`Decrease quantity for ${product.title}`}
//               onClick={() =>
//                 setQuantity((currentQuantity) => Math.max(1, currentQuantity - 1))
//               }
//               className="px-2.5 text-sm font-semibold hover:bg-black/10"
//             >
//               -
//             </button>
//             <span className="min-w-6 text-center text-xs font-semibold leading-10">
//               {quantity}
//             </span>
//             <button
//               type="button"
//               aria-label={`Increase quantity for ${product.title}`}
//               onClick={() => setQuantity((currentQuantity) => currentQuantity + 1)}
//               className="px-2.5 text-sm font-semibold hover:bg-black/10"
//             >
//               +
//             </button>
//           </div>
//           <button
//             type="button"
//             aria-label={`Add ${product.title} to cart`}
//             onClick={handleAddToCart}
//             className="flex-1 text-center text-[11px] font-bold uppercase tracking-wider hover:bg-[#143625]"
//           >
//             Add to Cart
//           </button>
//         </div>
//       </div>

//       <Link
//         href={product.href}
//         className="mt-3.5 min-h-10 line-clamp-2 text-center text-sm font-medium leading-snug text-[#1F2924] transition-colors hover:text-[#00652c]"
//       >
//         {product.title}
//       </Link>

//       <div className="mt-1.5 flex min-h-6 items-center justify-center gap-2 text-xs sm:text-sm">
//         {product.compareAtPrice !== undefined && (
//           <span className="text-[#1F2924]/55 line-through">
//             {currency} {product.compareAtPrice.toFixed(2)}
//           </span>
//         )}
//         <span className="font-bold text-[#00652c]">
//           {currency} {product.price.toFixed(2)}
//         </span>
//       </div>
//     </article>
//   );
// };

// export default ProductCard;

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { getProductDetailHref } from "./productLinks";
import { StaticImageData } from "next/image";

export interface ProductCardData {
  id: string;
  title: string;
  imageUrl: string | StaticImageData;
  href: string;
  price: number;
  compareAtPrice?: number;
  currency?: string;
  alt?: string;
}

interface ProductCardProps {
  product: ProductCardData;
  showSaveBadge?: boolean;
  onAddToCart?: (product: ProductCardData, quantity: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  showSaveBadge = false,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);

  const currency = product.currency ?? "Rs.";
  const hasDiscount =
    product.compareAtPrice !== undefined &&
    product.compareAtPrice > product.price;
  const shouldShowSaveBadge = Boolean(showSaveBadge && hasDiscount);
  const productHref = getProductDetailHref(product.href, product.id);

  const decreaseQty = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const increaseQty = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setQuantity((prev) => prev + 1);
  };

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart?.(product, quantity);
  };

  const resolvedImageSrc = product.imageUrl
    ? typeof product.imageUrl === "string"
      ? product.imageUrl
      : product.imageUrl.src
    : "";

  const targetHref =
    productHref || product.href || "/products/jumli-marsi-rice";
  const displayCurrency = currency || product.currency || "Rs.";

  return (
    <article className="group flex flex-col font-sans text-[#142019]">
      <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-md bg-[#F5F9F6] transition-shadow duration-300 group-hover:shadow-md">
        <Link href={targetHref} className="block h-full w-full">
          {resolvedImageSrc ? (
            <img
              src={resolvedImageSrc}
              alt={product.alt || product.title}
              loading="lazy"
              className="h-full w-full transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#E6F0E8] px-3 text-center text-xs font-medium text-[#143625]/65">
              Add Product Image URL
            </div>
          )}
        </Link>

        {shouldShowSaveBadge && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded bg-[#143625] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            Save
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 flex h-10 items-stretch bg-[#00652c] text-white opacity-95 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100">
          <div className="flex items-center border-r border-white/20">
            <button
              type="button"
              aria-label={`Decrease quantity for ${product.title}`}
              onClick={decreaseQty}
              className="h-full cursor-pointer px-2.5 text-sm font-semibold transition-colors hover:bg-black/15"
            >
              -
            </button>
            <span className="flex min-w-6 items-center justify-center text-xs font-semibold">
              {quantity}
            </span>
            <button
              type="button"
              aria-label={`Increase quantity for ${product.title}`}
              onClick={increaseQty}
              className="h-full cursor-pointer px-2.5 text-sm font-semibold transition-colors hover:bg-black/15"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="flex-1 cursor-pointer px-2 text-center text-[11px] font-bold uppercase tracking-wider transition-colors hover:bg-[#143625]"
          >
            Add to Cart
          </button>
        </div>
      </div>

      <Link
        href={targetHref}
        className="mt-3.5 line-clamp-2 text-center text-sm font-medium leading-snug text-[#1F2924] transition-colors hover:text-[#00652c]"
      >
        {product.title}
      </Link>

      <div className="mt-1.5 flex items-center justify-center gap-2 text-xs sm:text-sm">
        {hasDiscount && product.compareAtPrice !== undefined && (
          <span className="text-[#9CA3AF] line-through">
            {displayCurrency} {product.compareAtPrice.toFixed(2)}
          </span>
        )}
        <span className="font-semibold text-[#00652c]">
          {displayCurrency} {product.price.toFixed(2)}
        </span>
      </div>
    </article>
  );
};

export default ProductCard;
