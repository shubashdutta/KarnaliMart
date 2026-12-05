"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Sprout,
  ShieldCheck,
  Truck,
  ArrowUpRight,
} from "lucide-react";

const SHOP_LINKS = [
  { label: "All Organic Products", href: "/products" },
  { label: "Grains, Marsi & Fapar", href: "/food" },
  { label: "Timur, Jimbu & Spices", href: "/category/spices" },
  { label: "Seasonal Harvests", href: "/category/seasonal" },
];

const COMPANY_LINKS = [
  { label: "About us", href: "/#origin-showcase" },
  { label: "Blogs ", href: "/about" },
  { label: "Our Mart", href: "/quality" },
  { label: "Contact Us", href: "/contact" },
];

const SUPPORT_LINKS = [
  { label: "Delivery & Shipping", href: "/shipping" },
  { label: "Returns & Refunds", href: "/returns" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

const TRUST_BADGES = [
  {
    icon: Sprout,
    title: "Direct from Karnali",
    subtitle: "Sourced straight from local growers",
  },
  {
    icon: ShieldCheck,
    title: "Pure & Authentic",
    subtitle: "Traditional high-altitude harvests",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    subtitle: "Across Kathmandu Valley & Nepal",
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-20 w-full  bg-[#00652c] text-[#F4F8EE] shadow-[0_-10px_30px_rgba(16,43,32,0.14)]">
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-8 sm:px-8 lg:px-12 lg:pt-16">
        {/* TOP TRUST STRIP */}
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/15 bg-[#005324] p-5 sm:grid-cols-3 sm:p-6">
          {TRUST_BADGES.map((badge) => {
            const Icon = badge.icon;
            return (
              <div key={badge.title} className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDE047]/15 text-[#FDE047]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {badge.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#E9F1DC]/75">
                    {badge.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* MAIN FOOTER COLUMNS */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-b border-white/15 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* BRAND SUMMARY */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="text-2xl font-bold tracking-tight text-white">
                Karnali{" "}
                <span className="italic font-medium text-[#FDE047]">Mart</span>
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#E9F1DC]/80">
              Bringing pure grains, Marsi rice, fapar, kodo, timur, and jimbu
              straight from Karnali’s organic farms to Nepali kitchens.
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-[#E9F1DC]/85">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#FDE047]" />
                <span>Kathmandu, Nepal</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FDE047]" />
                <a
                  href="tel:+9779800000000"
                  className="transition-colors hover:text-[#FDE047]"
                >
                  +977 9851317283
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#FDE047]" />
                <a
                  href="mailto:hello@karnalimart.com"
                  className="transition-colors hover:text-[#FDE047]"
                >
                  hello@karnalimart.com
                </a>
              </div>
            </div>
          </div>

          {/* SHOP LINKS */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#FDE047]">
              Shop
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {SHOP_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1 text-[#E9F1DC]/85 transition-colors hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY LINKS */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#FDE047]">
              Company
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[#E9F1DC]/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SUPPORT & HARVEST NOTE */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#FDE047]">
              Policies
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[#E9F1DC]/85 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-3.5">
              <p className="text-xs font-medium text-[#FDE047]">
                True Origin. Everyday Joy.
              </p>
              <p className="mt-1 text-xs leading-5 text-[#E9F1DC]/75">
                Supporting rural livelihoods and honest organic agriculture
                across Nepal.
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-[#E9F1DC]/75 sm:flex-row">
          <p>© {currentYear} Karnali Mart. All rights reserved.</p>
          <p>Crafted with care for organic Nepali harvests.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
