"use client";

import React from "react";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import firstbanner from "@/public/assets/images/Himalayan Organic Staples Banner.png";

import FramertoHome from "@/public/assets/images/Himalayan Farm to Home Market.png";
export interface PromoBannerItem {
  id: string;
  title: string;
  imageUrl: string | StaticImageData;
  href: string;
  alt?: string;
}

export const PROMO_BANNERS: PromoBannerItem[] = [
  {
    id: "instant-millet-noodles",
    title: "Instant Millet Noodles",
    imageUrl: firstbanner,
    href: "/products?category=millet-noodles",
  },
  {
    id: "tea-infusion",
    title: "Karnali Tea Infusion",
    imageUrl: FramertoHome, // Paste ChatGPT wide banner image URL here
    href: "/products?category=tea-infusion",
  },
];

interface PromoBannersSectionProps {
  banners?: PromoBannerItem[];
}

const getImageSrc = (imageUrl: string | StaticImageData): string => {
  if (typeof imageUrl === "string") return imageUrl;
  return imageUrl.src;
};

const PromoBannersSection: React.FC<PromoBannersSectionProps> = ({
  banners = PROMO_BANNERS,
}) => {
  return (
    <section
      aria-label="Featured promotions"
      className="w-full bg-white px-4 py-8 font-sans text-[#142019] sm:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
        {banners.map((banner) => {
          const resolvedSrc = banner.imageUrl
            ? getImageSrc(banner.imageUrl)
            : "";

          return (
            <Link
              key={banner.id}
              href={banner.href}
              className="group relative block aspect-[16/6.2] w-full overflow-hidden rounded-lg bg-[#F5F9F6] ring-1 ring-[#143625]/10 transition-shadow duration-300 hover:shadow-md"
            >
              {resolvedSrc ? (
                <img
                  src={resolvedSrc}
                  alt={banner.alt || banner.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#E6F0E8] px-4 text-center">
                  <span className="text-sm font-semibold text-[#143625]">
                    {banner.title}
                  </span>
                  <span className="mt-1 text-xs text-[#143625]/70">
                    Paste ChatGPT Banner Image URL
                  </span>
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default PromoBannersSection;
