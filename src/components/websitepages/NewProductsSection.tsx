// "use client";

// import React from "react";
// import ProductCard, {
//   type ProductCardData,
// } from "@/src/components/common/ProductCard";

// import product1 from "@/public/assets/images/Product1.png";
// import product2 from "@/public/assets/images/product2.png";
// import product3 from "@/public/assets/images/Product3.png";
// import product4 from "@/public/assets/images/product4.png";
// import product5 from "@/public/assets/images/Karnali Mart Black Soybeans Packaging.png";
// import product6 from "@/public/assets/images/Karnali Mart Himalayan Buckwheat Flour.png";
// import product7 from "@/public/assets/images/Wild Himalayan Jimbu Herb Pouch.png";
// import product8 from "@/public/assets/images/Karnali Mart Jumla Mountain Walnuts.png";
// import { useGetProductList } from "@/src/hooks/useProductList";

// export const NEW_PRODUCTS: ProductCardData[] = [
//   {
//     id: "jumli-marsi-rice",
//     title: "Jumli Marsi Unpolished Rice - 1kg",
//     imageUrl: product1,
//     href: "/products/jumli-marsi-rice",
//     price: 380,
//     compareAtPrice: 450,
//     currency: "Rs.",
//   },
//   {
//     id: "kodo-millet-flour",
//     title: "Karnali Kodo Millet Flour - 1kg",
//     imageUrl: product2,
//     href: "/products/kodo-millet-flour",
//     price: 260,
//     compareAtPrice: 310,
//     currency: "Rs.",
//   },
//   {
//     id: "wild-himalayan-honey",
//     title: "Raw High-Altitude Honey - 250g",
//     imageUrl: product3,
//     href: "/products/wild-himalayan-honey",
//     price: 650,
//     compareAtPrice: 750,
//     currency: "Rs.",
//   },
//   {
//     id: "organic-ghee",
//     title: "Traditional Bilona Ghee - 500ml",
//     imageUrl: product4,
//     href: "/products/organic-ghee",
//     price: 980,
//     compareAtPrice: 1120,
//     currency: "Rs.",
//   },
//   {
//     id: "karnali-black-soybeans",
//     title: "Karnali Bhatmas (Black Soybeans) - 500g",
//     imageUrl: product5,
//     href: "/products/karnali-black-soybeans",
//     price: 220,
//     compareAtPrice: 260,
//     currency: "Rs.",
//   },
//   {
//     id: "himalayan-buckwheat-flour",
//     title: "Himalayan Phapar (Buckwheat) Flour - 1kg",
//     imageUrl: product6,
//     href: "/products/himalayan-buckwheat-flour",
//     price: 310,
//     compareAtPrice: 360,
//     currency: "Rs.",
//   },
//   {
//     id: "jimbu-herb-seasoning",
//     title: "Wild Himalayan Jimbu Herb - 100g",
//     imageUrl: product7,
//     href: "/products/jimbu-herb-seasoning",
//     price: 290,
//     compareAtPrice: 340,
//     currency: "Rs.",
//   },
//   {
//     id: "jumla-walnuts-raw",
//     title: "Jumla Mountain Walnuts - 500g",
//     imageUrl: product8,
//     href: "/products/jumla-walnuts-raw",
//     price: 740,
//     compareAtPrice: 850,
//     currency: "Rs.",
//   },
//   {
//     id: "himalayan-pink-salt",
//     title: "Himalayan Rock Salt (Sendha Namak) - 1kg",
//     imageUrl: product4,
//     href: "/products/himalayan-pink-salt",
//     price: 180,
//     compareAtPrice: 220,
//     currency: "Rs.",
//   },
//   {
//     id: "karnali-red-lentils",
//     title: "Organic Masoor Dal (Whole Lentils) - 1kg",
//     imageUrl:
//       "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85",
//     href: "/products/karnali-red-lentils",
//     price: 295,
//     compareAtPrice: 340,
//     currency: "Rs.",
//   },
//   {
//     id: "high-altitude-timur",
//     title: "Sichuan Pepper (Timur) Whole - 100g",
//     imageUrl:
//       "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=85",
//     href: "/products/high-altitude-timur",
//     price: 320,
//     compareAtPrice: 375,
//     currency: "Rs.",
//   },
//   {
//     id: "himalayan-herbal-tea",
//     title: "High-Altitude Herbal & Green Tea - 150g",
//     imageUrl:
//       "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=85",
//     href: "/products/himalayan-herbal-tea",
//     price: 540,
//     compareAtPrice: 620,
//     currency: "Rs.",
//   },
// ];

