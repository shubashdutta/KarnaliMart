"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Leaf,
  Mountain,
  ShieldCheck,
  Sparkles,
  Sprout,
  Users,
} from "lucide-react";

import grainImg from "@/public/assets/images/Product1.png";
import kitchenImg from "@/public/assets/images/product2.png";

const PILLARS = [
  {
    icon: Mountain,
    title: "High-Altitude Harvest",
    description:
      "Grown across rugged mountain terraces and high valleys where crisp air, glacial meltwater, and rich soil shape authentic Himalayan flavor.",
  },
  {
    icon: Sprout,
    title: "Zero Synthetic Shortcuts",
    description:
      "We prioritize traditional, unpolished, and chemical-free farming methods that respect both the land and the families who tend it.",
  },
  {
    icon: Users,
    title: "Fair Farmer Partnerships",
    description:
      "Direct sourcing connects smallholder growers and cooperatives directly with modern households, keeping value closer to the source.",
  },
  {
    icon: ShieldCheck,
    title: "Honest Batch Quality",
    description:
      "Every lot is carefully sorted, stored, and packed so what reaches your kitchen reflects the real character of the harvest.",
  },
];

const JOURNEY_STEPS = [
  {
    step: "01",
    label: "Sourced at the Source",
    text: "Working directly with local growers across Karnali districts for heritage grains, pulses, spices, and mountain staples.",
  },
  {
    step: "02",
    label: "Handled with Care",
    text: "Preserving natural texture and aroma without unnecessary over-processing or hidden fillers.",
  },
  {
    step: "03",
    label: "Delivered to Your Kitchen",
    text: "Bringing everyday staples and seasonal harvests straight to customers with clear pricing and reliable fulfillment.",
  },
];

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-[#F5F9F6] text-[#143625]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#DCEAD9] bg-gradient-to-b from-[#E6F0E8] via-[#F5F9F6] to-[#F5F9F6] pt-24 pb-16 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00652c]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#00652c] shadow-xs">
                <Leaf className="h-3.5 w-3.5 text-amber-500" />
                <span>From the High Hills of Karnali to Your Table</span>
              </div>

              <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#143625] sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                Rooted in mountain heritage.{" "}
                <span className="text-[#00652c]">
                  Built for everyday kitchens.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#143625]/80 sm:text-lg">
                Karnali Mart celebrates the authentic harvests, traditional
                wisdom, and hardworking growers of Karnali. We bridge remote
                high-altitude farms with homes looking for pure, unpolished, and
                meaningful everyday food.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/home/products"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#00652c] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(0,101,44,0.18)] transition hover:bg-[#166534]"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4 text-amber-300" />
                </Link>

                <a
                  href="#our-story"
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-[#00652c]/30 bg-white px-5 text-sm font-semibold text-[#143625] transition hover:border-[#00652c] hover:bg-[#E6F0E8]/60"
                >
                  Read Our Story
                </a>
              </div>
            </div>

            {/* Visual Collage */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-12 gap-3.5">
                <div className="relative col-span-7 aspect-[4/5] overflow-hidden rounded-2xl border border-[#DCEAD9] bg-white shadow-sm">
                  <Image
                    src={grainImg}
                    alt="High-altitude heritage grains from Karnali"
                    fill
                    priority
                    sizes="(max-width: 1024px) 60vw, 320px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="col-span-5 flex flex-col gap-3.5">
                  <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#DCEAD9] bg-white shadow-sm">
                    <Image
                      src={kitchenImg}
                      alt="Traditional ingredients prepared for everyday cooking"
                      fill
                      sizes="(max-width: 1024px) 40vw, 220px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center rounded-2xl border border-[#00652c]/15 bg-[#00652c] p-4 text-white">
                    <Sparkles className="h-4 w-4 text-amber-300" />
                    <p className="mt-2 text-lg font-bold leading-tight">
                      100% Real Origin
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/80">
                      Celebrating indigenous grains & local livelihoods.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="our-story" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 rounded-3xl border border-[#DCEAD9] bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#00652c]">
                Our Story
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#143625] sm:text-3xl">
                Why Karnali Mart Exists
              </h2>
              <div className="mt-4 h-1 w-14 rounded-full bg-amber-400" />
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-[#143625]/80 sm:text-base lg:col-span-7">
              <p>
                Karnali is home to some of Nepal&apos;s most distinctive
                agricultural treasures—from high-altitude grains and hearty
                legumes to aromatic mountain produce shaped by elevation and
                season. Yet distance, fragmented supply chains, and middlemen
                often keep these products out of reach or undervalue the people
                who cultivate them.
              </p>
              <p>
                <strong>Karnali Mart</strong> was created to change that
                connection. By partnering directly with farmers and local
                producers, we make it simple for shoppers to bring genuine
                Karnali goodness into daily meals while supporting sustainable
                rural livelihoods.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values / Pillars */}
      <section className="py-4 pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00652c]">
              What We Stand For
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#143625] sm:text-3xl">
              Crafted Around Care & Authenticity
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col rounded-2xl border border-[#DCEAD9] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#00652c]/40 hover:shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F0E8] text-[#00652c]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#143625]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#143625]/75">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Farm to Home Process */}
      <section className="border-y border-[#DCEAD9] bg-[#E6F0E8]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00652c]">
              How It Works
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#143625] sm:text-3xl">
              From Mountain Terrazas to Your Pantry
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {JOURNEY_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#DCEAD9] bg-white p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#00652c] text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-[#143625]">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#143625]/75">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#143625] px-6 py-10 text-white sm:flex-row sm:items-center sm:px-10">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Taste the harvest of Karnali
              </h2>
              <p className="mt-2 max-w-xl text-sm text-white/80 sm:text-base">
                Browse our collection of high-altitude staples and bring
                wholesome mountain ingredients home today.
              </p>
            </div>

            <Link
              href="/home/products"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 text-sm font-bold text-[#143625] transition hover:bg-amber-300"
            >
              <span>Shop Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
