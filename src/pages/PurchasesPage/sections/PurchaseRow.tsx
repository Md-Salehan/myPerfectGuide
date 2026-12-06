// ============================================================
// src/pages/PurchasesPage/sections/PurchaseRow.tsx
// A single purchase row (desktop table) plus its mobile card.
// Clicking opens the detail modal.
// ============================================================

import type { Purchase } from "../types";

/* ---------- Format helpers (local, small) ---------- */

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const PLAN_LABEL: Record<string, string> = {
  ONE_YEAR: "1 Year",
  THREE_YEAR: "3 Years",
  LIFETIME: "Lifetime",
};

const formatDuration = (purchase: Purchase) => {
  if (purchase.planType === "LIFETIME") return "Lifetime";
  if (purchase.planDurationDays == null) return "—";
  const years = purchase.planDurationDays / 365;
  if (Number.isInteger(years) && years > 0)
    return `${years} ${years === 1 ? "yr" : "yrs"}`;
  return `${purchase.planDurationDays} days`;
};

const formatCreated = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

/* ---------- Enrollment status chip ---------- */

function StatusChip({ status }: { status: "ACTIVE" | "EXPIRED" | "CANCELLED" | string }) {
  const map: Record<string, { label: string; className: string; dot: string }> = {
    ACTIVE: {
      label: "Active",
      className: "bg-emerald-50 text-emerald-700 ring-emerald-200",
      dot: "bg-emerald-500",
    },
    EXPIRED: {
      label: "Expired",
      className: "bg-slate-100 text-slate-600 ring-slate-200",
      dot: "bg-slate-400",
    },
    CANCELLED: {
      label: "Cancelled",
      className: "bg-rose-50 text-rose-700 ring-rose-200",
      dot: "bg-rose-500",
    },
  };
  const s = map[status] ?? map.EXPIRED;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${s.className}`}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

/* ---------- Thumbnail with graceful fallback ---------- */

function Thumb({ src, title }: { src: string | null; title: string }) {
  const resolved = src
    ? src.startsWith("http") || src.startsWith("/images")
      ? src
      : `${import.meta.env.BASE_URL}${src.replace(/^\//, "")}`
    : null;
  return (
    <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-100">
      {resolved ? (
        <img
          src={resolved}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          {title.slice(0, 2)}
        </div>
      )}
    </div>
  );
}

/* ---------- Props ---------- */

interface PurchaseRowProps {
  purchase: Purchase;
  onOpen: (purchase: Purchase) => void;
}

/* ---------- Desktop row ---------- */

export function PurchaseRow({ purchase, onOpen }: PurchaseRowProps) {
  const enrollmentStatus = purchase.enrollment?.status ?? "EXPIRED";

  return (
    <tr
      onClick={() => onOpen(purchase)}
      className="group cursor-pointer border-b border-slate-100 transition-colors last:border-0 hover:bg-slate-50/70"
    >
      <td className="py-5 pl-6 pr-4">
        <div className="flex items-start gap-4">
          <Thumb src={purchase.course.thumbnail} title={purchase.course.title} />
          <div className="min-w-0">
            <p className="line-clamp-2 text-[15px] font-semibold leading-snug text-slate-900">
              {purchase.course.title}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Purchased {formatCreated(purchase.createdAt)}
              {purchase.invoice && (
                <>
                  {" · "}
                  <span className="font-mono text-[11px] text-slate-400">
                    {purchase.invoice.invoiceNumber}
                  </span>
                </>
              )}
            </p>
            <div className="mt-2">
              <StatusChip status={enrollmentStatus} />
            </div>
          </div>
        </div>
      </td>
      <td className="hidden px-4 py-5 text-sm text-slate-600 md:table-cell">
        {formatDuration(purchase)}
      </td>
      <td className="hidden px-4 py-5 text-sm font-semibold tabular-nums text-slate-900 md:table-cell">
        {inr.format(purchase.totalAmount)}
      </td>
      <td className="hidden px-4 py-5 md:table-cell">
        <PlanBadge planType={purchase.planType} />
      </td>
      <td className="py-5 pl-4 pr-6 text-right">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ml-auto h-4 w-4 text-slate-300 transition-colors group-hover:text-slate-500"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </td>
    </tr>
  );
}

function PlanBadge({ planType }: { planType: string | null }) {
  const label = planType ? PLAN_LABEL[planType] ?? planType : "—";
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5 text-blue-500"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18" />
      </svg>
      {label}
    </span>
  );
}

/* ---------- Mobile / grid card ---------- */

export function PurchaseCard({ purchase, onOpen }: PurchaseRowProps) {
  const enrollmentStatus = purchase.enrollment?.status ?? "EXPIRED";

  return (
    <button
      type="button"
      onClick={() => onOpen(purchase)}
      className="group flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_8px_24px_-12px_rgba(15,23,42,0.15)]"
    >
      <div className="aspect-[16/9] w-full bg-slate-100">
        <img
          src={
            purchase.course.thumbnail?.startsWith("/images")
              ? purchase.course.thumbnail
              : `${import.meta.env.BASE_URL}${(purchase.course.thumbnail ?? "").replace(/^\//, "")}`
          }
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-slate-900">
            {purchase.course.title}
          </h3>
          <StatusChip status={enrollmentStatus} />
        </div>
        <p className="text-xs text-slate-500">
          Purchased {formatCreated(purchase.createdAt)}
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <PlanBadge planType={purchase.planType} />
          <span className="text-sm font-semibold tabular-nums text-slate-900">
            {inr.format(purchase.totalAmount)}
          </span>
        </div>
      </div>
    </button>
  );
}