// interface NewProductsSectionProps {
//   products?: ProductCardData[];
//   title?: string;
//   subtitle?: string;
//   onAddToCart?: (product: ProductCardData, quantity: number) => void;
// }

// const NewProductsSection: React.FC<NewProductsSectionProps> = ({
//   products,
//   title = "New Products",
//   subtitle = "Pure high-altitude staples from Karnali — Shop now and taste the natural difference!",
//   onAddToCart,
// }) => {
//   const { data } = useGetProductList();
//   console.log("🚀 ~ NewProductsSection ~ data:", data);
//   const items = products && products.length > 0 ? products : NEW_PRODUCTS;

//   return (
//     <section
//       aria-labelledby="new-products-heading"
//       className="w-full bg-[#F5F9F6] px-4 py-14 font-sans text-[#143625] sm:px-8"
//     >
//       <div className="mx-auto max-w-6xl">
//         <div className="flex flex-col items-center text-center">
//           <span className="rounded-full bg-[#DCEAD9] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#166534]">
//             KARNALI HARVEST
//           </span>
//           <h2
//             id="new-products-heading"
//             className="mt-2.5 text-xl font-bold tracking-tight text-[#143625] sm:text-2xl"
//           >
//             {title}
//           </h2>
//           <span className="mt-2 h-[2px] w-14 bg-[#00652c]" />
//           <p className="mt-4 max-w-2xl text-xs text-[#143625]/75 sm:text-sm">
//             {subtitle}
//           </p>
//         </div>

//         <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//           {items.map((item, idx) => (
//             <ProductCard
//               key={`${item.id}-${idx}`}
//               product={item}
//               onAddToCart={onAddToCart}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default NewProductsSection;

"use client";

import React, { useMemo } from "react";
import ProductCard, {
  type ProductCardData,
} from "@/src/components/common/ProductCard";

import product1 from "@/public/assets/images/Product1.png";
import product2 from "@/public/assets/images/product2.png";
import product3 from "@/public/assets/images/Product3.png";
import product4 from "@/public/assets/images/product4.png";
import product5 from "@/public/assets/images/Karnali Mart Black Soybeans Packaging.png";
import product6 from "@/public/assets/images/Karnali Mart Himalayan Buckwheat Flour.png";
import product7 from "@/public/assets/images/Wild Himalayan Jimbu Herb Pouch.png";
import product8 from "@/public/assets/images/Karnali Mart Jumla Mountain Walnuts.png";
import { useGetProductList } from "@/src/hooks/useProductList";

interface ApiProductVariant {
  price?: number | string;
  comparePrice?: number | string;
  totalStock?: number;
}

interface ApiProductRecord {
  id: string;
  name: string;
  slug?: string;
  price?: number | string;
  comparePrice?: number | string;
  productImage?: string[] | null;
  defaultVariant?: ApiProductVariant | null;
}

