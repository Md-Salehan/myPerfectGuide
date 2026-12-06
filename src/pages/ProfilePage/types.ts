// ============================================================
// src/pages/ProfilePage/types.ts
// Page-local types. The API DTO is the source of truth.
// ============================================================

export type {
  ProfileResponse,
  UpdateProfileInput,
  KycStatus,
} from "../../services/profileApi";

export type ProfileGender = "MALE" | "FEMALE" | "OTHER" | "PREFER_NOT_TO_SAY";

export interface ProfileFormState {
  firstName: string;
  lastName: string;
  dateOfBirth: string;   // YYYY-MM-DD or ""
  gender: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}