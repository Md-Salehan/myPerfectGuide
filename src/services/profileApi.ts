// ============================================================
// src/api/profileApi.ts
// RTK Query endpoints for the current user's profile.
// ============================================================

import { baseApi } from "./baseApi";

/* ---------- Types (mirror the backend DTO) ---------- */

export type KycStatus = "PENDING" | "VERIFIED" | "REJECTED";

export interface StudentAccount {
  kind: "STUDENT";
  id: string;
  status: string;
}

// export interface StaffAccount {
//   kind: "STAFF";
//   id: string;
//   status: string;
//   role: string;
// }

export interface ProfileResponse {
  id: string;
  email: string | null;
  phone: string | null;
  firstName: string | null;
  lastName: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  dateOfBirth: string | null;   // YYYY-MM-DD
  gender: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
  country: string | null;
  profileImage: string | null;
  kycStatus: KycStatus;
  panNumber: string | null;
  aadhaarNumber: string | null;
  createdAt: string;
  updatedAt: string;
//   account: StudentAccount | StaffAccount;
  account: StudentAccount;

}

export interface UpdateProfileInput {
  firstName?: string;
  lastName?: string;
  dateOfBirth?: Date | null;
  gender?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  postalCode?: string | null;
  country?: string | null;
  profileImage?: string | null;
}

/* ---------- Wire shapes ---------- */
interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message?: string;
}


/* Convert a Date to YYYY-MM-DD (backend @db.Date).
   `null` stays null; `undefined` is stripped by JSON. */
const toDateOnly = (d: Date | null | undefined) =>
  d === null || d === undefined ? d : d.toISOString().slice(0, 10);

/* ---------- Endpoints ---------- */

export const profileApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMyProfile: build.query<ProfileResponse, void>({
      query: () => ({ url: "/profile/me" }),
      transformResponse: (res: ApiEnvelope<ProfileResponse>) => res.data,
      providesTags: ["Profile"],
    }),

    updateMyProfile: build.mutation<ProfileResponse, UpdateProfileInput>({
      query: (input) => ({
        url: "/profile/me",
        method: "PATCH",
        body: {
          ...input,
          // Serialize Date → YYYY-MM-DD without dragging the rest of
          // the object through toISOString.
          ...(input.dateOfBirth !== undefined
            ? { dateOfBirth: toDateOnly(input.dateOfBirth) }
            : {}),
        },
      }),
      transformResponse: (res: ApiEnvelope<ProfileResponse>) => res.data,
      invalidatesTags: ["Profile"],
    }),
  }),
});

export const { useGetMyProfileQuery, useUpdateMyProfileMutation } = profileApi;