interface ApiProductListResponse {
  success?: boolean;
  statusCode?: number;
  message?: string;
  data?: {
    data?: ApiProductRecord[];
  };
}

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
  {
    id: "karnali-black-soybeans",
    title: "Karnali Bhatmas (Black Soybeans) - 500g",
    imageUrl: product5,
    href: "/products/karnali-black-soybeans",
    price: 220,
    compareAtPrice: 260,
    currency: "Rs.",
  },
  {
    id: "himalayan-buckwheat-flour",
    title: "Himalayan Phapar (Buckwheat) Flour - 1kg",
    imageUrl: product6,
    href: "/products/himalayan-buckwheat-flour",
    price: 310,
    compareAtPrice: 360,
    currency: "Rs.",
  },
  {
    id: "jimbu-herb-seasoning",
    title: "Wild Himalayan Jimbu Herb - 100g",
    imageUrl: product7,
    href: "/products/jimbu-herb-seasoning",
    price: 290,
    compareAtPrice: 340,
    currency: "Rs.",
  },
  {
    id: "jumla-walnuts-raw",
    title: "Jumla Mountain Walnuts - 500g",
    imageUrl: product8,
    href: "/products/jumla-walnuts-raw",
    price: 740,
    compareAtPrice: 850,
    currency: "Rs.",
  },
  {
    id: "himalayan-pink-salt",
    title: "Himalayan Rock Salt (Sendha Namak) - 1kg",
    imageUrl: product4,
    href: "/products/himalayan-pink-salt",
    price: 180,
    compareAtPrice: 220,
    currency: "Rs.",
  },
  {
    id: "karnali-red-lentils",
    title: "Organic Masoor Dal (Whole Lentils) - 1kg",
    imageUrl:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=900&q=85",
    href: "/products/karnali-red-lentils",
    price: 295,
    compareAtPrice: 340,
    currency: "Rs.",
  },
  {
    id: "high-altitude-timur",
    title: "Sichuan Pepper (Timur) Whole - 100g",
    imageUrl:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=85",
    href: "/products/high-altitude-timur",
    price: 320,
    compareAtPrice: 375,
    currency: "Rs.",
  },
  {
    id: "himalayan-herbal-tea",
    title: "High-Altitude Herbal & Green Tea - 150g",
    imageUrl:
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=85",
    href: "/products/himalayan-herbal-tea",
    price: 540,
    compareAtPrice: 620,
    currency: "Rs.",
  },
];

interface NewProductsSectionProps {
  products?: ProductCardData[];
  title?: string;
  subtitle?: string;
  onAddToCart?: (product: ProductCardData, quantity: number) => void;
}

const parsePrice = (
  value: number | string | undefined,
  fallback = 0,
): number => {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : fallback;
  }
  if (typeof value === "string") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }
  return fallback;
};

const NewProductsSection: React.FC<NewProductsSectionProps> = ({
  products,
  title = "New Products",
  subtitle = "Pure high-altitude staples from Karnali — Shop now and taste the natural difference!",
  onAddToCart,
}) => {
  const { data } = useGetProductList();

  const items = useMemo<ProductCardData[]>(() => {
    if (products && products.length > 0) {
      return products;
    }

    const response = data as ApiProductListResponse | undefined;
    const apiProducts = response?.data?.data;

    if (!Array.isArray(apiProducts) || apiProducts.length === 0) {
      return NEW_PRODUCTS;
    }

    return apiProducts.map((record, index) => {
      const firstImage =
        Array.isArray(record.productImage) && record.productImage.length > 0
          ? record.productImage.find(
              (img) => typeof img === "string" && img.trim().length > 0,
            )
          : undefined;

      const fallbackImage =
        NEW_PRODUCTS[index % NEW_PRODUCTS.length]?.imageUrl || product1;

      const rawPrice = record.defaultVariant?.price ?? record.price ?? 0;
      const rawComparePrice =
        record.defaultVariant?.comparePrice ?? record.comparePrice;

      const parsedPrice = parsePrice(rawPrice, 0);
      const parsedComparePrice = parsePrice(rawComparePrice, 0);

      const productId = record.id;

      return {
        id: record?.id,
        title: record.name,
        imageUrl: firstImage || fallbackImage,
        href: `/products/${encodeURIComponent(String(productId))}`,
        price: parsedPrice,
        compareAtPrice:
          parsedComparePrice > parsedPrice ? parsedComparePrice : undefined,
        currency: "Rs.",
      };
    });
  }, [data, products]);

  return (
    <section
      aria-labelledby="new-products-heading"
      className="w-full bg-[#F5F9F6] px-4 py-14 font-sans text-[#143625] sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <span className="rounded-full bg-[#DCEAD9] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#166534]">
            KARNALI HARVEST
          </span>
          <h2
            id="new-products-heading"
            className="mt-2.5 text-xl font-bold tracking-tight text-[#143625] sm:text-2xl"
          >
            {title}
          </h2>
          <span className="mt-2 h-[2px] w-14 bg-[#00652c]" />
          <p className="mt-4 max-w-2xl text-xs text-[#143625]/75 sm:text-sm">
            {subtitle}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <ProductCard
              key={`${item.id}-${idx}`}
              product={item}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewProductsSection;
