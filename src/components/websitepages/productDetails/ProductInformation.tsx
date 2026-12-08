"use client";

import React from "react";

export interface NutritionMetric {
  label: string;
  value: string;
  dailyValue?: string;
}

export interface ProductInformationData {
  productName?: string;
  origin?: string;
  servingBasis?: string;
  kcal?: string;
  protein?: string;
  fiber?: string;
  nutritionRows?: NutritionMetric[];
}

const DEFAULT_NUTRITION: NutritionMetric[] = [
  { label: "Energy", value: "352 kcal", dailyValue: "18% DV" },
  { label: "Protein", value: "8.6 g", dailyValue: "17% DV" },
  { label: "Dietary Fiber", value: "6.4 g", dailyValue: "23% DV" },
  { label: "Carbohydrates", value: "74.2 g", dailyValue: "27% DV" },
  { label: "Total Fat", value: "2.1 g", dailyValue: "3% DV" },
  { label: "Iron & Minerals", value: "3.4 mg", dailyValue: "19% DV" },
];

interface ProductInformationProps {
  data?: ProductInformationData;
}

export default function ProductInformation({ data }: ProductInformationProps) {
  const servingBasis = data?.servingBasis ?? "Per 100g dry weight";
  const rows =
    data?.nutritionRows ??
    DEFAULT_NUTRITION.map((row) => {
      if (row.label === "Energy" && data?.kcal) {
        return { ...row, value: data.kcal };
      }
      if (row.label === "Protein" && data?.protein) {
        return { ...row, value: data.protein };
      }
      if (row.label === "Dietary Fiber" && data?.fiber) {
        return { ...row, value: data.fiber };
      }
      return row;
    });

  return (
    <div className="w-full rounded-xl border border-[#DCEAD9] bg-[#F5F9F6]/70 px-4 py-3 text-[#143625] sm:px-6 sm:py-4">
      {(data?.productName || data?.origin) && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#143625]/75">
          {data?.productName && (
            <span className="font-semibold text-[#143625]">
              {data.productName}
            </span>
          )}
          {data?.origin && <span>Origin: {data.origin}</span>}
        </div>
      )}

      <div className="flex items-center justify-between border-b-2 border-[#143625] pb-2">
        <span className="text-xs font-bold uppercase tracking-wider text-[#143625] sm:text-sm">
          Nutrition ({servingBasis})
        </span>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#143625]/65">
          % DV
        </span>
      </div>

      <div className="divide-y divide-[#DCEAD9]">
        {rows.map((row, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between gap-4 py-2.5 text-sm"
          >
            <span className="font-medium text-[#143625]">{row.label}</span>

            <div className="flex shrink-0 items-center gap-5 sm:gap-8">
              <span className="w-20 text-right font-semibold tabular-nums text-[#00652c]">
                {row.value}
              </span>
              <span className="w-16 text-right text-xs font-semibold tabular-nums text-[#143625]/75 sm:text-sm">
                {row.dailyValue ?? "—"}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-1 border-t border-[#DCEAD9] pt-2 text-[11px] text-[#143625]/60">
        *Percent Daily Values (% DV) are based on a 2,000 kcal diet.
      </p>
    </div>
  );
}
