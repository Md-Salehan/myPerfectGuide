// ============================================================
// src/pages/PurchasesPage/index.tsx
// Public entry point for the Purchase page.
// Owns all UI state (tab, sort, search, layout). The hook
// only supplies data + loading/error/retry.
// Renders inside MainLayout's <Outlet /> — no chrome here.
// ============================================================

import { useCallback, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { ROUTES } from "../../routes/paths";

import { usePurchases } from "./hooks/usePurchases";
import { PageHeader } from "./sections/PageHeader";
import { PurchaseDetailModal } from "./sections/PurchaseDetailModal";
import { PurchaseList } from "./sections/PurchaseList";
import { PurchasesTabs } from "./sections/PurchasesTabs";
import { PurchasesToolbar } from "./sections/PurchasesToolbar";
import type {
  Purchase,
  PurchasesTab,
  PurchaseSort,
  PurchaseView,
} from "./types";

/* ---------- Sorters (page-local, not the hook's job) ---------- */

const SORTERS: Record<PurchaseSort, (a: Purchase, b: Purchase) => number> = {
  newest: (a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  oldest: (a, b) =>
    new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  "price-desc": (a, b) => b.totalAmount - a.totalAmount,
  "price-asc": (a, b) => a.totalAmount - b.totalAmount,
};

export function PurchasesPage() {
  const navigate = useNavigate();

  /* ---------- Data ---------- */
  const { purchases, isLoading, isError, refetch } = usePurchases();

  /* ---------- View state (owned here, not in the hook) ---------- */
  const [tab, setTab] = useState<PurchasesTab>("my-courses");
  const [sort, setSort] = useState<PurchaseSort>("newest");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<PurchaseView>("list");

  /* ---------- Modal ---------- */
  const [activePurchase, setActivePurchase] = useState<Purchase | null>(null);

  /* ---------- Derived lists ---------- */

  // This endpoint only returns single-course orders today, so the
  // bundles tab is honest and empty until a bundle endpoint exists.
  const myCourses = useMemo(
    () => purchases?.filter((p) => p.status === "PAID"),
    [purchases],
  );
  const bundles = useMemo<Purchase[]>(() => [], []);

  const activeList = tab === "my-courses" ? myCourses : bundles;

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return activeList;
    return activeList.filter(
      (p) =>
        p.course.title.toLowerCase().includes(needle) ||
        p.invoice?.invoiceNumber.toLowerCase().includes(needle),
    );
  }, [activeList, query]);

  const results = useMemo(
    () => [...filtered].sort(SORTERS[sort]),
    [filtered, sort],
  );

  const activeCount = useMemo(
    () => myCourses.filter((p) => p.enrollment?.status === "ACTIVE").length,
    [myCourses],
  );

  /* ---------- Handlers ---------- */

  const resetFilters = useCallback(() => {
    setQuery("");
    setSort("newest");
  }, []);

  const browseCourses = useCallback(
    () => navigate(import.meta.env.BASE_URL + ROUTES.ALL_COURSES),
    [navigate],
  );

  const handleContinue = useCallback(
    (purchase: Purchase) => {
      setActivePurchase(null);
      // Land on the course detail page; it owns the "resume lesson"
      // link because it knows the last-watched state.
      navigate(
        `${import.meta.env.BASE_URL}${ROUTES.ALL_COURSES}/${purchase.course.slug}`,
      );
    },
    [navigate],
  );

  const handleDownloadInvoice = useCallback((purchase: Purchase) => {
    // Invoice download endpoint isn't wired up yet; log for now.
    // eslint-disable-next-line no-console
    console.log("download invoice", purchase.invoice?.id);
  }, []);

  /* ---------- Render ---------- */

  return (
    <div>
      <PageHeader totalCount={myCourses.length} activeCount={activeCount} />

      <div className="shell pb-20 pt-8 sm:pt-10">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <PurchasesTabs
            value={tab}
            onChange={setTab}
            myCount={myCourses.length}
            bundleCount={bundles.length}
          />
        </div>

        <div className="mb-5">
          <PurchasesToolbar
            sort={sort}
            onSortChange={setSort}
            query={query}
            onQueryChange={setQuery}
            view={view}
            onViewChange={setView}
            onBrowse={browseCourses}
          />
        </div>

        <PurchaseList
          results={results}
          totalCount={activeList.length}
          isLoading={isLoading || !purchases.length}
          isError={isError}
          onRetry={refetch}
          view={view}
          hasQuery={query.trim().length > 0}
          onOpen={setActivePurchase}
          onBrowse={browseCourses}
          onClear={resetFilters}
        />
      </div>

      <PurchaseDetailModal
        purchase={activePurchase}
        onClose={() => setActivePurchase(null)}
        onContinue={handleContinue}
        onDownloadInvoice={handleDownloadInvoice}
      />
    </div>
  );
}