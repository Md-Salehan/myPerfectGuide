// ============================================================
// src/pages/PurchasesPage/sections/PurchaseList.tsx
// Results area: header row + table (desktop), cards (mobile/grid),
// loading skeletons, error state and an empty state.
// ============================================================

import { Button } from "../../../components/common/Button";
import type { Purchase, PurchaseView } from "../types";
import { PurchaseCard, PurchaseRow } from "./PurchaseRow";

interface PurchaseListProps {
  results: Purchase[];
  totalCount: number;
  isLoading: boolean;
  isError?: boolean;
  onRetry?: () => void;
  view: PurchaseView;
  hasQuery: boolean;
  onOpen: (purchase: Purchase) => void;
  onBrowse: () => void;
  onClear: () => void;
}

/* ---------- Skeleton ---------- */

function SkeletonRow() {
  return (
    <tr className="border-b border-slate-100 last:border-0">
      <td className="py-5 pl-6 pr-4">
        <div className="flex animate-pulse items-start gap-4">
          <div className="h-16 w-24 shrink-0 rounded-lg bg-slate-100" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-2/3 rounded-full bg-slate-100" />
            <div className="h-3 w-1/2 rounded-full bg-slate-100" />
            <div className="h-5 w-16 rounded-full bg-slate-100" />
          </div>
        </div>
      </td>
      <td className="hidden px-4 py-5 md:table-cell">
        <div className="h-3 w-14 animate-pulse rounded-full bg-slate-100" />
      </td>
      <td className="hidden px-4 py-5 md:table-cell">
        <div className="h-3 w-16 animate-pulse rounded-full bg-slate-100" />
      </td>
      <td className="hidden px-4 py-5 md:table-cell">
        <div className="h-3 w-16 animate-pulse rounded-full bg-slate-100" />
      </td>
      <td className="py-5 pl-4 pr-6" />
    </tr>
  );
}

/* ---------- Error ---------- */

function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-rose-200 bg-rose-50/40 px-6 py-16 text-center sm:py-20">
      <span
        aria-hidden="true"
        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-rose-500 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.1)] ring-1 ring-rose-200"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-7 w-7"
        >
          <path d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        </svg>
      </span>
      <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-500">
        Couldn't load purchases
      </p>
      <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
        Something went wrong
      </h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
        We couldn't fetch your purchase history. Check your connection and try
        again.
      </p>
      {onRetry && (
        <Button
          variant="primary"
          onClick={onRetry}
          className="mt-6 px-5 py-2.5 text-sm"
        >
          Try again
        </Button>
      )}
    </div>
  );
}

/* ---------- Empty ---------- */

function EmptyState({
  hasQuery,
  onBrowse,
  onClear,
}: {
  hasQuery: boolean;
  onBrowse: () => void;
  onClear: () => void;
}) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-slate-200 bg-gradient-to-b from-slate-50/80 to-white px-6 py-16 text-center sm:py-20">
      <span
        aria-hidden="true"
        className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-slate-400 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.1)] ring-1 ring-slate-200/80"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-7 w-7"
        >
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <path d="M3 6h18" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      </span>
      <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
        {hasQuery ? "No matches" : "Nothing here yet"}
      </p>
      <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
        {hasQuery ? "No purchases match that search" : "No purchases yet"}
      </h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
        {hasQuery
          ? "Try a different course title or invoice number."
          : "When you buy a course, it will appear here with its invoice and access details."}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {hasQuery && (
          <Button
            variant="outline"
            onClick={onClear}
            className="px-5 py-2.5 text-sm"
          >
            Clear search
          </Button>
        )}
        <Button
          variant="primary"
          onClick={onBrowse}
          className="px-5 py-2.5 text-sm"
        >
          Browse courses
        </Button>
      </div>
    </div>
  );
}

/* ---------- Component ---------- */

export function PurchaseList({
  results,
  totalCount,
  isLoading,
  isError = false,
  onRetry,
  view,
  hasQuery,
  onOpen,
  onBrowse,
  onClear,
}: PurchaseListProps) {
  if (isError) {
    return <ErrorState onRetry={onRetry} />;
  }

  if (isLoading) {
    if (view === "grid") {
      return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <div className="aspect-[16/9] bg-slate-100" />
              <div className="space-y-3 p-4">
                <div className="h-4 w-2/3 rounded-full bg-slate-100" />
                <div className="h-3 w-1/2 rounded-full bg-slate-100" />
                <div className="h-4 w-20 rounded-full bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      );
    }
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <table className="w-full">
          <tbody>
            {Array.from({ length: 3 }).map((_, i) => (
              <SkeletonRow key={i} />
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <EmptyState hasQuery={hasQuery} onBrowse={onBrowse} onClear={onClear} />
    );
  }

  if (view === "grid") {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((p) => (
          <PurchaseCard key={p.id} purchase={p} onOpen={onOpen} />
        ))}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <table className="w-full">
        <thead className="border-b border-slate-200 bg-slate-50/70">
          <tr>
            <th
              scope="col"
              className="py-3 pl-6 pr-4 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500"
            >
              Course
            </th>
            <th
              scope="col"
              className="hidden px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 md:table-cell"
            >
              Duration
            </th>
            <th
              scope="col"
              className="hidden px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 md:table-cell"
            >
              Price
            </th>
            <th
              scope="col"
              className="hidden px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 md:table-cell"
            >
              Plan
            </th>
            <th
              scope="col"
              className="w-12 py-3 pl-4 pr-6"
              aria-label="Actions"
            />
          </tr>
        </thead>
        <tbody>
          {results.map((p) => (
            <PurchaseRow key={p.id} purchase={p} onOpen={onOpen} />
          ))}
        </tbody>
      </table>
      <div className="border-t border-slate-100 px-6 py-3 text-xs text-slate-500">
        Showing{" "}
        <span className="font-semibold tabular-nums text-slate-900">
          {results.length}
        </span>{" "}
        of{" "}
        <span className="font-semibold tabular-nums text-slate-900">
          {totalCount}
        </span>{" "}
        {totalCount === 1 ? "purchase" : "purchases"}
      </div>
    </div>
  );
}