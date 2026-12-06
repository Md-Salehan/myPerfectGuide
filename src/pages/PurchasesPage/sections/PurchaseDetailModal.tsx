// ============================================================
// src/pages/PurchasesPage/sections/PurchaseDetailModal.tsx
// Detail view for a single purchase — invoice, enrollment,
// plan and status. Reuses the shared Modal.
// ============================================================

import { Modal } from "../../../components/common/Modal";
import type { Purchase } from "../types";

interface PurchaseDetailModalProps {
  purchase: Purchase | null;
  onClose: () => void;
  onContinue: (purchase: Purchase) => void;
  onDownloadInvoice: (purchase: Purchase) => void;
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const PLAN_LABEL: Record<string, string> = {
  ONE_YEAR: "1 Year access",
  THREE_YEAR: "3 Years access",
  LIFETIME: "Lifetime access",
};

const formatDate = (iso: string | null | undefined) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export function PurchaseDetailModal({
  purchase,
  onClose,
  onContinue,
  onDownloadInvoice,
}: PurchaseDetailModalProps) {
  const open = purchase !== null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={purchase?.course.title ?? "Purchase details"}
      description={
        purchase
          ? `Purchased on ${formatDate(purchase.createdAt)}`
          : undefined
      }
      maxWidthClass="max-w-xl"
    >
      {purchase && (
        <div className="space-y-5">
          {/* Plan + price */}
          <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                Plan
              </p>
              <p className="mt-0.5 text-sm font-semibold text-slate-900">
                {purchase.planType
                  ? PLAN_LABEL[purchase.planType] ?? purchase.planType
                  : "—"}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                Paid
              </p>
              <p className="mt-0.5 text-lg font-bold tabular-nums text-slate-900">
                {inr.format(purchase.totalAmount)}
              </p>
            </div>
          </div>

          {/* Meta grid */}
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                Order status
              </dt>
              <dd className="mt-1 font-medium text-slate-900">{purchase.status}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                Access
              </dt>
              <dd className="mt-1 font-medium text-slate-900">
                {purchase.enrollment?.status ?? "—"}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                Access expires
              </dt>
              <dd className="mt-1 font-medium text-slate-900">
                {formatDate(purchase.enrollment?.expiresAt)}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                Invoice
              </dt>
              <dd className="mt-1 font-mono text-[13px] text-slate-700">
                {purchase.invoice?.invoiceNumber ?? "—"}
              </dd>
            </div>
          </dl>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={() => onDownloadInvoice(purchase)}
              disabled={!purchase.invoice}
              className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Download invoice
            </button>
            <button
              type="button"
              onClick={() => onContinue(purchase)}
              className="flex-1 rounded-lg bg-[#0056D2] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#004bb8]"
            >
              Continue learning
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}