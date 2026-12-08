import React, { FC } from "react";

import product1 from "@/public/assets/images/Product1.png";
import product2 from "@/public/assets/images/product2.png";
import product3 from "@/public/assets/images/Product3.png";
import product4 from "@/public/assets/images/product4.png";
import ProductCard, { ProductCardData } from "./ProductCard";

export const NEW_PRODUCTS: ProductCardData[] = [
  {
    id: "jumli-marsi-rice",
    title: "Jumli Marsi Unpolished Rice - 1kg",
    imageUrl: product1,
    href: "/products/jumli-marsi-rice",
    price: 380,
    compareAtPrice: 450,
    currency: "Rs.",
  },
  {
    id: "kodo-millet-flour",
    title: "Karnali Kodo Millet Flour - 1kg",
    imageUrl: product2,
    href: "/products/kodo-millet-flour",
    price: 260,
    compareAtPrice: 310,
    currency: "Rs.",
  },
  {
    id: "wild-himalayan-honey",
    title: "Raw High-Altitude Honey - 250g",
    imageUrl: product3,
    href: "/products/wild-himalayan-honey",
    price: 650,
    compareAtPrice: 750,
    currency: "Rs.",
  },
  {
    id: "organic-ghee",
    title: "Traditional Bilona Ghee - 500ml",
    imageUrl: product4,
    href: "/products/organic-ghee",
    price: 980,
    compareAtPrice: 1120,
    currency: "Rs.",
  },
];

interface NewProductsSectionProps {
  products?: ProductCardData[];
  title?: string;
  subtitle?: string;
  onAddToCart?: (product: ProductCardData, quantity: number) => void;
}

const RelatedProducts: FC<NewProductsSectionProps> = ({
  products,
  title = "Related Products",
  subtitle = "Pure high-altitude staples from Karnali — pair with your current pick.",
  onAddToCart,
}) => {
  const items = products && products.length > 0 ? products : NEW_PRODUCTS;

  return (
    <section className="mt-12 w-full border-t border-[#DCEAD9] pt-10">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#E6F0E8] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#00652c]">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
          From Karnali Farms
        </span>

        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#143625] sm:text-3xl">
          {title}
        </h2>

        <div className="mx-auto mt-2.5 h-1 w-14 rounded-full bg-gradient-to-r from-[#00652c] via-[#166534] to-amber-400" />

        <p className="mt-3 text-sm text-[#143625]/70">{subtitle}</p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, idx) => (
          <ProductCard
            key={`${item.id}-${idx}`}
            product={item}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
