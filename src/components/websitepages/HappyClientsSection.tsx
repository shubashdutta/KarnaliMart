"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const FIRST_REVIEW_VIDEO_URL = "/assets/video/woman_reviewing.mp4";
const Second_REVIEW_VIDEO_URL = "/assets/video/women2 (1).mp4";
const Third_REVIEW_VIDEO_URL = "/assets/video/women2 (2).mp4";

export interface VideoStoryItem {
  id: string;
  customerName: string;
  location: string;
  productTag: string;
  posterUrl?: string;
  videoUrl?: string;
  href?: string;
}

export interface ClientReviewItem {
  id: string;
  quote: string;
  author: string;
  location: string;
  product: string;
}

export const HAPPY_CLIENT_STORIES: VideoStoryItem[] = [
  {
    id: "story-1",
    customerName: "Anjali",
    location: "Kathmandu",
    productTag: "Jumli Marshi & Organic Dal",
    posterUrl: "",
    videoUrl: FIRST_REVIEW_VIDEO_URL,
    href: "/products?category=rice",
  },
  {
    id: "story-2",
    customerName: "Roshan",
    location: "Pokhara",
    productTag: "Pure Himalayan Ghee",
    posterUrl: "",
    videoUrl: Second_REVIEW_VIDEO_URL,
    href: "/products?category=pure-ghee",
  },
  {
    id: "story-3",
    customerName: "Priya",
    location: "Lalitpur",
    productTag: "Cold Pressed Mustard Oil",
    posterUrl: "",
    videoUrl: Third_REVIEW_VIDEO_URL,
    href: "/products?category=oils",
  },
];

export const HAPPY_CLIENT_REVIEWS: ClientReviewItem[] = [
  {
    id: "rev-1",
    quote:
      "The unpolished brown rice has such an earthy aroma and cooks fluffy without getting mushy. Feels genuinely farm-fresh.",
    author: "Vivek",
    location: "Kathmandu",
    product: "Jumli Marshi Red & Brown Rice",
  },
  {
    id: "rev-2",
    quote:
      "Pure golden ghee with a rich, natural fragrance. It makes our daily dal and rotis taste comforting and wholesome.",
    author: "Ishita",
    location: "Pokhara",
    product: "Pure Himalayan Cow Ghee",
  },
  {
    id: "rev-3",
    quote:
      "The lentils cook evenly and hold their texture well. Clean, chemical-free staples that our whole family trusts.",
    author: "Sneha",
    location: "Lalitpur",
    product: "Organic Mountain Dal Mix",
  },
  {
    id: "rev-4",
    quote:
      "Strong, authentic aroma without any harshness. Cold-pressed oil has elevated our everyday cooking.",
    author: "Arjun",
    location: "Biratnagar",
    product: "Cold Pressed Mustard Oil",
  },
  {
    id: "rev-5",
    quote:
      "Light on digestion and packed with natural goodness. Ordering staples every month has become effortless.",
    author: "Rahul",
    location: "Bhaktapur",
    product: "Unpolished Himalayan Grains",
  },
  {
    id: "rev-6",
    quote:
      "Consistent quality in every pack and quick delivery. You can immediately tell these grains are direct from farms.",
    author: "Divya",
    location: "Janakpur",
    product: "Himalayan Staples Combo",
  },
];

