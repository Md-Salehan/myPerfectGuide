export interface AuthPrincipal {
  id: string;
  kind: "student" | "staff";
  firebaseUid: string;
  email: string | null;
  phone: string | null;
  emailVerified: boolean;
  phoneVerified: boolean;
  firstName: string | null;
  lastName: string | null;
  kycStatus: string;
  createdAt: string;
  updatedAt: string;
}