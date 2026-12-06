// ============================================================
// src/pages/ProfilePage/sections/ContactCard.tsx
// Email + phone — read-only with a lock. Changes flow through
// OTP verification, so they are not editable here.
// ============================================================

import type { ProfileResponse } from "../types";

interface ContactCardProps {
  profile: ProfileResponse;
}

export function ContactCard({ profile }: ContactCardProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <header className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-bold tracking-tight text-slate-900">
            Contact information
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Email and phone changes require OTP verification.
          </p>
        </div>
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-400 ring-1 ring-slate-200"
          title="Read-only"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <rect x="3" y="11" width="18" height="10" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </span>
      </header>

      <dl className="grid gap-3 sm:grid-cols-2">
        <ReadOnlyField
          label="Email address"
          value={profile?.email ?? "Not set"}
          verified={profile?.emailVerified}
          icon={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          }
        />
        <ReadOnlyField
          label="Phone number"
          value={profile?.phone ?? "Not set"}
          verified={profile?.phoneVerified}
          icon={
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.71 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.71A2 2 0 0 1 22 16.92Z" />
            </svg>
          }
        />
      </dl>
    </section>
  );
}

function ReadOnlyField({
  label,
  value,
  verified,
  icon,
}: {
  label: string;
  value: string;
  verified: boolean;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3">
      <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-400">
        {label}
      </dt>
      <dd className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-900">
        <span className="text-slate-400">{icon}</span>
        <span className="truncate">{value}</span>
        {verified ? (
          <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-2.5 w-2.5"
            >
              <path d="m5 12 5 5L20 7" />
            </svg>
            Verified
          </span>
        ) : (
          <span className="ml-auto shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500 ring-1 ring-inset ring-slate-200">
            Unverified
          </span>
        )}
      </dd>
    </div>
  );
}