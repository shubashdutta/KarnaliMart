"use client";

import React from "react";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import Him from "@/public/assets/images/Himalayan Staples Organic Grain Showcase.png";
import pureGhee from "@/public/assets/images/Pure Himalayan Gold Ghee.png";
import spice from "@/public/assets/images/Organic Spices_ Farm to Kitchen.png";
import Oil from "@/public/assets/images/Cold Pressed Oil Varieties.png";
import Honey from "@/public/assets/images/Wild Honey Varieties Poster.png";

export type CardImageSource = string | StaticImageData | "";

export interface StoryCardItem {
  id: string;
  title: string;
  imageUrl: CardImageSource;
  href: string;
  alt?: string;
}

export const TICKER_ITEMS: string[] = [
  "🧪Pesticides Free  🎖️Premium Quality      🍃Direct from Farms",
];

export const STORY_CARDS: StoryCardItem[] = [
  {
    id: "himalayan-staples",
    title: "Himalayan Staples",
    imageUrl: Him,
    href: "/products?category=rice",
  },
  {
    id: "pure-himalayan-ghee",
    title: "Pure Himalayan Ghee",
    imageUrl: pureGhee,
    href: "/products?category=pure-ghee",
  },
  {
    id: "organic-spices",
    title: "Organic Spices",
    imageUrl: spice,
    href: "/products?category=spices",
  },
  {
    id: "cold-pressed-oils",
    title: "Cold Pressed Oils",
    imageUrl: Oil,
    href: "/products?category=oils",
  },
  {
    id: "wild-honey",
    title: "Wild Honey Varieties",
    imageUrl: Honey,
    href: "/products?category=honey",
  },
];

interface FarmTickerStorySectionProps {
  tickerItems?: string[];
  cards?: StoryCardItem[];
}

function resolveImageSrc(imageUrl: CardImageSource): string {
  if (!imageUrl) return "";
  return typeof imageUrl === "string" ? imageUrl : imageUrl.src;
}

const FarmTickerStorySection: React.FC<FarmTickerStorySectionProps> = ({
  tickerItems = TICKER_ITEMS,
  cards = STORY_CARDS,
}) => {
  const repeatedTicker = Array.from({ length: 12 }, () => tickerItems).flat();
  const loopedCards = [...cards, ...cards];

  return (
    <section
      aria-label="Karnali Mart farm promise and visual stories"
      style={{ fontFamily: "Poppins, sans-serif" }}
      className="w-full overflow-hidden bg-white text-[#142019]"
    >
      {/* Top Non-Stop Green Marquee Bar (slowed down to 55s) */}
      <div className="relative flex w-full overflow-hidden bg-[#00652c] py-3 text-white">
        <div
          style={{ animation: "kmTickerScroll 55s linear infinite" }}
          className="flex w-max shrink-0 items-center whitespace-nowrap will-change-transform"
        >
          {repeatedTicker.map((text, idx) => (
            <span
              key={`ticker-a-${idx}`}
              className="mx-7 text-sm font-medium tracking-wide sm:text-[15px]"
            >
              {text}
            </span>
          ))}
        </div>
        <div
          aria-hidden="true"
          style={{ animation: "kmTickerScroll 55s linear infinite" }}
          className="flex w-max shrink-0 items-center whitespace-nowrap will-change-transform"
        >
          {repeatedTicker.map((text, idx) => (
            <span
              key={`ticker-b-${idx}`}
              className="mx-7 text-sm font-medium tracking-wide sm:text-[15px]"
            >
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Big Poster Card Strip (slowed down to 75s, pauses ONLY on hover) */}
      <div className="km-cards-wrapper relative w-full overflow-hidden bg-white py-5">
        <div
          style={{ animation: "kmCardsScroll 75s linear infinite" }}
          className="km-cards-track flex w-max shrink-0 items-stretch gap-3.5 px-3.5 will-change-transform"
        >
          {loopedCards.map((card, idx) => {
            const resolvedSrc = resolveImageSrc(card.imageUrl);
            return (
              <Link
                key={`${card.id}-${idx}`}
                href={card.href}
                className="relative block aspect-[3/3.65] w-[80vw] shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-black/5 transition-transform duration-300 hover:scale-[1.015] sm:w-[46vw] lg:w-[24vw]"
              >
                {resolvedSrc ? (
                  <img
                    src={resolvedSrc}
                    alt={card.alt || card.title}
                    className="h-full w-full "
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#E6F0E8] px-4 text-center">
                    <span className="text-sm font-semibold text-[#143625]">
                      {card.title}
                    </span>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes kmTickerScroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-100%, 0, 0);
          }
        }
        @keyframes kmCardsScroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .km-cards-wrapper:hover .km-cards-track {
          animation-play-state: paused !important;
        }
      `}</style>
    </section>
  );
};

export default FarmTickerStorySection;
