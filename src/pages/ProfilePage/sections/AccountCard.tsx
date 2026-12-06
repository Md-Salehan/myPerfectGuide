// ============================================================
// src/pages/ProfilePage/sections/AccountCard.tsx
// Account status, KYC and identity numbers.
// ============================================================

import type { ProfileResponse } from "../types";

/* ---------- Mask helpers ---------- */

const maskAadhaar = (value: string | null) => {
  if (!value) return "—";
  const digits = value.replace(/\s+/g, "");
  if (digits.length < 4) return digits;
  return `XXXX XXXX ${digits.slice(-4)}`;
};

const maskPan = (value: string | null) => {
  if (!value) return "—";
  if (value.length < 4) return value;
  return `${value.slice(0, 2)}XXX${value.slice(-3)}`;
};

/* ---------- KYC pill ---------- */

const KYC_STYLE: Record<
  ProfileResponse["kycStatus"],
  { label: string; className: string; dot: string }
> = {
  PENDING: {
    label: "Pending review",
    className: "bg-amber-50 text-amber-700 ring-amber-200",
    dot: "bg-amber-500",
  },
  VERIFIED: {
    label: "Verified",
    className: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    dot: "bg-emerald-500",
  },
  REJECTED: {
    label: "Rejected",
    className: "bg-rose-50 text-rose-700 ring-rose-200",
    dot: "bg-rose-500",
  },
};

/* ---------- Component ---------- */

interface AccountCardProps {
  profile: ProfileResponse;
}

export function AccountCard({ profile }: AccountCardProps) {
  const kyc = KYC_STYLE[profile?.kycStatus];
  const accountLabel = "Student";

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <header className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-bold tracking-tight text-slate-900">
            Account &amp; identity
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Your role, account status and KYC information.
          </p>
        </div>
        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ring-1 ring-inset ${kyc?.className}`}
        >
          <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${kyc?.dot}`} />
          KYC {kyc?.label}
        </span>
      </header>

      <dl className="grid gap-3 sm:grid-cols-2">
        <Field label="Account type" value={accountLabel} />
        <Field label="Account status" value={profile?.account?.status} />
        <Field label="PAN" value={maskPan(profile?.panNumber)} mono />
        <Field label="Aadhaar" value={maskAadhaar(profile?.aadhaarNumber)} mono />
      </dl>
    </section>
  );
}

function Field({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3">
      <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400">
        {label}
      </dt>
      <dd
        className={`mt-1 text-sm font-medium text-slate-900 ${
          mono ? "font-mono tracking-wide" : ""
        }`}
      >
        {value}
      </dd>
    </div>
  );
}