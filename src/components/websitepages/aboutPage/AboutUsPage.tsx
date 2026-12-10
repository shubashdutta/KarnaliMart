"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Leaf,
  Mountain,
  ShieldCheck,
  Sprout,
  Users,
} from "lucide-react";

import grainImg from "@/public/assets/images/Product1.png";
import kitchenImg from "@/public/assets/images/product2.png";
import image3 from "@/public/assets/images/Product3.png";

const PILLARS = [
  {
    icon: Mountain,
    title: "Mountain Harvest",
    description: "Grown in high hills with clean air and natural soil.",
  },
  {
    icon: Sprout,
    title: "Pure Organic Food",
    description: "Simple, unpolished organic food with zero shortcuts.",
  },
  {
    icon: Users,
    title: "Direct From Farmers",
    description: "Straight from Karnali growers to your kitchen.",
  },
  {
    icon: ShieldCheck,
    title: "Fresh & Honest",
    description: "Carefully packed so every batch stays genuine.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Grown in Karnali",
    text: "Sourced from local organic farms in the hills.",
  },
  {
    step: "02",
    title: "Packed With Care",
    text: "Kept natural and clean without heavy processing.",
  },
  {
    step: "03",
    title: "Sent to You",
    text: "Easy ordering and delivery for daily meals.",
  },
];

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#E6F4EA] via-[#F5F9F6] to-[#E9F5EC] text-[#143625]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#00652c]/15 bg-gradient-to-br from-[#00652c] via-[#0d7a36] to-[#19873f] pt-24 pb-16 text-white sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-[#EAF7EE]">
                <Leaf
                  className="h-3.5 w-3.5 text-[#A7F3B8]"
                  aria-hidden="true"
                />
                <span>Karnali Mart • Organic Food</span>
              </div>

              <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                Karnali Mart{" "}
                <span className="text-[#B7F2C4]">sells pure organic food.</span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                Simple, natural food from Karnali farms to your home every day.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/home/products"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#DCEAD9] px-6 text-sm font-bold text-[#143625] shadow-sm transition hover:bg-white"
                >
                  <span>Shop Organic Food</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#00652c]"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href="#our-story"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Our Story
                </a>
              </div>
            </div>

            {/* Existing Local Images Collage */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-12 gap-3.5">
                {/* Left Big Card */}
                <div className="relative col-span-7 aspect-[4/5] overflow-hidden rounded-2xl border border-white/25 bg-[#143625]/30 shadow-md">
                  <Image
                    src={grainImg}
                    alt="Karnali Mart organic grains"
                    fill
                    priority
                    sizes="(max-width: 1024px) 60vw, 320px"
                    className="object-cover object-center"
                  />
                </div>

                {/* Right Column: Top Square Card + Bottom Flexible Card */}
                <div className="col-span-5 flex flex-col gap-3.5">
                  <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/25 bg-[#143625]/30 shadow-md">
                    <Image
                      src={kitchenImg}
                      alt="Organic ingredients for everyday cooking"
                      fill
                      sizes="(max-width: 1024px) 40vw, 220px"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="relative min-h-[110px] flex-1 overflow-hidden rounded-2xl border border-white/25 bg-[#143625]/30 shadow-md">
                    <Image
                      src={image3}
                      alt="Pure organic harvest from Karnali"
                      fill
                      sizes="(max-width: 1024px) 40vw, 220px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Short Story Section */}
      <section id="our-story" className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#00652c]/15 bg-gradient-to-r from-white via-[#F2FAF4] to-[#E4F3E8] p-6 shadow-xs sm:p-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00652c]">
              About Karnali Mart
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#143625] sm:text-3xl">
              Pure organic food, straight from Karnali.
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#143625]/80 sm:text-base">
              Karnali Mart connects local hill farmers with everyday kitchens.
              We sell clean, honest organic food that is easy to cook and good
              for your family.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="pb-14 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00652c]">
            Why Karnali Mart
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#143625] sm:text-3xl">
            Simple, real, and organic.
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#00652c]/15 bg-gradient-to-b from-white to-[#EEF8F0] p-6 transition hover:-translate-y-0.5 hover:border-[#00652c]/40 hover:shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00652c] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#143625]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#143625]/75">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-y border-[#00652c]/15 bg-gradient-to-r from-[#DFF1E4] via-[#E8F6EC] to-[#D8EDE0] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00652c]">
            How It Works
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#143625] sm:text-3xl">
            From farm to your table.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#00652c]/15 bg-white/90 p-6 shadow-2xs"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#00652c] text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#143625]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#143625]/75">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#143625] via-[#00652c] to-[#127a38] px-6 py-10 text-white shadow-sm sm:flex-row sm:items-center sm:px-10">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Karnali Mart • Organic Food
              </h2>
              <p className="mt-1.5 text-sm text-white/85 sm:text-base">
                Explore pure mountain staples for your kitchen today.
              </p>
            </div>

            <Link
              href="/home/products"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#DCEAD9] px-6 text-sm font-bold text-[#143625] transition hover:bg-white"
            >
              <span>Explore Now</span>
              <ArrowRight
                className="h-4 w-4 text-[#00652c]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
