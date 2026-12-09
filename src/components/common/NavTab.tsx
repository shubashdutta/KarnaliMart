"use client";

import { useGetServiceList } from "@/src/hooks/useCategory";
import React from "react";

export interface NavTabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: number | string;
  child?: React.ReactNode;
  disabled?: boolean;
}

interface NavTabProps {
  tabs: NavTabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
  panelClassName?: string;
  renderPanel?: boolean;
}

export default function NavTab({
  tabs,
  activeTab,
  onChange,
  className = "",
  panelClassName = "",
  renderPanel = true,
}: NavTabProps) {
  const currentTab = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  return (
    <div className="w-full">
      <div
        role="tablist"
        aria-label="Section navigation tabs"
        className={`flex w-full   items-center gap-6  border-b border-[#DCEAD9] sm:gap-8 ${className}`}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              disabled={tab.disabled}
              onClick={() => !tab.disabled && onChange(tab.id)}
              className={`group relative -mb-px inline-flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 py-3.5 text-sm font-medium transition-colors focus:outline-none ${
                tab.disabled
                  ? "cursor-not-allowed border-transparent text-[#143625]/35"
                  : isActive
                    ? "border-[#00652c] font-semibold text-[#00652c]"
                    : "border-transparent text-[#143625]/70 hover:text-[#143625]"
              }`}
            >
              {tab.icon && (
                <span
                  className={`inline-flex items-center transition-colors ${
                    isActive
                      ? "text-[#00652c]"
                      : "text-[#143625]/55 group-hover:text-[#143625]/85"
                  }`}
                >
                  {tab.icon}
                </span>
              )}

              <span>{tab.label}</span>

              {tab.badge !== undefined && (
                <span
                  className={`inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums ${
                    isActive
                      ? "bg-[#00652c] text-white"
                      : "bg-[#E6F0E8] text-[#143625]/75"
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {renderPanel && currentTab?.child !== undefined && (
        <div
          role="tabpanel"
          className={`pt-5 text-sm leading-relaxed text-[#143625]/85 ${panelClassName}`}
        >
          {currentTab.child}
        </div>
      )}
    </div>
  );
}
