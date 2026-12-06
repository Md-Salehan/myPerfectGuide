// ============================================================
// src/pages/PurchasesPage/hooks/usePurchases.ts
// Data hook only. Fetches the user's purchases and exposes
// loading / error / retry. All UI state (tab, sort, search,
// view) lives in the page component.
// ============================================================

import { useMemo } from "react";

import { useGetMyPurchasesQuery } from "../../../services/checkoutApi";
import type { Purchase } from "../types";
import { useAuth } from "../../../features/auth/useAuth";

export function usePurchases() {
    // Pass no filters: fetch the full history and let the page
    // slice it. If the list grows we can push `paymentStatus`
    // down to the server without touching call sites.
    const authState = useAuth();
    const isAuthed = authState.status === "authenticated";
    console.log(isAuthed, "isAuthed")

    const { data, isLoading, isFetching, isError, refetch } =
        useGetMyPurchasesQuery({}, {
            skip: !isAuthed,
        });

    // Stable array identity even if the API returns a fresh `[]`.
    const purchases = useMemo<Purchase[]>(() => data ?? [], [data]);

    return {
        purchases,
        // Only block the UI on the first load. `isFetching` also
        // fires on revalidation; don't flash the skeleton on those.
        isLoading: isLoading || (isFetching && purchases.length === 0),
        isError,
        refetch,
    };
}