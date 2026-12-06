// ============================================================
// src/pages/checkout/modals/MessageModal.tsx
// Generic message modal for the pay flow. Replaces alert().
//
// Owns no state, calls no APIs. The parent supplies the
// variant + message and decides when to close.
// ============================================================

import type { ReactNode } from "react";
import { Modal } from "../common/Modal";

export type MessageVariant = "success" | "warning" | "error" | "info";

interface MessageModalProps {
  /** Whether the modal is visible. */
  open: boolean;
  /** Visual + semantic variant of the message. */
  variant?: MessageVariant;
  /** Short heading. Defaults are provided per variant. */
  title?: string;
  /** Supporting description under the title. */
  description?: string;
  /** Human-readable message body. */
  message: ReactNode;
  /** Label for the dismiss button. Defaults to "Close". */
  closeLabel?: string;
  /** Called when the user dismisses the modal. */
  onClose: () => void;
}

interface VariantStyle {
  iconBg: string;
  iconColor: string;
  buttonBg: string;
  buttonHover: string;
  defaultTitle: string;
  defaultDescription: string;
  icon: ReactNode;
}

const ICON_PROPS = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  viewBox: "0 0 24 24",
} as const;

const VARIANTS: Record<MessageVariant, VariantStyle> = {
  success: {
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    buttonBg: "bg-emerald-600",
    buttonHover: "hover:bg-emerald-700",
    defaultTitle: "All set",
    defaultDescription: "Your action was completed successfully.",
    icon: (
      <svg className="w-5 h-5" {...ICON_PROPS}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    ),
  },
  warning: {
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    buttonBg: "bg-amber-600",
    buttonHover: "hover:bg-amber-700",
    defaultTitle: "Heads up",
    defaultDescription: "Please review the details below.",
    icon: (
      <svg className="w-5 h-5" {...ICON_PROPS}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
        />
      </svg>
    ),
  },
  error: {
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
    buttonBg: "bg-indigo-600",
    buttonHover: "hover:bg-indigo-700",
    defaultTitle: "Something went wrong",
    defaultDescription: "Your order wasn't created. No payment has been taken.",
    icon: (
      <svg className="w-5 h-5" {...ICON_PROPS}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
        />
      </svg>
    ),
  },
  info: {
    iconBg: "bg-sky-100",
    iconColor: "text-sky-600",
    buttonBg: "bg-indigo-600",
    buttonHover: "hover:bg-indigo-700",
    defaultTitle: "Notice",
    defaultDescription: "Here's something you should know.",
    icon: (
      <svg className="w-5 h-5" {...ICON_PROPS}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
};

export function MessageModal({
  open,
  variant = "error",
  title,
  description,
  message,
  closeLabel = "Close",
  onClose,
}: MessageModalProps) {
  const style = VARIANTS[variant];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title ?? style.defaultTitle}
      description={description ?? style.defaultDescription}
      maxWidthClass="max-w-md"
    >
      <div className="space-y-5">
        {/* Icon + message */}
        <div className="flex items-start gap-3">
          <span
            className={`w-10 h-10 rounded-xl ${style.iconBg} flex items-center justify-center shrink-0`}
          >
            <span className={style.iconColor}>{style.icon}</span>
          </span>
          <div className="text-slate-700 text-[14.5px] leading-relaxed pt-2">
            {message}
          </div>
        </div>

        {/* Dismiss */}
        <button
          type="button"
          onClick={onClose}
          className={`w-full h-11 rounded-lg ${style.buttonBg} ${style.buttonHover} text-white text-[15px] font-medium transition`}
        >
          {closeLabel}
        </button>
      </div>
    </Modal>
  );
}