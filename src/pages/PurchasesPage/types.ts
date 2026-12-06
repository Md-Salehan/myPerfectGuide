// ============================================================
// src/pages/PurchasesPage/types.ts
// Purchase page types. The API is the source of truth — we
// re-export the DTO from checkoutApi so the page never drifts.
// ============================================================

import type { MyPurchasesResult } from "../../services/checkoutApi";

/* Alias the API DTO as `Purchase`. If the backend adds a field
   to /checkout/purchases, it flows straight through this page. */
export type Purchase = MyPurchasesResult;

export type PurchaseStatus = Purchase["status"];
export type AccessPlan = NonNullable<Purchase["planType"]>;

/* ---------- Tabs ---------- */

export type PurchasesTab = "my-courses" | "bundles";

/* ---------- Sorting ---------- */

export type PurchaseSort =
  | "newest"
  | "oldest"
  | "price-desc"
  | "price-asc";

export interface PurchaseSortOption {
  value: PurchaseSort;
  label: string;
}

/* ---------- Layout ---------- */

export type PurchaseView = "list" | "grid";