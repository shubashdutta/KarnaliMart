"use client";

import React from "react";
import { Clock, MapPin, PackageCheck, Truck } from "lucide-react";

export interface ShippingZoneItem {
  zone: string;
  eta: string;
  charge: string;
}

export interface ShippingAndDeliveryProps {
  highlightText?: string;
  freeDeliveryThreshold?: string;
  dispatchWindow?: string;
  zones?: ShippingZoneItem[];
  handlingNote?: string;
}

const DEFAULT_ZONES: ShippingZoneItem[] = [
  {
    zone: "Kathmandu Valley",
    eta: "1–2 business days",
    charge: "Free above Rs. 1,500",
  },
  {
    zone: "Major Cities & Highways",
    eta: "2–4 business days",
    charge: "Free above Rs. 1,500",
  },
  {
    zone: "Remote / Hill Districts",
    eta: "4–7 business days",
    charge: "Calculated at checkout",
  },
];

export default function ShippingAndDelivery({
  highlightText = "Dispatched promptly with free standard delivery above Rs. 1,500.",
  freeDeliveryThreshold = "Rs. 1,500",
  dispatchWindow = "Within 24 hours (Mon–Fri)",
  zones = DEFAULT_ZONES,
  handlingNote = "Packed in protective, moisture-safe pouches to preserve grain freshness in transit.",
}: ShippingAndDeliveryProps) {
  return (
    <div className="space-y-4 text-[#143625]">
      {/* Top Banner */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#DCEAD9] bg-[#E6F0E8]/70 px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#00652c] text-white">
            <Truck className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#143625]">
              {highlightText}
            </p>
            <p className="mt-0.5 text-xs text-[#143625]/75">{handlingNote}</p>
          </div>
        </div>

        <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-[#DCEAD9] bg-white px-3 py-1 text-xs font-semibold text-[#00652c]">
          Free over {freeDeliveryThreshold}
        </span>
      </div>

      {/* Quick Key Highlights */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#DCEAD9] bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#143625]/65">
            <Clock className="h-3.5 w-3.5 text-[#00652c]" />
            <span>Dispatch Time</span>
          </div>
          <p className="mt-1.5 text-sm font-bold text-[#00652c]">
            {dispatchWindow}
          </p>
          <p className="mt-0.5 text-xs text-[#143625]/65">
            Order confirmation & tracking update
          </p>
        </div>

        <div className="rounded-2xl border border-[#DCEAD9] bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#143625]/65">
            <PackageCheck className="h-3.5 w-3.5 text-[#166534]" />
            <span>Free Standard Delivery</span>
          </div>
          <p className="mt-1.5 text-sm font-bold text-[#143625]">
            Orders {freeDeliveryThreshold}+
          </p>
          <p className="mt-0.5 text-xs text-[#143625]/65">
            Applied automatically at checkout
          </p>
        </div>

        <div className="rounded-2xl border border-[#DCEAD9] bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#143625]/65">
            <MapPin className="h-3.5 w-3.5 text-amber-500" />
            <span>Safe Packaging</span>
          </div>
          <p className="mt-1.5 text-sm font-bold text-[#143625]">
            Sealed & Inspected
          </p>
          <p className="mt-0.5 text-xs text-[#143625]/65">
            Protected against moisture & spills
          </p>
        </div>
      </div>

      {/* Delivery Estimates Table/List */}
      <div className="rounded-2xl border border-[#DCEAD9] bg-white p-4 sm:px-5">
        <div className="mb-2 flex items-center justify-between border-b border-[#DCEAD9] pb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#143625]">
            Estimated Delivery Timeline
          </span>
          <span className="text-xs font-semibold text-[#143625]/60">
            Standard Shipping
          </span>
        </div>

        <div className="divide-y divide-[#DCEAD9]">
          {zones.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs sm:text-sm"
            >
              <span className="font-medium text-[#143625]">{item.zone}</span>
              <div className="flex items-center gap-4">
                <span className="text-[#143625]/75">{item.eta}</span>
                <span className="rounded-md bg-[#E6F0E8] px-2.5 py-0.5 text-xs font-semibold text-[#00652c]">
                  {item.charge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
