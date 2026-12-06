// ============================================================
// src/pages/ProfilePage/index.tsx
// Public entry point for the Profile page.
// Owns the edit modal state and delegates data to useProfile.
// ============================================================

import { useState } from "react";

import { Button } from "../../components/common/Button";
import { useProfile } from "./hooks/useProfile";
import { AccountCard } from "./sections/AccountCard";
import { ContactCard } from "./sections/ContactCard";
import { EditProfileModal } from "./sections/EditProfileModal";
import { PageHeader } from "./sections/PageHeader";
import { ProfileCard } from "./sections/ProfileCard";
import type { UpdateProfileInput } from "./types";

export function ProfilePage() {
  const {
    profile,
    isLoading,
    isError,
    refetch,
    updateProfile,
    isUpdating,
    updateError,
  } = useProfile();

  const [editOpen, setEditOpen] = useState(false);

  const handleSave = async (input: UpdateProfileInput) => {
    try {
      await updateProfile(input).unwrap();
      setEditOpen(false);
    } catch {
      // Error surfaces through `updateError` inside the modal.
    }
  };

  /* ---------- Loading ---------- */
  if (isLoading || (!profile && !isError)) {
    return <ProfileSkeleton />;
  }

  /* ---------- Error ---------- */
  if (isError || !profile) {
    return (
      <div className="shell py-20">
        <div className="mx-auto max-w-md rounded-2xl border border-rose-200 bg-rose-50/40 p-8 text-center">
          <h1 className="text-lg font-bold text-slate-900">
            Couldn't load your profile
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Something went wrong while fetching your account details.
          </p>
          <Button
            variant="primary"
            onClick={() => refetch()}
            className="mt-6 px-5 py-2.5 text-sm"
          >
            Try again
          </Button>
        </div>
      </div>
    );
  }

  /* ---------- Ready ---------- */
  const displayName = profile.firstName
    ? profile.firstName
    : profile.email?.split("@")[0] ?? "";

  return (
    <div>
      <PageHeader displayName={displayName} />

      <div className="shell pb-20 pt-8 sm:pt-10">
        <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          <ProfileCard profile={profile} onEdit={() => setEditOpen(true)} />

          <div className="space-y-6">
            <ContactCard profile={profile} />
            <AccountCard profile={profile} />
          </div>
        </div>
      </div>

      <EditProfileModal
        open={editOpen}
        profile={profile}
        isSaving={isUpdating}
        saveError={updateError}
        onClose={() => setEditOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}

/* ---------- Skeleton ---------- */

function ProfileSkeleton() {
  return (
    <div>
      <div className="h-48 w-full animate-pulse bg-[#0056D2]/90 sm:h-56" />
      <div className="shell pb-20 pt-8 sm:pt-10">
        <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-col items-center gap-4 border-b border-slate-100 px-6 pb-6 pt-8">
              <div className="h-28 w-28 rounded-full bg-slate-100" />
              <div className="h-4 w-32 rounded-full bg-slate-100" />
              <div className="h-3 w-24 rounded-full bg-slate-100" />
              <div className="h-6 w-24 rounded-full bg-slate-100" />
            </div>
            <div className="space-y-3 p-6">
              <div className="h-3 w-full rounded-full bg-slate-100" />
              <div className="h-3 w-full rounded-full bg-slate-100" />
              <div className="h-3 w-full rounded-full bg-slate-100" />
              <div className="h-11 w-full rounded-lg bg-slate-100" />
            </div>
          </div>

          <div className="space-y-6">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div className="mb-4 h-4 w-40 rounded-full bg-slate-100" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="h-16 rounded-xl bg-slate-100" />
                  <div className="h-16 rounded-xl bg-slate-100" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}