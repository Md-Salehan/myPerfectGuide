// ============================================================
// src/components/modals/AuthModal.tsx
//
// Single, globally-accessible Login/Register modal.
//
// Visibility + mode (login/register) are driven by Redux
// (uiSlice.authModal). The channel (phone/email) is local UI
// state that persists across login↔register switches, as
// required.
//
// Auth flows are delegated entirely to the existing hooks:
//   - usePhoneVerification  (Firebase Phone Auth)
//   - useEmailLink          (Firebase Email Link)
//   - useStudentAuth        (POST /login-reg-student)
// No auth logic is duplicated here.
// ============================================================

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  closeAuthModal,
  openAuthModal,
  selectAuthModal,
  type AuthModalMode,
} from "../../features/ui/uiSlice";
import { useAuth } from "../../features/auth/useAuth";
import { useEmailLink } from "../../features/auth/useEmailLink";
import { usePhoneVerification } from "../../features/auth/usePhoneVerification";
import { getFirebaseAuthClient } from "../../config/firebase";

import { Modal } from "../common/Modal";
import { OtpModal } from "./OtpModal";
import { MessageModal } from "./MessageModal";

import { EMAIL_REGEX, PHONE_REGEX } from "../../pages/checkout/constants";

/* ------------------------------------------------------------
   Types
   ------------------------------------------------------------ */

type AuthChannel = "phone" | "email";

interface FormErrors {
  identity: string;
  firstName: string;
  lastName: string;
  general: string;
}

const EMPTY_ERRORS: FormErrors = {
  identity: "",
  firstName: "",
  lastName: "",
  general: "",
};

/* ------------------------------------------------------------
   Component
   ------------------------------------------------------------ */

export function AuthModal() {
  const dispatch = useAppDispatch();
  const { isOpen, mode } = useAppSelector(selectAuthModal);

  // The modal body is only mounted when open, so all field state
  // resets cleanly on every open. Channel is intentionally NOT
  // reset on mode switch — it lives in the body but survives
  // because the body isn't remounted for login↔register.
  if (!isOpen) return null;

  return (
    <AuthModalBody
      mode={mode}
      onModeChange={(next) => dispatch(openAuthModal(next))}
      onClose={() => dispatch(closeAuthModal())}
    />
  );
}

/* ------------------------------------------------------------
   Body — owns all interactive state for one open session
   ------------------------------------------------------------ */

interface AuthModalBodyProps {
  mode: AuthModalMode;
  onModeChange: (mode: AuthModalMode) => void;
  onClose: () => void;
}

