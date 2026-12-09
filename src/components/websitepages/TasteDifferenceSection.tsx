// "use client";

// import Image, { type StaticImageData } from "next/image";
// import Link from "next/link";

// import Organic from "@/public/assets/images/Organic Fertilizer Burlap Sack (1).png";
// import Rusted from "@/public/assets/images/Rustic Market Feast of Colorful Pulses.png";

// import FarmSupplies from "@/public/assets/images/Karnali Mart Farm Supply Showcase.png";
// import { useGetServiceList } from "@/src/hooks/useCategory";
// export interface CategoryItem {
//   id: string;
//   label: string;
//   imageUrl: string | StaticImageData;
//   href: string;
//   alt?: string;
// }

// export const CATEGORY_ITEMS: CategoryItem[] = [
//   {
//     id: "rice",
//     label: "Rice",
//     imageUrl:
//       "https://ueirorganic.com/cdn/shop/files/Rice.jpg?v=1728287778&width=400", // Paste your Rice image URL here
//     href: "/products?category=rice",
//   },
//   {
//     id: "millets",
//     label: "Millets",
//     imageUrl:
//       "https://ueirorganic.com/cdn/shop/files/Millets.jpg?v=1728287248&width=400", // Paste your Millets image URL here
//     href: "/products?category=millets",
//   },
//   {
//     id: "spices",
//     label: "Spices",
//     imageUrl:
//       "https://ueirorganic.com/cdn/shop/files/Spices_cd412aa8-8a6f-40e7-9cc4-16988253b9b9.jpg?v=1728287277&width=400", // Paste your Spices image URL here
//     href: "/products?category=spices",
//   },
//   {
//     id: "pure-ghee",
//     label: "Pure Ghee",
//     imageUrl:
//       "https://ueirorganic.com/cdn/shop/files/Ghee_9983dd97-513e-422e-989a-719f46492650.jpg?v=1728538531&width=400", // Paste your Pure Ghee image URL here
//     href: "/products?category=pure-ghee",
//   },
//   {
//     id: "honey",
//     label: "Honey",
//     imageUrl:
//       "https://ueirorganic.com/cdn/shop/files/Honey.jpg?v=1728287318&width=400", // Paste your Honey image URL here
//     href: "/products?category=honey",
//   },
//   {
//     id: "snacks",
//     label: "Snacks",
//     imageUrl:
//       "https://ueirorganic.com/cdn/shop/files/snacks_14937468-7e14-4104-ae0c-267b5de3a69b.jpg?v=1728557199&width=400", // Paste your Snacks image URL here
//     href: "/products?category=snacks",
//   },
//   {
//     id: "dry-fruits",
//     label: "Dry Fruits",
//     imageUrl:
//       "https://ueirorganic.com/cdn/shop/files/Dry_fruits.jpg?v=1728287384&width=400", // Paste your Dry Fruits image URL here
//     href: "/products?category=dry-fruits",
//   },
//   {
//     id: "organic-fertilizers",
//     label: "Organic Fertilizer",
//     imageUrl: Organic,
//     href: "/products?category=organic-fertilizers",
//   },
//   {
//     id: "pulses-lentils",
//     label: "Pulses & Dal",
//     imageUrl: Rusted,
//     href: "/products?category=pulses-lentils",
//   },
//   {
//     id: "farm-seeds-tools",
//     label: "Seeds & Farm Supplies",
//     imageUrl: FarmSupplies,
//     href: "/products?category=seeds-farm-supplies",
//   },
// ];

// interface TasteDifferenceSectionProps {
//   items?: CategoryItem[];
// }

