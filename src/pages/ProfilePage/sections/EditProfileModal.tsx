// ============================================================
// src/pages/ProfilePage/sections/EditProfileModal.tsx
// Editable fields only — email/phone are excluded on purpose
// because changes there require OTP verification flows.
// ============================================================

import { useEffect, useState, type FormEvent } from "react";

import { Button } from "../../../components/common/Button";
import { Modal } from "../../../components/common/Modal";
import type {
  ProfileResponse,
  ProfileFormState,
  UpdateProfileInput,
} from "../types";

const GENDER_OPTIONS = [
  { value: "", label: "Prefer not to say" },
  { value: "MALE", label: "Male" },
  { value: "FEMALE", label: "Female" },
  { value: "OTHER", label: "Other" },
];

const toForm = (profile: ProfileResponse): ProfileFormState => ({
  firstName: profile?.firstName ?? "",
  lastName: profile?.lastName ?? "",
  dateOfBirth: profile?.dateOfBirth ?? "",
  gender: profile?.gender ?? "",
  address: profile?.address ?? "",
  city: profile?.city ?? "",
  state: profile?.state ?? "",
  postalCode: profile?.postalCode ?? "",
  country: profile?.country ?? "",
});

/* Trim, drop empties, coerce date to Date|null. */
const toInput = (form: ProfileFormState): UpdateProfileInput => {
  const clean = (s: string) => (s.trim() ? s.trim() : null);
  return {
    firstName: form.firstName.trim() || undefined,
    lastName: form.lastName.trim() || undefined,
    dateOfBirth: form.dateOfBirth ? new Date(form.dateOfBirth) : null,
    gender: clean(form.gender),
    address: clean(form.address),
    city: clean(form.city),
    state: clean(form.state),
    postalCode: clean(form.postalCode),
    country: clean(form.country),
  };
};

/* ---------- Component ---------- */

interface EditProfileModalProps {
  open: boolean;
  profile: ProfileResponse;
  isSaving: boolean;
  saveError?: unknown;
  onClose: () => void;
  onSave: (input: UpdateProfileInput) => void;
}

export function EditProfileModal({
  open,
  profile,
  isSaving,
  saveError,
  onClose,
  onSave,
}: EditProfileModalProps) {
  const [form, setForm] = useState<ProfileFormState>(() => toForm(profile));

  // Re-seed the form every time the modal opens so re-opening after
  // a successful save shows fresh values.
  useEffect(() => {
    if (open) (()=>setForm(toForm(profile)))()
  }, [open, profile]);

  const set =
    <K extends keyof ProfileFormState>(key: K) =>
    (value: ProfileFormState[K]) =>
      setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSaving) return;
    onSave(toInput(form));
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit profile"
      description="Update your personal details. Contact info is managed separately."
      maxWidthClass="max-w-2xl"
      footer={
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isSaving}
            className="h-11 flex-1 rounded-lg text-sm"
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            type="submit"
            form="edit-profile-form"
            loading={isSaving}
            className="h-11 flex-[2] rounded-lg text-sm"
          >
            Save changes
          </Button>
        </div>
      }
    >
      <form id="edit-profile-form" onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First name">
            <input
              type="text"
              value={form.firstName}
              onChange={(e) => set("firstName")(e.target.value)}
              className={INPUT_CLASS}
              placeholder="First name"
            />
          </Field>
          <Field label="Last name">
            <input
              type="text"
              value={form.lastName}
              onChange={(e) => set("lastName")(e.target.value)}
              className={INPUT_CLASS}
              placeholder="Last name"
            />
          </Field>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Date of birth">
            <input
              type="date"
              value={form.dateOfBirth}
              onChange={(e) => set("dateOfBirth")(e.target.value)}
              className={INPUT_CLASS}
              max={new Date().toISOString().slice(0, 10)}
            />
          </Field>
          <Field label="Gender">
            <select
              value={form.gender}
              onChange={(e) => set("gender")(e.target.value)}
              className={INPUT_CLASS}
            >
              {GENDER_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Address">
          <textarea
            value={form.address}
            onChange={(e) => set("address")(e.target.value)}
            className={`${INPUT_CLASS} min-h-[80px] resize-y`}
            placeholder="Street address"
            rows={2}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="City">
            <input
              type="text"
              value={form.city}
              onChange={(e) => set("city")(e.target.value)}
              className={INPUT_CLASS}
            />
          </Field>
          <Field label="State">
            <input
              type="text"
              value={form.state}
              onChange={(e) => set("state")(e.target.value)}
              className={INPUT_CLASS}
            />
          </Field>
          <Field label="Postal code">
            <input
              type="text"
              value={form.postalCode}
              onChange={(e) => set("postalCode")(e.target.value)}
              className={INPUT_CLASS}
              inputMode="numeric"
            />
          </Field>
        </div>

        <Field label="Country">
          <input
            type="text"
            value={form.country}
            onChange={(e) => set("country")(e.target.value)}
            className={INPUT_CLASS}
          />
        </Field>

        {saveError ? (
          <p role="alert" className="text-sm font-medium text-rose-600">
            Couldn't save changes. Please try again.
          </p>
        ) : null}
      </form>
    </Modal>
  );
}

/* ---------- Small presentational helpers ---------- */

const INPUT_CLASS = [
  "h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-900",
  "placeholder:text-slate-400 transition",
  "hover:border-slate-300",
  "focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-500/15",
].join(" ");

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-500">
        {label}
      </span>
      {children}
    </label>
  );
}