"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Sprout,
  Wheat,
  Flame,
  Beef,
  Carrot,
  ShoppingBag,
  Milk,
  Droplets,
  Heart,
  Plus,
  Check,
} from "lucide-react";
import Image from "next/image";
import { getProductDetailHref } from "../common/productLinks";

const IMG = {
  brownRice:
    "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80",
  redRice:
    "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=800&q=80",
  blackRice:
    "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=800&q=80",
  flour:
    "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
  dal: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
  spices:
    "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80",
  veg: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
  dairy:
    "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80",
  oilGhee:
    "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80",
  meat: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=800&q=80",
  essentials:
    "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
};

export interface ThaalProductItem {
  id: string;
  title: string;
  nepaliName: string;
  kcal: number;
  nutrition: string;
  price: string;
  unit?: string;
  image: string;
  href: string;
}

export interface ThaalCategory {
  id: string;
  title: string;
  nepaliTitle: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  products: ThaalProductItem[];
}

export const categories: ThaalCategory[] = [
  {
    id: "rice-flour",
    title: "Rice & Flour",
    nepaliTitle: "चामल र पिठो",
    href: "/categories/rice-flour",
    icon: Wheat,
    products: [
      {
        id: "unpolished-brown-rice",
        title: "UNPOLISHED BROWN RICE",
        nepaliName: "खैरो चामल",
        kcal: 370,
        nutrition: "WHOLE GRAIN",
        price: "Rs. 195.00",
        unit: "/ kg",
        image: IMG.brownRice,
        href: "/products/unpolished-brown-rice",
      },
      {
        id: "himalayan-red-rice",
        title: "HIMALAYAN RED RICE",
        nepaliName: "रातो चामल",
        kcal: 358,
        nutrition: "HIGH FIBER",
        price: "Rs. 240.00",
        unit: "/ kg",
        image: IMG.redRice,
        href: "/products/himalayan-red-rice",
      },
      {
        id: "black-rice",
        title: "BLACK RICE",
        nepaliName: "कालो चामल",
        kcal: 356,
        nutrition: "ANTIOXIDANT",
        price: "Rs. 220.00",
        unit: "/ kg",
        image: IMG.blackRice,
        href: "/products/black-rice",
      },
      {
        id: "stone-ground-aata",
        title: "WHOLE GRAIN AATA",
        nepaliName: "चक्की पिठो",
        kcal: 364,
        nutrition: "STONE MILLED",
        price: "Rs. 175.00",
        unit: "/ kg",
        image: IMG.flour,
        href: "/products/whole-grain-aata",
      },
      {
        id: "marsi-heritage-rice",
        title: "MARSI HERITAGE RICE",
        nepaliName: "मार्सी चामल",
        kcal: 362,
        nutrition: "KARNALI ORIGIN",
        price: "Rs. 265.00",
        unit: "/ kg",
        image: IMG.redRice,
        href: "/products/marsi-heritage-rice",
      },
    ],
  },
  {
    id: "grains-pulses",
    title: "Grains & Pulses",
    nepaliTitle: "दाल र गेडागुडी",
    href: "/categories/grains-pulses",
    icon: Sprout,
    products: [
      {
        id: "himalayan-brown-daal",
        title: "BROWN DAAL",
        nepaliName: "खैरो दाल",
        kcal: 347,
        nutrition: "PLANT PROTEIN",
        price: "Rs. 210.00",
        unit: "/ kg",
        image: IMG.dal,
        href: "/products/brown-daal",
      },
      {
        id: "golden-lentil-dal",
        title: "GOLDEN LENTIL DAL",
        nepaliName: "पहेंलो दाल",
        kcal: 352,
        nutrition: "EASY DIGEST",
        price: "Rs. 225.00",
        unit: "/ kg",
        image: IMG.dal,
        href: "/products/golden-lentil-dal",
      },
      {
        id: "horse-gram-gahat",
        title: "HORSE GRAM",
        nepaliName: "गहत",
        kcal: 329,
        nutrition: "IRON RICH",
        price: "Rs. 230.00",
        unit: "/ kg",
        image: IMG.dal,
        href: "/products/horse-gram",
      },
      {
        id: "highland-beans",
        title: "HIGHLAND BEANS",
        nepaliName: "सिमी",
        kcal: 333,
        nutrition: "HIGH PROTEIN",
        price: "Rs. 260.00",
        unit: "/ kg",
        image: IMG.dal,
        href: "/products/highland-beans",
      },
      {
        id: "black-gram-mas",
        title: "BLACK GRAM",
        nepaliName: "कालो मास",
        kcal: 341,
        nutrition: "TRADITIONAL",
        price: "Rs. 245.00",
        unit: "/ kg",
        image: IMG.dal,
        href: "/products/black-gram",
      },
    ],
  },
  {
    id: "spices-pickles",
    title: "Spices & Pickles",
    nepaliTitle: "मसला र अचार",
    href: "/categories/spices-pickles",
    icon: Flame,
    products: [
      {
        id: "pure-turmeric-besar",
        title: "PURE TURMERIC",
        nepaliName: "बेसार",
        kcal: 312,
        nutrition: "CURCUMIN RICH",
        price: "Rs. 180.00",
        unit: "/ 250g",
        image: IMG.spices,
        href: "/products/pure-turmeric",
      },
      {
        id: "nepali-achar",
        title: "NEPALI ACHAR",
        nepaliName: "नेपाली अचार",
        kcal: 145,
        nutrition: "HANDCRAFTED",
        price: "Rs. 290.00",
        unit: "/ jar",
        image: IMG.spices,
        href: "/products/nepali-achar",
      },
      {
        id: "kitchen-masala",
        title: "KITCHEN MASALA",
        nepaliName: "मसला",
        kcal: 298,
        nutrition: "PURE SPICES",
        price: "Rs. 210.00",
        unit: "/ 200g",
        image: IMG.spices,
        href: "/products/kitchen-masala",
      },
      {
        id: "chilli-blend",
        title: "RED CHILLI BLEND",
        nepaliName: "खुर्सानी",
        kcal: 282,
        nutrition: "SUN DRIED",
        price: "Rs. 195.00",
        unit: "/ 200g",
        image: IMG.spices,
        href: "/products/red-chilli-blend",
      },
      {
        id: "jimbu-herb",
        title: "JIMBU HERB",
        nepaliName: "जिम्बु",
        kcal: 254,
        nutrition: "HIGHLAND HERB",
        price: "Rs. 160.00",
        unit: "/ 50g",
        image: IMG.spices,
        href: "/products/jimbu-herb",
      },
    ],
  },
  {
    id: "veg-fruits",
    title: "Veg & Fruits",
    nepaliTitle: "तरकारी र फलफूल",
    href: "/categories/veg-fruits",
    icon: Carrot,
    products: [
      {
        id: "seasonal-tarkari",
        title: "SEASONAL TARKARI",
        nepaliName: "ताजा तरकारी",
        kcal: 58,
        nutrition: "FARM FRESH",
        price: "Rs. 140.00",
        unit: "/ pack",
        image: IMG.veg,
        href: "/products/seasonal-tarkari",
      },
      {
        id: "farm-greens",
        title: "FARM GREENS",
        nepaliName: "साग",
        kcal: 27,
        nutrition: "LEAFY IRON",
        price: "Rs. 95.00",
        unit: "/ bunch",
        image: IMG.veg,
        href: "/products/farm-greens",
      },
      {
        id: "orchard-fruits",
        title: "FRESH FRUITS",
        nepaliName: "फलफूल",
        kcal: 64,
        nutrition: "VITAMIN BOOST",
        price: "Rs. 280.00",
        unit: "/ kg",
        image: IMG.veg,
        href: "/products/fresh-fruits",
      },
      {
        id: "root-harvest",
        title: "ROOT HARVEST",
        nepaliName: "कन्दमूल",
        kcal: 86,
        nutrition: "COMPLEX CARB",
        price: "Rs. 130.00",
        unit: "/ kg",
        image: IMG.veg,
        href: "/products/root-harvest",
      },
      {
        id: "mustang-apples",
        title: "MUSTANG APPLES",
        nepaliName: "मुस्ताङ स्याउ",
        kcal: 52,
        nutrition: "HIGH FIBER",
        price: "Rs. 320.00",
        unit: "/ kg",
        image: IMG.veg,
        href: "/products/mustang-apples",
      },
    ],
  },
  {
    id: "dairy",
    title: "Dairy",
    nepaliTitle: "डेरी",
    href: "/categories/dairy",
    icon: Milk,
    products: [
      {
        id: "fresh-milk",
        title: "FRESH MILK",
        nepaliName: "ताजा दूध",
        kcal: 68,
        nutrition: "CALCIUM RICH",
        price: "Rs. 110.00",
        unit: "/ L",
        image: IMG.dairy,
        href: "/products/fresh-milk",
      },
      {
        id: "chiya-dairy",
        title: "CHIYA DAIRY PACK",
        nepaliName: "चिया दूध",
        kcal: 76,
        nutrition: "CREAMY BLEND",
        price: "Rs. 120.00",
        unit: "/ L",
        image: IMG.dairy,
        href: "/products/chiya-dairy",
      },
      {
        id: "fresh-curd",
        title: "FRESH CURD",
        nepaliName: "दही",
        kcal: 98,
        nutrition: "PROBIOTIC",
        price: "Rs. 150.00",
        unit: "/ 500g",
        image: IMG.dairy,
        href: "/products/fresh-curd",
      },
      {
        id: "paneer-block",
        title: "FRESH PANEER",
        nepaliName: "पनीर",
        kcal: 265,
        nutrition: "DAIRY PROTEIN",
        price: "Rs. 320.00",
        unit: "/ 500g",
        image: IMG.dairy,
        href: "/products/fresh-paneer",
      },
    ],
  },
  {
    id: "oil-ghee",
    title: "Oil & Ghee",
    nepaliTitle: "घिऊ र तेल",
    href: "/categories/oil-ghee",
    icon: Droplets,
    products: [
      {
        id: "pure-ghee",
        title: "PURE GHEE",
        nepaliName: "शुद्ध घिऊ",
        kcal: 898,
        nutrition: "HEALTHY FATS",
        price: "Rs. 1,150.00",
        unit: "/ 500ml",
        image: IMG.oilGhee,
        href: "/products/pure-ghee",
      },
      {
        id: "cooking-oil",
        title: "COOKING OIL",
        nepaliName: "खाने तेल",
        kcal: 884,
        nutrition: "COLD PRESSED",
        price: "Rs. 340.00",
        unit: "/ L",
        image: IMG.oilGhee,
        href: "/products/cooking-oil",
      },
      {
        id: "natural-honey",
        title: "NATURAL HONEY",
        nepaliName: "मह",
        kcal: 304,
        nutrition: "RAW NECTAR",
        price: "Rs. 650.00",
        unit: "/ jar",
        image: IMG.oilGhee,
        href: "/products/natural-honey",
      },
      {
        id: "tadka-oil",
        title: "TADKA OIL",
        nepaliName: "तड्का तेल",
        kcal: 884,
        nutrition: "OMEGA BALANCE",
        price: "Rs. 380.00",
        unit: "/ L",
        image: IMG.oilGhee,
        href: "/products/tadka-oil",
      },
    ],
  },
  {
    id: "meat-fish",
    title: "Meat & Fish",
    nepaliTitle: "मासु र माछा",
    href: "/categories/meat-fish",
    icon: Beef,
    products: [
      {
        id: "fresh-poultry",
        title: "FRESH POULTRY",
        nepaliName: "कुखुराको मासु",
        kcal: 165,
        nutrition: "LEAN PROTEIN",
        price: "Rs. 420.00",
        unit: "/ kg",
        image: IMG.meat,
        href: "/products/fresh-poultry",
      },
      {
        id: "curry-cuts",
        title: "CURRY CUTS",
        nepaliName: "करी कट",
        kcal: 177,
        nutrition: "B-VITAMINS",
        price: "Rs. 440.00",
        unit: "/ kg",
        image: IMG.meat,
        href: "/products/curry-cuts",
      },
      {
        id: "boneless-cuts",
        title: "BONELESS CUTS",
        nepaliName: "बोनलेस",
        kcal: 158,
        nutrition: "HIGH PROTEIN",
        price: "Rs. 560.00",
        unit: "/ kg",
        image: IMG.meat,
        href: "/products/boneless-cuts",
      },
      {
        id: "weekend-pack",
        title: "WEEKEND PACK",
        nepaliName: "फ्यामिली प्याक",
        kcal: 172,
        nutrition: "FAMILY VALUE",
        price: "Rs. 820.00",
        unit: "/ 2kg",
        image: IMG.meat,
        href: "/products/weekend-pack",
      },
    ],
  },
  {
    id: "daily-essentials",
    title: "Daily Essentials",
    nepaliTitle: "घरायसी सामान",
    href: "/categories/daily-essentials",
    icon: ShoppingBag,
    products: [
      {
        id: "morning-bread",
        title: "MORNING BREAD",
        nepaliName: "पाउरोटी",
        kcal: 266,
        nutrition: "DAILY BAKED",
        price: "Rs. 75.00",
        unit: "/ pack",
        image: IMG.essentials,
        href: "/products/morning-bread",
      },
      {
        id: "milk-bread-combo",
        title: "BREAKFAST DUO",
        nepaliName: "नास्ता सेट",
        kcal: 195,
        nutrition: "MORNING FUEL",
        price: "Rs. 180.00",
        unit: "/ combo",
        image: IMG.essentials,
        href: "/products/breakfast-duo",
      },
      {
        id: "pantry-staple",
        title: "PANTRY STAPLE",
        nepaliName: "दैनिक सामान",
        kcal: 340,
        nutrition: "KITCHEN BASE",
        price: "Rs. 160.00",
        unit: "/ pack",
        image: IMG.essentials,
        href: "/products/pantry-staple",
      },
      {
        id: "family-basket",
        title: "FAMILY BASKET",
        nepaliName: "परिवार बास्केट",
        kcal: 285,
        nutrition: "BALANCED BOX",
        price: "Rs. 1,450.00",
        unit: "/ box",
        image: IMG.essentials,
        href: "/products/family-basket",
      },
    ],
  },
];