// const TasteDifferenceSection = ({
//   items = CATEGORY_ITEMS,
// }: TasteDifferenceSectionProps) => {
//   const { data } = useGetServiceList();
//   console.log("🚀 ~ TasteDifferenceSection ~ data:", data);
//   const renderItems = (isDuplicate: boolean) =>
//     items.map((item) => (
//       <Link
//         key={item.id}
//         href={item.href}
//         tabIndex={isDuplicate ? -1 : undefined}
//         className="group flex w-24 shrink-0 flex-col items-center text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00652c] sm:w-32 lg:w-36"
//       >
//         <div className="aspect-square w-full overflow-hidden rounded-full bg-[#F5F9F6] ring-1 ring-[#143625]/10">
//           {item.imageUrl ? (
//             <Image
//               src={item.imageUrl}
//               alt={isDuplicate ? "" : item.alt || item.label}
//               width={600}
//               height={600}
//               unoptimized
//               loading="lazy"
//               className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
//             />
//           ) : (
//             <div className="flex h-full w-full items-center justify-center bg-[#E6F0E8] px-2 text-[11px] font-medium text-[#143625]/60">
//               Add URL
//             </div>
//           )}
//         </div>

//         <span className="mt-3.5 max-w-[125px] text-center text-sm font-semibold leading-snug text-[#143625] transition-colors group-hover:text-[#00652c] sm:text-[15px]">
//           {item.label}
//         </span>
//       </Link>
//     ));

//   return (
//     <section
//       aria-labelledby="taste-difference-title"
//       className="w-full bg-white px-4 py-12 font-sans text-[#143625] sm:px-8"
//     >
//       <div className="mx-auto max-w-6xl">
//         <div className="mx-auto max-w-6xl">
//           <div className="flex flex-col items-center text-center">
//             <h2
//               id="taste-difference-title"
//               className="mt-1.5 font-sans text-xl font-bold tracking-tight text-[#143625] sm:text-2xl md:text-[28px]"
//             >
//               Pure &amp; Organic
//             </h2>
//             <div className="mt-3 h-[2px] w-11 rounded-full bg-[#00652c]/35" />
//           </div>
//         </div>

//         <nav
//           aria-label="Shop by category"
//           className="taste-difference-marquee relative mt-8 overflow-hidden py-1 sm:mt-10"
//         >
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-20"
//           />
//           <div className="taste-difference-marquee-track flex w-max">
//             <div className="flex shrink-0 gap-5 pr-5 sm:gap-8 sm:pr-8">
//               {renderItems(false)}
//             </div>
//             <div
//               aria-hidden="true"
//               className="taste-difference-marquee-copy flex shrink-0 gap-5 pr-5 sm:gap-8 sm:pr-8"
//             >
//               {renderItems(true)}
//             </div>
//           </div>
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-20"
//           />
//         </nav>
//       </div>
//     </section>
//   );
// };

// export default TasteDifferenceSection;

"use client";

import React, { useMemo } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import Organic from "@/public/assets/images/Organic Fertilizer Burlap Sack (1).png";
import Rusted from "@/public/assets/images/Rustic Market Feast of Colorful Pulses.png";
import FarmSupplies from "@/public/assets/images/Karnali Mart Farm Supply Showcase.png";
import { useGetServiceList } from "@/src/hooks/useCategory";

export interface CategoryItem {
  id: string;
  label: string;
  imageUrl: string | StaticImageData;
  href: string;
  alt?: string;
}

interface ApiCategoryRecord {
  id: string;
  name: string;
  slug: string;
  logo?: string | null;
  status?: string;
}

interface ApiCategoryResponse {
  data?: {
    records?: ApiCategoryRecord[];
  };
}

export const CATEGORY_ITEMS: CategoryItem[] = [
  {
    id: "rice",
    label: "Rice",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/Rice.jpg?v=1728287778&width=400",
    href: "/products?category=rice",
  },
  {
    id: "millets",
    label: "Millets",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/Millets.jpg?v=1728287248&width=400",
    href: "/products?category=millets",
  },
  {
    id: "spices",
    label: "Spices",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/Spices_cd412aa8-8a6f-40e7-9cc4-16988253b9b9.jpg?v=1728287277&width=400",
    href: "/products?category=spices",
  },
  {
    id: "pure-ghee",
    label: "Pure Ghee",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/Ghee_9983dd97-513e-422e-989a-719f46492650.jpg?v=1728538531&width=400",
    href: "/products?category=pure-ghee",
  },
  {
    id: "honey",
    label: "Honey",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/Honey.jpg?v=1728287318&width=400",
    href: "/products?category=honey",
  },
  {
    id: "snacks",
    label: "Snacks",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/snacks_14937468-7e14-4104-ae0c-267b5de3a69b.jpg?v=1728557199&width=400",
    href: "/products?category=snacks",
  },
  {
    id: "dry-fruits",
    label: "Dry Fruits",
    imageUrl:
      "https://ueirorganic.com/cdn/shop/files/Dry_fruits.jpg?v=1728287384&width=400",
    href: "/products?category=dry-fruits",
  },
  {
    id: "organic-fertilizers",
    label: "Organic Fertilizer",
    imageUrl: Organic,
    href: "/products?category=organic-fertilizers",
  },
  {
    id: "pulses-lentils",
    label: "Pulses & Dal",
    imageUrl: Rusted,
    href: "/products?category=pulses-lentils",
  },
  {
    id: "farm-seeds-tools",
    label: "Seeds & Farm Supplies",
    imageUrl: FarmSupplies,
    href: "/products?category=seeds-farm-supplies",
  },
];