export const CLIENT_REVIEW_PAGES: ClientReviewItem[][] = [
  HAPPY_CLIENT_REVIEWS,
  [
    {
      id: "rev-201",
      quote:
        "Switching to unpolished grains from Karnali Mart felt noticeably lighter and cleaner on daily meals.",
      author: "Suman",
      location: "Kathmandu",
      product: "Jumli Marshi Brown Rice",
    },
    {
      id: "rev-202",
      quote:
        "Rich aroma when tempered in hot ghee. The spices taste freshly milled without any artificial color.",
      author: "Neha",
      location: "Pokhara",
      product: "Organic Mountain Spices",
    },
    {
      id: "rev-203",
      quote:
        "Our kids love khichdi made with this dal. Cooks soft quickly and stays super nutritious.",
      author: "Manoj",
      location: "Chitwan",
      product: "Organic Yellow & Black Dal",
    },
    {
      id: "rev-204",
      quote:
        "Cold-pressed sesame and mustard oils keep their natural character. Packaging arrived sealed and neat.",
      author: "Kritika",
      location: "Lalitpur",
      product: "Cold Pressed Oil Trio",
    },
    {
      id: "rev-205",
      quote:
        "Authentic Himalayan taste that reminds me of homegrown harvests. Worth every rupee.",
      author: "Deepak",
      location: "Butwal",
      product: "Himalayan Staples Pack",
    },
    {
      id: "rev-206",
      quote:
        "Freshness is unmistakable from the first time you open the pouch. Reliable quality every single order.",
      author: "Pooja",
      location: "Dharan",
      product: "Pure Himalayan Ghee",
    },
  ],
  [
    {
      id: "rev-301",
      quote:
        "No stone, no polish, just clean whole grain. Cooking instructions are simple and results are spot-on.",
      author: "Bikash",
      location: "Kathmandu",
      product: "Unpolished Red Rice",
    },
    {
      id: "rev-302",
      quote:
        "Subtle natural sweetness and thick texture in the honey. Great with warm herbal tea or toast.",
      author: "Aarohi",
      location: "Pokhara",
      product: "Wild Himalayan Honey",
    },
    {
      id: "rev-303",
      quote:
        "Dal stays firm yet tender and pairs effortlessly with steamed rice and roasted papad.",
      author: "Ramesh",
      location: "Birgunj",
      product: "Highland Lentil Selection",
    },
    {
      id: "rev-304",
      quote:
        "Clean kitchen staples that feel honest and farm-sourced. My pantry restock is sorted.",
      author: "Simran",
      location: "Bhaktapur",
      product: "Organic Pantry Bundle",
    },
    {
      id: "rev-305",
      quote:
        "Great balance of aroma and purity in the ghee. Adds warmth to festive and everyday cooking alike.",
      author: "Nikhil",
      location: "Nepalgunj",
      product: "Traditional Bilona Ghee",
    },
    {
      id: "rev-306",
      quote:
        "Prompt support and dependable delivery. The grains taste genuinely natural and wholesome.",
      author: "Meera",
      location: "Hetauda",
      product: "Jumli Marshi & Dal Combo",
    },
  ],
];

interface HappyClientsSectionProps {
  title?: string;
  stories?: VideoStoryItem[];
  reviews?: ClientReviewItem[];
  reviewPages?: ClientReviewItem[][];
}