interface ShopByThaalsSectionProps {
  onAddToCart?: (product: ThaalProductItem) => void;
}

const FeaturedCategoriesSection = ({
  onAddToCart,
}: ShopByThaalsSectionProps) => {
  const [activeId, setActiveId] = useState<string>(categories[0].id);
  const [categoryNonce, setCategoryNonce] = useState<number>(0);
  const [hasEntered, setHasEntered] = useState<boolean>(false);
  const hasEnteredRef = useRef(false);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const bgSlowRef = useRef<HTMLDivElement | null>(null);
  const bgFastRef = useRef<HTMLDivElement | null>(null);
  const pillsRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const activeCategory =
    categories.find((cat) => cat.id === activeId) || categories[0];

  useEffect(() => {
    let rafId: number | null = null;

    const updateParallax = () => {
      rafId = null;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      // 0 when top edge is at bottom of viewport -> 1 when top edge reaches 35% down the viewport
      const rawArrival = (vh - rect.top) / (vh * 0.65);
      const arrival = Math.max(0, Math.min(rawArrival, 1));
      const easedArrival = 1 - Math.pow(1 - arrival, 2.4);

      if (arrival > 0.08 && !hasEnteredRef.current) {
        hasEnteredRef.current = true;
        setHasEntered(true);
      }

      // Centered pass progress (-1 to 1) as section travels through screen
      const centerOffset = rect.top + rect.height / 2 - vh / 2;
      const passProgress = Math.max(Math.min(centerOffset / vh, 1.25), -1.25);

      // Section rises smoothly from +56px as it arrives after Whole Grains, then continues subtle parallax
      const sectionY = (1 - easedArrival) * 56 + passProgress * -18;
      const sectionScale = 0.975 + easedArrival * 0.025;
      el.style.transform = `translate3d(0, ${sectionY.toFixed(2)}px, 0) scale(${sectionScale.toFixed(4)})`;

      if (bgSlowRef.current) {
        bgSlowRef.current.style.transform = `translate3d(0, ${(passProgress * -52 + (1 - easedArrival) * 28).toFixed(2)}px, 0) scale(1.06)`;
      }
      if (bgFastRef.current) {
        bgFastRef.current.style.transform = `translate3d(0, ${(passProgress * 44 - (1 - easedArrival) * 20).toFixed(2)}px, 0)`;
      }
      if (pillsRef.current) {
        const pillsY = (1 - easedArrival) * 26 + passProgress * -14;
        pillsRef.current.style.transform = `translate3d(0, ${pillsY.toFixed(2)}px, 0)`;
      }
      if (gridRef.current) {
        const gridY = (1 - easedArrival) * 42 + passProgress * 12;
        gridRef.current.style.transform = `translate3d(0, ${gridY.toFixed(2)}px, 0)`;
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleSelectCategory = (id: string) => {
    setActiveId(id);
    setCategoryNonce((n) => n + 1);
  };

  const toggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleAddToCart = (product: ThaalProductItem) => {
    onAddToCart?.(product);
    setAddedProductId(product.id);
    window.setTimeout(() => {
      setAddedProductId((current) => (current === product.id ? null : current));
    }, 900);
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full overflow-hidden rounded-t-3xl bg-gradient-to-b from-[#F9FBF5] via-[#F2F7E9] to-[#E9F1DC] py-16 shadow-[0_-18px_45px_rgba(0,0,0,0.14)] will-change-transform"
    >
      {/* Multi-Layer Parallax Background Accents */}
      <div
        ref={bgSlowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-[10%] h-64 w-64 rounded-full bg-[#84CC16]/20 blur-3xl will-change-transform"
      />
      <div
        ref={bgFastRef}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[8%] h-72 w-72 rounded-full bg-[#064e3b]/15 blur-3xl will-change-transform"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* TOP: Circular Category Badges with Subtle Parallax */}
        <div
          ref={pillsRef}
          className={`flex flex-col items-center text-center will-change-transform ${
            hasEntered
              ? "animate__animated animate__fadeInUp animate__faster"
              : ""
          }`}
        >
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = cat.id === activeCategory.id;

              return (
                <div
                  key={cat.id}
                  className="group relative flex flex-col items-center"
                >
                  <span
                    className={`pointer-events-none mb-1.5 rounded-md bg-[#064e3b] px-2.5 py-0.5 text-[11px] font-bold text-[#D9F99D] shadow-xs transition-all duration-150 ${
                      isActive
                        ? "animate__animated animate__fadeInDown animate__faster translate-y-0 opacity-100"
                        : "translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                    }`}
                  >
                    {cat.nepaliTitle}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    aria-pressed={isActive}
                    title={`${cat.title} (${cat.nepaliTitle})`}
                    className={`flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 transition-all duration-200 sm:h-16 sm:w-16 ${
                      isActive
                        ? "animate__animated animate__pulse animate__faster scale-110 border-[#064e3b] bg-[#064e3b] text-amber-300 shadow-lg"
                        : "border-[#FACC15]/80 bg-[#FDE047] text-[#1E3A1E] hover:scale-105 hover:bg-[#FACC15]"
                    }`}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </button>

                  <span
                    className={`mt-1.5 max-w-[96px] truncate text-[11px] font-bold ${
                      isActive ? "text-[#064e3b]" : "text-[#3B593B]"
                    }`}
                  >
                    {cat.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ACTIVE CATEGORY SUB-BAR */}
        <div
          key={`bar-${activeCategory.id}-${categoryNonce}`}
          className={`mt-9 mb-6 flex flex-col items-start justify-between gap-2 border-b border-[#064e3b]/15 pb-3.5 sm:flex-row sm:items-center ${
            hasEntered
              ? "animate__animated animate__fadeIn animate__faster"
              : ""
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="text-lg font-extrabold text-[#1E3A1E] sm:text-xl">
              {activeCategory.title}
            </span>
            <span className="rounded-full border border-[#064e3b]/15 bg-white/90 px-3 py-0.5 text-xs font-bold text-[#064e3b] shadow-2xs">
              {activeCategory.nepaliTitle}
            </span>
          </div>

          <Link
            href={activeCategory.href}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#064e3b] transition hover:gap-2 hover:text-[#4E8B20] sm:text-sm"
          >
            View All in {activeCategory.title}
            <ArrowRight className="h-4 w-4 text-[#68A830]" />
          </Link>
        </div>

        {/* 5-COLUMN PRODUCT GRID WITH PARALLAX DEPTH */}
        <div ref={gridRef} className="will-change-transform">
          <div
            className={`grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 ${
              hasEntered
                ? "animate__animated animate__fadeInUp animate__faster"
                : ""
            }`}
          >
            {activeCategory.products.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              const isJustAdded = addedProductId === product.id;

              return (
                <div
                  key={product.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#064e3b]/10 bg-white p-2.5 shadow-xs transition-all duration-200 hover:-translate-y-1.5 hover:border-[#064e3b]/30 hover:shadow-lg"
                >
                  <div>
                    {/* Image Frame */}
                    <div className="relative h-48 w-full overflow-hidden rounded-xl bg-[#F4F8F5] sm:h-52">
                      {/* Top-Left Kcal + Nutrition Badge */}
                      <span className="absolute left-2.5 top-2.5 z-10 inline-flex max-w-[calc(100%-4.5rem)] items-center gap-1 truncate rounded-full border border-[#A3E635]/40 bg-[#064e3b]/95 px-2.5 py-1 text-[10px] font-extrabold tracking-wide text-[#D9F99D] shadow-xs backdrop-blur-xs">
                        <span className="tabular-nums text-amber-300">
                          {product.kcal} KCAL
                        </span>
                        {product.nutrition && (
                          <>
                            <span className="text-[#A3E635]/70">•</span>
                            <span className="truncate">
                              {product.nutrition}
                            </span>
                          </>
                        )}
                      </span>

                      {/* Top-Right Wishlist Button */}
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={`Add ${product.title} to wishlist`}
                        aria-pressed={isWishlisted}
                        className={`absolute right-2.5 top-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-black/5 bg-white/95 shadow-xs transition-all duration-150 hover:scale-105 active:scale-95 ${
                          isWishlisted
                            ? "animate__animated animate__heartBeat animate__faster text-red-500"
                            : "text-gray-500 hover:text-red-500"
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 ${isWishlisted ? "fill-red-500" : ""}`}
                        />
                      </button>

                      <Link
                        href={getProductDetailHref(product.href, product.id)}
                        className="relative block h-full w-full"
                      >
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>
                    </div>

                    {/* Product Title & Nepali Name */}
                    <div className="mt-3 px-1">
                      <Link
                        href={getProductDetailHref(product.href, product.id)}
                      >
                        <h3 className="line-clamp-2 text-[15px] font-extrabold leading-snug tracking-tight text-[#1E3A1E] transition-colors group-hover:text-[#064e3b]">
                          {product.title}
                        </h3>
                      </Link>
                      <p className="mt-0.5 text-xs font-semibold text-[#4E8B20]">
                        {product.nepaliName}
                      </p>
                    </div>
                  </div>

                  {/* Price + Hover Add Button */}
                  <div className="mt-3 flex min-h-[40px] items-center justify-between gap-2 px-1 pb-0.5">
                    <div className="flex items-baseline gap-1.5 leading-none">
                      <span className="text-sm font-black tabular-nums text-[#064e3b] sm:text-base">
                        {product.price}
                      </span>
                      {product.unit && (
                        <span className="text-[11px] font-semibold text-[#5A6B5A]">
                          {product.unit}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      aria-label={`Add ${product.title} to cart`}
                      className={`pointer-events-none flex h-9 w-9 shrink-0 translate-y-1 items-center justify-center rounded-full text-white opacity-0 shadow-sm transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 hover:scale-105 active:scale-95 ${
                        isJustAdded
                          ? "animate__animated animate__bounceIn animate__faster bg-[#68A830]"
                          : "bg-[#064e3b] hover:bg-[#053e2f]"
                      }`}
                    >
                      {isJustAdded ? (
                        <Check className="h-4 w-4 stroke-[2.5]" />
                      ) : (
                        <Plus className="h-4 w-4 stroke-[2.5]" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategoriesSection;