interface TasteDifferenceSectionProps {
  items?: CategoryItem[];
}

const TasteDifferenceSection = ({
  items = CATEGORY_ITEMS,
}: TasteDifferenceSectionProps) => {
  const { data } = useGetServiceList();

  const displayItems = useMemo<CategoryItem[]>(() => {
    const apiResponse = data as ApiCategoryResponse | undefined;
    const records = apiResponse?.data?.records;

    if (!Array.isArray(records) || records.length === 0) {
      return items;
    }

    const activeRecords = records.filter(
      (record) => !record.status || record.status === "ACTIVE",
    );

    if (activeRecords.length === 0) {
      return items;
    }

    return activeRecords.map((record, index) => ({
      id: String(record.id),
      label: record.name,
      imageUrl:
        record.logo && record.logo.trim().length > 0
          ? record.logo
          : items[index % items.length]?.imageUrl || Organic,
      href: `/products?category=${encodeURIComponent(record.slug)}`,
      alt: record.name,
    }));
  }, [data, items]);

  const renderItems = (isDuplicate: boolean) =>
    displayItems.map((item) => (
      <Link
        key={`${isDuplicate ? "dup" : "orig"}-${item.id}`}
        href={item.href}
        tabIndex={isDuplicate ? -1 : undefined}
        className="group flex w-24 shrink-0 flex-col items-center text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00652c] sm:w-32 lg:w-36"
      >
        <div className="aspect-square w-full overflow-hidden rounded-full bg-[#F5F9F6] ring-1 ring-[#143625]/10">
          {item.imageUrl ? (
            <Image
              src={item.imageUrl}
              alt={isDuplicate ? "" : item.alt || item.label}
              width={600}
              height={600}
              unoptimized
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#E6F0E8] px-2 text-[11px] font-medium text-[#143625]/60">
              Add URL
            </div>
          )}
        </div>

        <span className="mt-3.5 max-w-[125px] text-center text-sm font-semibold leading-snug text-[#143625] transition-colors group-hover:text-[#00652c] sm:text-[15px]">
          {item.label}
        </span>
      </Link>
    ));

  return (
    <section
      aria-labelledby="taste-difference-title"
      className="w-full bg-white px-4 py-12 font-sans text-[#143625] sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center text-center">
            <h2
              id="taste-difference-title"
              className="mt-1.5 font-sans text-xl font-bold tracking-tight text-[#143625] sm:text-2xl md:text-[28px]"
            >
              Pure &amp; Organic
            </h2>
            <div className="mt-3 h-[2px] w-11 rounded-full bg-[#00652c]/35" />
          </div>
        </div>

        <nav
          aria-label="Shop by category"
          className="taste-difference-marquee relative mt-8 overflow-hidden py-1 sm:mt-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-20"
          />
          <div className="taste-difference-marquee-track flex w-max">
            <div className="flex shrink-0 gap-5 pr-5 sm:gap-8 sm:pr-8">
              {renderItems(false)}
            </div>
            <div
              aria-hidden="true"
              className="taste-difference-marquee-copy flex shrink-0 gap-5 pr-5 sm:gap-8 sm:pr-8"
            >
              {renderItems(true)}
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-20"
          />
        </nav>
      </div>
    </section>
  );
};

export default TasteDifferenceSection;
