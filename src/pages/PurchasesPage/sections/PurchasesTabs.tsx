// ============================================================
// src/pages/PurchasesPage/sections/PurchasesTabs.tsx
// Tab bar for My Course / Bundle Course.
// Underline style matches the design inspiration.
// ============================================================

import type { PurchasesTab } from "../types";

interface PurchasesTabsProps {
  value: PurchasesTab;
  onChange: (next: PurchasesTab) => void;
  myCount: number;
  bundleCount: number;
}

export function PurchasesTabs({
  value,
  onChange,
  myCount,
  bundleCount,
}: PurchasesTabsProps) {
  const tabs: Array<{ id: PurchasesTab; label: string; count: number }> = [
    { id: "my-courses", label: "My Course", count: myCount },
    { id: "bundles", label: "Bundle Course", count: bundleCount },
  ];

  return (
    <div
      role="tablist"
      aria-label="Purchase categories"
      className="flex items-center gap-6 border-b border-slate-200"
    >
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={[
              "relative -mb-px flex items-center gap-2 pb-3 pt-2 text-sm font-semibold transition-colors",
              active
                ? "text-slate-900"
                : "text-slate-500 hover:text-slate-800",
            ].join(" ")}
          >
            {tab.label}
            <span
              className={[
                "rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
                active
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-500",
              ].join(" ")}
            >
              {tab.count}
            </span>
            {active && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-slate-900"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}