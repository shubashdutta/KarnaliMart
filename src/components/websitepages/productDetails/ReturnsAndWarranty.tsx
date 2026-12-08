"use client";

import React from "react";
import {
  Camera,
  CheckCircle2,
  Clock,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";

export interface ReturnStepItem {
  step: string;
  detail: string;
}

export interface ReturnsAndWarrantyProps {
  highlightText?: string;
  reportWindow?: string;
  resolutionType?: string;
  evidenceNote?: string;
  steps?: ReturnStepItem[];
}

const DEFAULT_STEPS: ReturnStepItem[] = [
  {
    step: "Report on Arrival",
    detail:
      "Share order details within 24–48 hours of delivery if an item arrives damaged or incorrect.",
  },
  {
    step: "Attach Clear Photos",
    detail:
      "Include a photo of the outer package, seal/label, and the affected item for quick check.",
  },
  {
    step: "Prompt Resolution",
    detail:
      "Get a replacement dispatch or appropriate support resolution once verified.",
  },
];

export default function ReturnsAndWarranty({
  highlightText = "Damaged or incorrect items on arrival can be reported for prompt support resolution.",
  reportWindow = "Within 24–48 hours",
  resolutionType = "Replacement / Support",
  evidenceNote = "Unopened/sealed grocery items follow food-safety return rules.",
  steps = DEFAULT_STEPS,
}: ReturnsAndWarrantyProps) {
  return (
    <div className="space-y-4 text-[#143625]">
      {/* Top Banner */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#DCEAD9] bg-[#E6F0E8]/70 px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#00652c] text-white">
            <ShieldAlert className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[#143625]">
              {highlightText}
            </p>
            <p className="mt-0.5 text-xs text-[#143625]/75">{evidenceNote}</p>
          </div>
        </div>

        <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-[#DCEAD9] bg-white px-3 py-1 text-xs font-semibold text-[#00652c]">
          Arrival Support
        </span>
      </div>

      {/* Key Policy Highlights */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#DCEAD9] bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#143625]/65">
            <Clock className="h-3.5 w-3.5 text-[#00652c]" />
            <span>Reporting Window</span>
          </div>
          <p className="mt-1.5 text-sm font-bold text-[#00652c]">
            {reportWindow}
          </p>
          <p className="mt-0.5 text-xs text-[#143625]/65">
            Report promptly after receiving order
          </p>
        </div>

        <div className="rounded-2xl border border-[#DCEAD9] bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#143625]/65">
            <Camera className="h-3.5 w-3.5 text-amber-500" />
            <span>Photo Proof</span>
          </div>
          <p className="mt-1.5 text-sm font-bold text-[#143625]">
            Package & Item Photo
          </p>
          <p className="mt-0.5 text-xs text-[#143625]/65">
            Helps speed up verification
          </p>
        </div>

        <div className="rounded-2xl border border-[#DCEAD9] bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#143625]/65">
            <RefreshCw className="h-3.5 w-3.5 text-[#166534]" />
            <span>Resolution</span>
          </div>
          <p className="mt-1.5 text-sm font-bold text-[#143625]">
            {resolutionType}
          </p>
          <p className="mt-0.5 text-xs text-[#143625]/65">
            For damaged or wrong items
          </p>
        </div>
      </div>

      {/* How Resolution Works */}
      <div className="rounded-2xl border border-[#DCEAD9] bg-white p-4 sm:px-5">
        <div className="mb-2.5 flex items-center justify-between border-b border-[#DCEAD9] pb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#143625]">
            How to Report an Issue
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#00652c]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Fast Check
          </span>
        </div>

        <div className="divide-y divide-[#DCEAD9]">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 py-2.5 text-xs sm:text-sm"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00652c] text-[11px] font-bold text-white">
                {idx + 1}
              </span>
              <div>
                <span className="font-semibold text-[#143625]">
                  {item.step}:{" "}
                </span>
                <span className="text-[#143625]/80">{item.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
