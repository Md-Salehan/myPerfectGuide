// ============================================================
// src/pages/ProfilePage/sections/ProfileCard.tsx
// Left card: avatar, display name, contact, account status,
// KYC chip and an Edit button.
// ============================================================

import { Button } from "../../../components/common/Button";
import type { ProfileResponse } from "../types";

/* ---------- Helpers ---------- */

function initials(first?: string | null, last?: string | null) {
    const f = (first ?? "").trim();
    const l = (last ?? "").trim();
    if (!f && !l) return "U";
    return ((f[0] ?? "") + (l[0] ?? "")).toUpperCase();
}

const KYC_CHIP: Record<
    ProfileResponse["kycStatus"],
    { label: string; className: string; dot: string }
> = {
    PENDING: {
        label: "KYC pending",
        className: "bg-amber-50 text-amber-700 ring-amber-200",
        dot: "bg-amber-500",
    },
    VERIFIED: {
        label: "KYC verified",
        className: "bg-emerald-50 text-emerald-700 ring-emerald-200",
        dot: "bg-emerald-500",
    },
    REJECTED: {
        label: "KYC rejected",
        className: "bg-rose-50 text-rose-700 ring-rose-200",
        dot: "bg-rose-500",
    },
};

function formatDate(iso: string | null) {
    if (!iso) return "—";
    return new Date(iso).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

/* ---------- Component ---------- */

interface ProfileCardProps {
    profile: ProfileResponse;
    onEdit: () => void;
}

export function ProfileCard({ profile, onEdit }: ProfileCardProps) {
    const fullName =
        [profile?.firstName, profile?.lastName].filter(Boolean).join(" ") || "Unnamed";
    const kyc = KYC_CHIP[profile?.kycStatus];

    return (
        <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            {/* Avatar */}
            <div className="flex flex-col items-center gap-4 border-b border-slate-100 px-6 pb-6 pt-8">
                <div className="relative">
                    {profile?.profileImage ? (
                        <img
                            src={profile?.profileImage}
                            alt={fullName}
                            className="h-28 w-28 rounded-full object-cover ring-4 ring-white shadow-md"
                        />
                    ) : (
                        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-slate-900 text-3xl font-bold text-white ring-4 ring-white shadow-md">
                            {initials(profile?.firstName, profile?.lastName)}
                        </div>
                    )}
                </div>

                <div className="text-center">
                    <h2 className="text-lg font-bold tracking-tight text-slate-900">
                        {fullName}
                    </h2>
                    <p className="mt-0.5 text-sm text-slate-500">
                        {`Student · ${profile?.account?.status}`}
                    </p>
                </div>

                <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ring-1 ring-inset ${kyc?.className}`}
                >
                    <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${kyc?.dot}`} />
                    {kyc?.label}
                </span>
            </div>

            {/* Meta list */}
            <dl className="divide-y divide-slate-100 px-6">
                <MetaRow label="Member since" value={formatDate(profile?.createdAt)} />
                <MetaRow
                    label="Date of birth"
                    value={profile?.dateOfBirth ? formatDate(profile?.dateOfBirth) : "—"}
                />
                <MetaRow
                    label="Gender"
                    value={
                        profile?.gender
                            ? profile?.gender.replace(/_/g, " ").toLowerCase()
                            : "—"
                    }
                    capitalize
                />
                <MetaRow
                    label="Location"
                    value={
                        [profile?.city, profile?.state, profile?.country]
                            .filter(Boolean)
                            .join(", ") || "—"
                    }
                />
            </dl>

            <div className="px-6 pb-6 pt-4">
                <Button
                    variant="primary"
                    onClick={onEdit}
                    className="h-11 w-full rounded-lg text-sm"
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mr-1.5 h-4 w-4"
                    >
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                    </svg>
                    Edit profile
                </Button>
            </div>
        </aside>
    );
}

function MetaRow({
    label,
    value,
    capitalize = false,
}: {
    label: string;
    value: string;
    capitalize?: boolean;
}) {
    return (
        <div className="flex items-center justify-between gap-4 py-3">
            <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-400">
                {label}
            </dt>
            <dd
                className={`text-right text-sm font-medium text-slate-800 ${capitalize ? "capitalize" : ""
                    }`}
            >
                {value}
            </dd>
        </div>
    );
}