const HappyClientsSection: React.FC<HappyClientsSectionProps> = ({
  title = "500+ Happy Clients",
  stories = HAPPY_CLIENT_STORIES,
  reviews = HAPPY_CLIENT_REVIEWS,
  reviewPages,
}) => {
  const pages =
    reviewPages && reviewPages.length > 0
      ? reviewPages
      : reviews !== HAPPY_CLIENT_REVIEWS
        ? [reviews, ...CLIENT_REVIEW_PAGES.slice(1)]
        : CLIENT_REVIEW_PAGES;

  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeDotIndex, setActiveDotIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const safeStories = stories.length > 0 ? stories : HAPPY_CLIENT_STORIES;
  const currentStory = safeStories[activeStoryIndex % safeStories.length];
  const currentReviews =
    pages[activeDotIndex % pages.length] ?? HAPPY_CLIENT_REVIEWS;

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (isPlaying) {
      el.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      el.pause();
    }
  }, [isPlaying, currentStory.id, currentStory.videoUrl]);

  const syncWithIndex = (nextIndex: number) => {
    const normalized =
      ((nextIndex % pages.length) + pages.length) % pages.length;
    setActiveDotIndex(normalized);
    setActiveStoryIndex(normalized % safeStories.length);
  };

  const handlePrevStory = () => {
    setIsPlaying(false);
    syncWithIndex(activeDotIndex - 1);
  };

  const handleNextStory = () => {
    setIsPlaying(false);
    syncWithIndex(activeDotIndex + 1);
  };

  const handleDotClick = (dotIndex: number) => {
    setIsPlaying(false);
    syncWithIndex(dotIndex);
  };

  const totalDots = pages.length;

  return (
    <section
      aria-labelledby="happy-clients-heading"
      className="relative w-full overflow-hidden bg-[#F5F9F6] px-4 py-14 font-sans text-[#143625] sm:px-8"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <h2
          id="happy-clients-heading"
          className="text-center text-2xl font-bold tracking-tight text-[#00652c] sm:text-3xl"
        >
          {title}
        </h2>

        {/* Main Content: Left Video/Story Card + Right Staggered Review Cards + Right Dots */}
        <div className="mt-9 grid grid-cols-1 items-center gap-6 lg:grid-cols-[270px_1fr_20px]">
          {/* Left Vertical Story / Video Card */}
          <div className="relative mx-auto aspect-[3/4.6] w-full max-w-[270px] overflow-hidden rounded-2xl bg-[#E6F0E8] ring-1 ring-[#143625]/15">
            {currentStory.videoUrl ? (
              <video
                ref={videoRef}
                key={currentStory.id}
                src={currentStory.videoUrl}
                poster={currentStory.posterUrl || undefined}
                controls={isPlaying}
                muted={!isPlaying}
                playsInline
                preload="metadata"
                autoPlay={true}
                onEnded={() => setIsPlaying(false)}
                className="h-full w-full object-cover object-center"
              />
            ) : currentStory.posterUrl ? (
              <img
                src={currentStory.posterUrl}
                alt={`${currentStory.customerName} from ${currentStory.location}`}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#DCEAD9] via-[#E6F0E8] to-[#1E5631]/20 p-5 text-left">
                <span className="inline-flex w-fit items-center rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#143625] ring-1 ring-[#143625]/10">
                  🍃 Verified Buyer Story
                </span>

                <div className="my-auto text-center">
                  <p className="text-base font-bold text-[#143625]">
                    {currentStory.customerName}, {currentStory.location}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#1E5631]">
                    {currentStory.productTag}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#143625]">
                  <span>
                    {(activeStoryIndex % safeStories.length) + 1} /{" "}
                    {safeStories.length}
                  </span>
                  {currentStory.href && (
                    <Link
                      href={currentStory.href}
                      className="rounded-full bg-[#143625] px-3 py-1 text-white transition-colors hover:bg-[#00652c]"
                    >
                      View Product
                    </Link>
                  )}
                </div>
              </div>
            )}

            {/* Center Play Button */}
            {currentStory.videoUrl && !isPlaying && (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={`Play ${currentStory.customerName}'s story`}
                className="absolute left-1/2 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#00652c] text-white shadow-md ring-4 ring-white/75 transition-transform duration-200 hover:scale-105 hover:bg-[#143625]"
              >
                <span className="ml-0.5 text-sm font-bold">▶</span>
              </button>
            )}

            {/* Left & Right Arrow Buttons */}
            {safeStories.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrevStory}
                  aria-label="Previous customer story"
                  className="absolute left-2.5 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#DCEAD9] text-xs font-bold text-[#143625] shadow-sm transition-colors hover:bg-[#00652c] hover:text-white"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={handleNextStory}
                  aria-label="Next customer story"
                  className="absolute right-2.5 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#DCEAD9] text-xs font-bold text-[#143625] shadow-sm transition-colors hover:bg-[#00652c] hover:text-white"
                >
                  →
                </button>
              </>
            )}
          </div>

          {/* Right Staggered Review Cards Grid */}
          <div
            key={`page-${activeDotIndex}`}
            className="grid grid-cols-1 gap-4 transition-opacity duration-300 md:grid-cols-2"
          >
            {currentReviews.map((item, idx) => {
              const isMiddleRow = idx === 2 || idx === 3;
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-xl bg-[#E6F0E8] p-5 ring-1 ring-[#143625]/10 transition-colors hover:bg-[#DCEAD9]/70 ${
                    isMiddleRow ? "md:translate-x-1" : ""
                  }`}
                >
                  <p className="text-xs leading-relaxed text-[#143625]/90 sm:text-[13px]">
                    {item.quote}
                  </p>
                  <p className="mt-3.5 text-xs font-bold text-[#143625] sm:text-[13px]">
                    {item.author}, {item.location} - {item.product}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Right Vertical Dot Indicator */}
          <div
            role="tablist"
            aria-label="Client testimonial pages"
            className="hidden flex-col items-center justify-center gap-2 lg:flex"
          >
            {Array.from({ length: totalDots }, (_, idx) => {
              const active = idx === activeDotIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Testimonial slide ${idx + 1}`}
                  onClick={() => handleDotClick(idx)}
                  className={`h-2.5 w-2.5 cursor-pointer rounded-full transition-all duration-200 ${
                    active
                      ? "scale-125 bg-[#00652c]"
                      : "bg-[#143625]/25 hover:bg-[#1E5631]/60"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HappyClientsSection;
