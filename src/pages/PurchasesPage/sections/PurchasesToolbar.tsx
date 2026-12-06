// ============================================================
// src/pages/PurchasesPage/sections/PurchasesToolbar.tsx
// Sort dropdown, search, layout toggle and "New" button.
// Mirrors the toolbar in the design inspiration.
// ============================================================

import { useId, type ChangeEvent } from "react";

import { Button } from "../../../components/common/Button";
import type {
  PurchaseSort,
  PurchaseSortOption,
  PurchaseView,
} from "../types";

const SORT_OPTIONS: PurchaseSortOption[] = [
  { value: "newest", label: "All" },
  { value: "oldest", label: "Oldest" },
  { value: "price-desc", label: "Price: high" },
  { value: "price-asc", label: "Price: low" },
];

interface PurchasesToolbarProps {
  sort: PurchaseSort;
  onSortChange: (next: PurchaseSort) => void;
  query: string;
  onQueryChange: (next: string) => void;
  view: PurchaseView;
  onViewChange: (next: PurchaseView) => void;
  onBrowse: () => void;
}

export function PurchasesToolbar({
  sort,
  onSortChange,
  query,
  onQueryChange,
  view,
  onViewChange,
  onBrowse,
}: PurchasesToolbarProps) {
  const selectId = useId();

  const handleSort = (event: ChangeEvent<HTMLSelectElement>) => {
    const match = SORT_OPTIONS.find((o) => o.value === event.target.value);
    if (match) onSortChange(match.value);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      {/* Left: sort + search */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative inline-flex items-center">
          <label htmlFor={selectId} className="sr-only">
            Sort purchases
          </label>
          <select
            id={selectId}
            value={sort}
            onChange={handleSort}
            className="h-10 cursor-pointer appearance-none rounded-full bg-white pl-4 pr-10 text-sm font-medium text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200 transition hover:ring-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute right-3 h-4 w-4 text-slate-400"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>

        <div className="relative">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search purchases"
            aria-label="Search purchases"
            className="h-10 w-56 rounded-full border-0 bg-white pl-9 pr-3 text-sm text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.06)] ring-1 ring-slate-200 transition placeholder:text-slate-400 hover:ring-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 [&::-webkit-search-cancel-button]:appearance-none"
          />
        </div>
      </div>

      {/* Right: view toggle + New */}
      <div className="flex items-center gap-2">
        <div
          role="group"
          aria-label="Layout"
          className="hidden items-center rounded-lg bg-slate-100 p-1 sm:flex"
        >
          <ViewButton
            active={view === "list"}
            onClick={() => onViewChange("list")}
            label="List view"
          >
            <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />
          </ViewButton>
          <ViewButton
            active={view === "grid"}
            onClick={() => onViewChange("grid")}
            label="Grid view"
          >
            <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
          </ViewButton>
        </div>

        <Button
          variant="primary"
          onClick={onBrowse}
          className="h-10 rounded-lg px-4 text-sm"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-1.5 h-4 w-4"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          New
        </Button>
      </div>
    </div>
  );
}

function ViewButton({
  active,
  onClick,
  label,
  children,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      className={[
        "flex h-8 w-9 items-center justify-center rounded-md transition",
        active
          ? "bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]"
          : "text-slate-400 hover:text-slate-700",
      ].join(" ")}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        {children}
      </svg>
    </button>
  );
}