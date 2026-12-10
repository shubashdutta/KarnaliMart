"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { StaticImageData } from "next/image";

import logo from "@/public/assets/images/WhiteLogo.png";
import Image from "next/image";

export type FooterImageSource = string | StaticImageData | "";

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface KarnaliFooterProps {
  brandName?: string;
  tagline?: string;
  copyrightText?: string;
  poweredByText?: string;
  bottomStripImage?: FooterImageSource;
  leftLinks?: FooterLinkItem[];
  middleLinks?: FooterLinkItem[];
  onSubscribe?: (email: string) => Promise<void> | void;
}

const DEFAULT_LEFT_LINKS: FooterLinkItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Farm Stories", href: "/blog" },
  { label: "Quality & Purity", href: "/certifications" },
  { label: "Meet Karnali Farmers", href: "/farmers" },
  { label: "Bulk & Wholesale", href: "/wholesale" },
  { label: "Press & Updates", href: "/press" },
  { label: "Store Locator", href: "/stores" },
  { label: "Contact", href: "/contact" },
];

const DEFAULT_MIDDLE_LINKS: FooterLinkItem[] = [
  { label: "Grain & Nutrition Guide", href: "/guides/nutrition" },
  { label: "FAQs", href: "/faqs" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Offers & Combos", href: "/offers" },
  { label: "Rewards", href: "/rewards" },
  { label: "Refer a Friend", href: "/referral" },
];

const SOCIAL_LINKS = [
  { name: "Facebook", mark: "f", href: "https://facebook.com" },
  { name: "X", mark: "𝕏", href: "https://x.com" },
  { name: "Instagram", mark: "IG", href: "https://instagram.com" },
  { name: "YouTube", mark: "▶", href: "https://youtube.com" },
  { name: "LinkedIn", mark: "in", href: "https://linkedin.com" },
];

function resolveImageSrc(src: FooterImageSource): string {
  if (!src) return "";
  return typeof src === "string" ? src : src.src;
}

const KarnaliFooter: React.FC<KarnaliFooterProps> = ({
  brandName = "Karnali Mart",
  tagline = "Himalayan Organic Staples",
  copyrightText = "Copyright © 2026 Karnali Mart. All rights reserved.",
  poweredByText = "Direct from Himalayan Farms",
  bottomStripImage = "https://cdn.shopify.com/s/files/1/0646/9658/2242/files/Group_750.png?v=1760758843",
  leftLinks = DEFAULT_LEFT_LINKS,
  middleLinks = DEFAULT_MIDDLE_LINKS,
  onSubscribe,
}) => {
  const [email, setEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const stripSrc = resolveImageSrc(bottomStripImage);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setIsError(true);
      setStatusMessage("Please enter your email address.");
      return;
    }

    try {
      setSubmitting(true);
      setIsError(false);
      setStatusMessage(null);
      if (onSubscribe) {
        await onSubscribe(trimmed);
      }
      setStatusMessage(
        "Subscribed! You will receive farm harvest & deal updates.",
      );
      setEmail("");
    } catch {
      setIsError(true);
      setStatusMessage("Could not subscribe right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      aria-label="Karnali Mart footer"
      className="w-full overflow-hidden bg-[#00652c] font-sans text-white"
    >
      <div className="border-b border-white/15 px-4 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div className="min-w-0">
            <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              Sign Up To Get Updates
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:items-center"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Your Email Address..."
              aria-label="Enter Your Email Address"
              className="h-12 w-full min-w-0  rounded-full bg-[#DCEAD9]/20 px-4 sm:px-5 text-sm text-white placeholder:text-white/75 ring-1 ring-white/35 transition focus:bg-[#DCEAD9]/25 focus:outline-none focus:ring-2 focus:ring-[#F5F9F6]"
            />
            <button
              type="submit"
              disabled={submitting}
              className="h-12 w-full sm:w-auto shrink-0 cursor-pointer rounded-full bg-[#DCEAD9] px-7 text-sm font-bold text-[#143625] shadow-sm transition hover:bg-[#F5F9F6] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Saving..." : "Subscribe"}
            </button>
          </form>
        </div>

        {statusMessage && (
          <p
            role="status"
            aria-live="polite"
            className={`mx-auto mt-2.5 max-w-6xl text-xs font-medium md:text-right ${
              isError ? "text-[#F5F9F6]" : "text-[#DCEAD9]"
            }`}
          >
            {statusMessage}
          </p>
        )}
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1.35fr]">
          {/* Column 1: Brand Badge, Social Icons & Copyright */}
          {/* Column 1: Brand Badge, Social Icons & Copyright */}
          <div className="flex flex-col items-start">
            <Link
              href="/"
              aria-label={`${brandName} home`}
              className="group flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-[#143625] p-3 shadow-md ring-4 ring-[#DCEAD9]/70 transition duration-200 hover:scale-[1.04] hover:ring-amber-300/80"
            >
              <Image
                src={logo}
                alt={`${brandName} — ${tagline}`}
                className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
              />
            </Link>

            {/* Social Row */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F9F6] text-xs font-extrabold text-[#143625] shadow-xs ring-1 ring-[#143625]/10 transition duration-200 hover:-translate-y-0.5 hover:bg-[#DCEAD9]"
                >
                  {social.mark}
                </a>
              ))}
            </div>

            <div className="mt-5 space-y-1">
              <p className="text-xs leading-relaxed text-white/95">
                {copyrightText}
              </p>
              <p className="text-xs font-medium text-[#DCEAD9]">
                {poweredByText}
              </p>
            </div>
          </div>

          {/* Column 2: Primary Links */}
          <div>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              {leftLinks.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-[#DCEAD9]" />
                  <Link
                    href={item.href}
                    className="text-white/95 transition hover:translate-x-0.5 hover:text-[#DCEAD9] hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Policies & Info Links */}
          <div>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              {middleLinks.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span className="h-1 w-1 shrink-0 rounded-full bg-[#DCEAD9]" />
                  <Link
                    href={item.href}
                    className="text-white/95 transition hover:translate-x-0.5 hover:text-[#DCEAD9] hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Support Details */}
          <div className="space-y-3.5 text-xs leading-relaxed text-white/95 sm:text-[13px]">
            <div>
              <p className="font-semibold text-white">Get in Touch:</p>
              <p className="text-[#DCEAD9]">
                support@karnalimart.com.np (Order related queries)
              </p>
              <p className="text-[#DCEAD9]">
                care@karnalimart.com.np (Product related complaints / enquiries)
              </p>
            </div>

            <div>
              <p className="font-semibold text-white">Customer Care:</p>
              <p className="text-[#DCEAD9]">+977-1-4000000</p>
            </div>

            <div>
              <p className="font-semibold text-white">Timings:</p>
              <p className="text-[#DCEAD9]">10 AM - 7 PM</p>
              <p className="text-[#DCEAD9]">(Sunday to Friday)</p>
            </div>

            <div>
              <p className="font-semibold text-white">
                For Bulk &amp; Wholesale:
              </p>
              <p className="text-[#DCEAD9]">wholesale@karnalimart.com.np</p>
            </div>

            <div>
              <p className="font-semibold text-white">
                For Festive &amp; Corporate Gifting:
              </p>
              <p className="text-[#DCEAD9]">gifting@karnalimart.com.np</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom PNG Strip — full unclipped width, no extra background */}
      {stripSrc && (
        <div className="w-full">
          <img
            src={stripSrc}
            alt="Karnali organic soil and leaf border"
            className="block h-auto w-full object-contain"
          />
        </div>
      )}
    </footer>
  );
};

export default KarnaliFooter;
