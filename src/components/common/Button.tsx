// ============================================================
// src/components/common/Button.tsx
// Thin wrapper around the three .btn-* global classes defined
// in src/index.css. Provides one visual API while allowing the
// caller to choose between <button> and <a>.
//
// The base .btn class (flex, gap, weight, radius, transition)
// plus the variant class (.btn-primary / .btn-dark / .btn-outline)
// is applied identically to what the original markup used.
// ============================================================

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "dark"
  | "light"
  | "outline"
  | "outline-primary"
  | "outline-secondary"
  | "outline-success"
  | "outline-warning"
  | "outline-danger"
  | "outline-info"
  | "dark-outline"
  | "outline-light"
  | "plain"
  |"highlight";

/** Shared props for both the <button> and <a> render paths. */
interface BaseProps {
  /** Visual treatment. Maps to .btn-primary / .btn-dark / .btn-outline. */
  variant?: ButtonVariant;
  /** Extra classes appended after the base ones, for size / width overrides. */
  className?: string;
  /** Button content (label, icons, etc). */
  children: ReactNode;
}

/**
 * When `href` is provided, the component renders an <a>; otherwise
 * a <button>. This mirrors the original markup, which uses both
 * element types with the same .btn-* classes.
 */
type ButtonAsButtonProps = BaseProps & {
  href?: undefined;
  loading?: boolean;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children" >;

type ButtonAsAnchorProps = BaseProps & {
  href: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children">;

type ButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps;

/** Small inline spinner, sized to match the button's text. */
function Spinner() {
  return (
    <svg
      className="animate-spin h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}


/**
 * Maps a variant to the corresponding global class from index.css.
 * The base `.btn` class is always applied first.
 */


export function Button(props: ButtonProps) {
  const { variant = "primary", className = "", children, ...rest } = props;

  // Render an <a> when href is supplied — matches the original
  // usage of the same visual styles on anchor elements.
  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest as ButtonAsAnchorProps;
    const classes = ["btn btn-" + variant, className].filter(Boolean).join(" ");
    return (
      <Link to={href} className={classes} {...anchorRest}>
        {children}
      </Link>
    );
  }

  // Button path
  const {
    loading = false,
    disabled,
    type = "button",
    ...buttonRest
  } = rest as ButtonAsButtonProps;

  const classes = [
    "btn btn-" + variant,
    loading || disabled ? "opacity-70 cursor-not-allowed!" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...buttonRest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}