function AuthModalBody({ mode, onModeChange, onClose }: AuthModalBodyProps) {
  /* ---------- Channel (persists across login↔register) ---------- */
  const [channel, setChannel] = useState<AuthChannel>("phone");

  /* ---------- Form fields ---------- */
  const [identity, setIdentity] = useState(""); // phone digits or email
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  /* ---------- UI state ---------- */
  const [errors, setErrors] = useState<FormErrors>(EMPTY_ERRORS);
  const [sending, setSending] = useState(false);
  const [emailLinkSent, setEmailLinkSent] = useState(false);
  const [otpOpen, setOtpOpen] = useState(false);
  const [message, setMessage] = useState<{
    variant: "success" | "error" | "info";
    text: string;
  } | null>(null);

  /* ---------- Auth hooks ---------- */
  const { sendOtp: sendPhoneOtp, verifyOtp: verifyPhoneOtp } =
    usePhoneVerification("auth-recaptcha-container");
  const { sendLink } = useEmailLink(undefined, firstName, lastName);
  const { triggerLoginReg } = useAuth();

  /* ---------- Derived ---------- */
  const isRegister = mode === "register";
  const isPhone = channel === "phone";

  const title = isRegister ? "Create your account" : "Welcome back";
  const description = isRegister
    ? "Register to access your courses and dashboard."
    : "Log in to continue where you left off.";

  /* ---------- Helpers ---------- */

  const clearError = useCallback((key?: keyof FormErrors) => {
    setErrors((prev) =>
      key
        ? { ...prev, [key]: "" }
        : { ...EMPTY_ERRORS },
    );
  }, []);

  const handleChannelChange = useCallback(
    (next: AuthChannel) => {
      if (next === channel) return;
      setChannel(next);
      setIdentity("");
      setEmailLinkSent(false);
      clearError();
    },
    [channel, clearError],
  );

  const handleModeChange = useCallback(
    (next: AuthModalMode) => {
      onModeChange(next);
      setEmailLinkSent(false);
      clearError();
      // Channel + identity intentionally preserved.
    },
    [onModeChange, clearError],
  );

  /* ---------- Submit ---------- */

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (sending) return;

      if (isRegister) {
        if (!firstName.trim()) {
          setErrors((p) => ({ ...p, firstName: "First name is required." }));
          return;
        }
        if (!lastName.trim()) {
          setErrors((p) => ({ ...p, lastName: "Last name is required." }));
          return;
        }
      }

      if (isPhone) {
        if (!PHONE_REGEX.test(identity)) {
          setErrors((p) => ({
            ...p,
            identity: "Please provide a valid 10-digit phone number.",
          }));
          return;
        }
        clearError("identity");
        setSending(true);
        try {
          await sendPhoneOtp(identity);
          setOtpOpen(true);
        } catch {
          setErrors((p) => ({
            ...p,
            identity: "Could not send the code. Please try again.",
          }));
        } finally {
          setSending(false);
        }
        return;
      }

      // Email
      const trimmed = identity.trim();
      if (!EMAIL_REGEX.test(trimmed)) {
        setErrors((p) => ({
          ...p,
          identity: "Please provide a valid email address.",
        }));
        return;
      }
      clearError("identity");
      setSending(true);
      try {
        await sendLink(trimmed);
        setEmailLinkSent(true);
        setMessage({
          variant: "info",
          text: `We sent a sign-in link to ${trimmed}. Open it in this browser to continue.`,
        });
      } catch {
        setErrors((p) => ({
          ...p,
          identity: "Could not send the link. Please try again.",
        }));
      } finally {
        setSending(false);
      }
    },
    [
      sending,
      isRegister,
      isPhone,
      firstName,
      lastName,
      identity,
      sendPhoneOtp,
      sendLink,
      clearError,
    ],
  );

  /* ---------- OTP success → register/login ---------- */

  const handleOtpSuccess = useCallback(async () => {
    setOtpOpen(false);
    try {
      const user = getFirebaseAuthClient().currentUser;
      if (!user) throw new Error("No Firebase user after phone verification");
      await user.getIdToken(true);
      await triggerLoginReg({
        firstName: firstName || undefined,
        lastName: lastName || undefined,
      });
      setMessage({
        variant: "success",
        text: isRegister
          ? "Account created successfully. Welcome!"
          : "Logged in successfully. Welcome back!",
      });
      // Close the modal after the success message is acknowledged
      // via the MessageModal's onClose below.
    } catch {
      setMessage({
        variant: "error",
        text: "Could not complete sign-in. Please try again.",
      });
    }
  }, [triggerLoginReg, firstName, lastName, isRegister]);

  /* ---------- Render ---------- */

  return (
    <>
      <Modal
        open
        onClose={onClose}
        title={title}
        description={description}
        maxWidthClass="max-w-md"
        closeOnBackdrop={!sending}
        closeOnEscape={!sending}
      >
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* ---------- Channel toggle ---------- */}
          <div className="flex gap-2" role="tablist" aria-label="Authentication method">
            <ChannelTab
              active={isPhone}
              onClick={() => handleChannelChange("phone")}
              disabled={sending}
            >
              Phone
            </ChannelTab>
            <ChannelTab
              active={!isPhone}
              onClick={() => handleChannelChange("email")}
              disabled={sending}
            >
              Email
            </ChannelTab>
          </div>

          {/* ---------- Registration names ---------- */}
          {isRegister && (
            <div className="flex gap-2">
              <div className="w-1/2">
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    clearError("firstName");
                  }}
                  placeholder="First name"
                  disabled={sending}
                  aria-invalid={!!errors.firstName || undefined}
                  className={inputClass(!!errors.firstName)}
                />
                {errors.firstName && <FieldError>{errors.firstName}</FieldError>}
              </div>
              <div className="w-1/2">
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    clearError("lastName");
                  }}
                  placeholder="Last name"
                  disabled={sending}
                  aria-invalid={!!errors.lastName || undefined}
                  className={inputClass(!!errors.lastName)}
                />
                {errors.lastName && <FieldError>{errors.lastName}</FieldError>}
              </div>
            </div>
          )}

          {/* ---------- Identity input ---------- */}
          {isPhone ? (
            <div>
              <div
                className={[
                  "flex h-11 rounded-md border overflow-hidden",
                  errors.identity ? "border-rose-300" : "border-slate-200",
                ].join(" ")}
              >
                <span className="w-16 flex items-center justify-center text-[14px] font-medium border-r border-slate-200 bg-slate-50">
                  +91
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  value={identity}
                  onChange={(e) => {
                    setIdentity(e.target.value.replace(/\D/g, "").slice(0, 10));
                    clearError("identity");
                  }}
                  disabled={sending}
                  placeholder="Enter your phone number"
                  aria-invalid={!!errors.identity || undefined}
                  className="flex-1 min-w-0 px-3 text-[14px] placeholder:text-slate-500 focus:outline-none disabled:opacity-60"
                />
              </div>
              {errors.identity && <FieldError>{errors.identity}</FieldError>}
            </div>
          ) : (
            <div>
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                value={identity}
                onChange={(e) => {
                  setIdentity(e.target.value);
                  setEmailLinkSent(false);
                  clearError("identity");
                }}
                disabled={sending}
                placeholder="you@example.com"
                aria-invalid={!!errors.identity || undefined}
                className={inputClass(!!errors.identity)}
              />
              {errors.identity && <FieldError>{errors.identity}</FieldError>}
              {emailLinkSent && (
                <p className="mt-2 text-[12px] text-slate-500">
                  Open the link we sent to <strong>{identity}</strong> in this
                  browser to finish signing in.
                </p>
              )}
            </div>
          )}

          {/* ---------- Submit ---------- */}
          <button
            type="submit"
            disabled={sending || (isPhone && !identity) || (!isPhone && !identity)}
            className={[
              "w-full h-11 rounded-lg text-white text-[15px] font-medium transition",
              sending
                ? "bg-indigo-300 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700",
            ].join(" ")}
          >
            {sending
              ? "Sending…"
              : isPhone
                ? isRegister
                  ? "Continue with Phone"
                  : "Send OTP"
                : emailLinkSent
                  ? "Resend Link"
                  : "Send Sign-in Link"}
          </button>

          {/* ---------- Mode switch ---------- */}
          <p className="text-center text-[13.5px] text-slate-500 pt-1">
            {isRegister ? (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => handleModeChange("login")}
                  className="font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Log in here
                </button>
              </>
            ) : (
              <>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => handleModeChange("register")}
                  className="font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Register here
                </button>
              </>
            )}
          </p>
        </form>

        {/* Mount the Firebase reCAPTCHA container inside the modal
            so it's only present when the modal is open. */}
        <div id="auth-recaptcha-container" />
      </Modal>

      {/* ---------- OTP modal (phone channel) ---------- */}
      <OtpModal
        open={otpOpen}
        identity={identity}
        sendOtp={sendPhoneOtp}
        verifyOtp={verifyPhoneOtp}
        onSuccess={handleOtpSuccess}
        onClose={() => setOtpOpen(false)}
      />

      {/* ---------- Success / error message ---------- */}
      <MessageModal
        open={!!message}
        variant={message?.variant ?? "info"}
        message={message?.text ?? ""}
        closeLabel="Continue"
        onClose={() => {
          const wasSuccess = message?.variant === "success";
          setMessage(null);
          if (wasSuccess) onClose();
        }}
      />
    </>
  );
}

/* ------------------------------------------------------------
   Internal helpers
   ------------------------------------------------------------ */

function ChannelTab({
  active,
  onClick,
  disabled,
  children,
}: {
  active: boolean;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      disabled={disabled}
      className={[
        "flex-1 h-10 rounded-md text-[14px] font-medium transition border",
        active
          ? "bg-indigo-50 border-indigo-200 text-indigo-700"
          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50",
        disabled ? "opacity-60 cursor-not-allowed" : "",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function FieldError({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="mt-1 text-[12.5px] text-rose-600">
      {children}
    </p>
  );
}

function inputClass(invalid: boolean): string {
  return [
    "w-full h-11 px-3 rounded-md border text-[14px] placeholder:text-slate-500",
    "focus:outline-none focus:ring-2 disabled:opacity-60",
    invalid
      ? "border-rose-300 focus:border-rose-500 focus:ring-rose-100"
      : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-100",
  ].join(" ");
}