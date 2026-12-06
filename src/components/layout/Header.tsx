// ============================================================
// src/components/layout/Header.tsx
// Sticky top navbar + slide-down mobile menu.
// ============================================================

import { useEffect, useRef, useState } from "react";

import { Badge } from "../common/Badge";
import { Button } from "../common/Button";

import { useAppDispatch } from "../../app/hooks";
import { openCallback } from "../../features/callback/callbackSlice";
import { ROUTES } from "../../routes/paths";
import { Link, useNavigate } from "react-router-dom";
import { CircleUserRound } from "lucide-react";
import { useAuth } from "../../features/auth/useAuth";
import { openAuthModal } from "../../features/ui/uiSlice";

type DropdownItem = {
  label: string;
  href?: string;
  onClick?: () => void;
} | null;

interface NavLink {
  /** Visible label of the link. */
  label: string | React.ReactNode;
  /** Target href (or route path). */
  href?: string;
  onClick?: () => void;
  /** Optional variant controlling the visual style. */
  variant?: "primary" | "highlight" | "plain" 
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
  | "outline-light";
  /** Whether to render a chevron-down indicator after the label. */
  hasDropdown?: boolean;
  /** Optional short badge text, e.g. "NEW". */
  badge?: string;
  /** Optional dropdown items, used when hasDropdown is true. */
  dropdownItems?: DropdownItem[];
  /** Shows a spinner and disables the trigger (button path only). */
  loading?: boolean;
}

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dispatch = useAppDispatch();

  const authState = useAuth();
  const isAuthed = authState.status === "authenticated";
  const isPending = !authState.isAuthReady || authState.status === "loading";

  const NAV_LINKS: readonly NavLink[] = [
    {
      label: "All Courses",
      variant: "plain",
      href: import.meta.env.BASE_URL + ROUTES.ALL_COURSES,
      // hasDropdown: true,
      // dropdownItems: [
      //   {
      //     label: "Banking & SSC",
      //     href: import.meta.env.BASE_URL + ROUTES.ALL_COURSES + "/banking-ssc",
      //   },
      //   {
      //     label: "UPSC / State PSC",
      //     href: import.meta.env.BASE_URL + ROUTES.ALL_COURSES + "/upsc",
      //   },
      //   {
      //     label: "Teaching Exams",
      //     href: import.meta.env.BASE_URL + ROUTES.ALL_COURSES + "/teaching",
      //   },
      //   {
      //     label: "Defence Exams",
      //     href: import.meta.env.BASE_URL + ROUTES.ALL_COURSES + "/defence",
      //   },
      //   {
      //     label: "Engineering & Medical",
      //     href: import.meta.env.BASE_URL + ROUTES.ALL_COURSES + "/engineering-medical",
      //   },
      // ],
    },

    {
      label: "About Us",
      href: import.meta.env.BASE_URL + ROUTES.ABOUT,
      variant: "plain",
    },
    {
      label: "Request Callback",
      onClick: () => {
        dispatch(openCallback());
      },
      variant: "warning",
    },
  ] as const;

  // Ref to the <header> element — used by the click-outside
  // handler to check whether a pointer event landed inside the
  // header (button, panel, logo, etc.).
  const headerRef = useRef<HTMLElement | null>(null);

  // Ref to the hamburger button — used to return focus when the
  // menu is dismissed via Escape or click-outside.
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);

  const closeMobileMenu = (returnFocus = false) => {
    setMobileMenuOpen(false);
    if (returnFocus) {
      toggleButtonRef.current?.focus();
    }
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen((open) => !open);
  };

  // Attach global listeners only while the menu is open.
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        closeMobileMenu(true);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (headerRef.current && target && headerRef.current.contains(target)) {
        return;
      }
      closeMobileMenu(true);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-white border-b border-slate-200"
    >
      <div className="shell flex items-center justify-between h-[76px]">
        {/* ---------- Logo ---------- */}
        <Link to={import.meta.env.BASE_URL} className="flex items-center gap-2 shrink-0" onClick={() => closeMobileMenu(false)}>
          <img
            src={import.meta.env.BASE_URL + "images/brand-logo-light.png"}
            alt="My Perfect Guide"
            className="h-8 w-auto"
          />
        </Link>

        <div className="flex items-center gap-2">
          {/* ---------- Desktop nav ---------- */}
          <nav className="hidden lg:flex items-center gap-2 xl:gap-3">
            {NAV_LINKS.map((link) => (
              <DesktopNavItem key={link.label + ""} link={link} />
            ))}
          </nav>

          {/* ---------- Auth dropdown ---------- */}
          <DesktopNavItem
            link={{
              label: <CircleUserRound />,
              variant: "dark",
              hasDropdown: true,
              loading: isPending,
              dropdownItems: [
                isAuthed
                  ? {
                    label: "Profile",
                    href: import.meta.env.BASE_URL + ROUTES.PROFILE,
                  }
                  : null,
                isAuthed
                  ? {
                    label: "Purchases",
                    href: import.meta.env.BASE_URL + ROUTES.PURCHASES,
                  }
                  : null,
                isAuthed
                  ? {
                    label: "Dashboard",
                    href: import.meta.env.BASE_URL + ROUTES.DASHBOARD,
                  }
                  : null,
                isAuthed
                  ? {
                    label: "Log Out",
                    onClick: () => {
                      authState.logout();
                    },
                  }
                  : isPending
                    ? null
                    : {
                      label: "Log In",
                      onClick: ()=>{
                        dispatch(openAuthModal("login"))
                      }
                    },
              ],
            }}
          />

          {/* ---------- Mobile hamburger / close toggle ---------- */}
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 text-slate-800"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobileMenu"
          >
            {mobileMenuOpen ? (
              <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 6l12 12M18 6L6 18"
                />
              </svg>
            ) : (
              <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* ---------- Mobile menu panel ---------- */}
      <div
        id="mobileMenu"
        className={`lg:hidden border-t border-slate-200 bg-white ${mobileMenuOpen ? "" : "hidden"
          }`}
      >
        <div className="shell py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <MobileNavItem
              key={link.label + ""}
              link={link}
              onActionDone={() => closeMobileMenu(false)}
            />
          ))}




        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------
   Internal: desktop nav item
   - onClick only → renders a <Button> (disabled while loading)
   - hasDropdown → renders a split control: a nav trigger on
     the left (navigates if href, otherwise toggles the menu)
     and a chevron button on the right that always toggles.
   - otherwise → renders a router <Link>.
   ------------------------------------------------------------ */

function DesktopNavItem({ link }: { link: NavLink }) {
  const {
    label,
    href = "",
    variant = "plain",
    hasDropdown,
    badge,
    dropdownItems,
    loading,
    onClick=() => {},
  } = link;

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  // Close the dropdown on outside click / Escape while it is open.
  useEffect(() => {
    if (!dropdownOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (wrapperRef.current && target && !wrapperRef.current.contains(target)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdownOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen]);



  // Inner content is the same for both element types.
  const content = (
    <>
      {label}

      {hasDropdown && (
        <svg
          className={`w-3.5 h-3.5 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      )}

      {badge && (
        <Badge
          variant="new"
          className={variant === "highlight" ? "absolute -top-2 -right-2" : ""}
        >
          {badge}
        </Badge>
      )}
    </>
  );

  // ---- Plain action entry (e.g. "Request Callback") ----
  // Uses <Button> so the `loading` prop is respected.
  if (onClick && !hasDropdown && !href) {
    return (
      <Button
        onClick={onClick}
        variant={variant}
        loading={loading}
      >
        {content}
      </Button>
    );
  }

  // ---- Dropdown trigger ----
  // Left side is the primary action (navigate if href, else toggle).
  // Right side is a chevron-only toggle for keyboard/touch users,
  // so the split doesn't nest one button inside another.
  if (hasDropdown && dropdownItems && dropdownItems.length > 0) {

    return (
      <div
        ref={wrapperRef}
        className="relative"
        onMouseEnter={() => setDropdownOpen(true)}
        onMouseLeave={() => setDropdownOpen(false)}
      >
        <div className="flex items-center"
        >
          <Button
            variant={variant}
            className="text-sm px-5 py-2.5 ml-1"
            loading={loading}
            onClick={onClick}
          >
            {content}
          </Button>
          <button
            type="button"
            className="p-1 ml-0.5 text-current"
            aria-label={`Toggle ${typeof label === "string" ? label : "account"} submenu`}
            aria-haspopup="true"
            aria-expanded={dropdownOpen}
            onClick={() => setDropdownOpen((open) => !open)}
          >
            <span className="sr-only">Toggle submenu</span>
          </button>
        </div>

        {dropdownOpen && (
          <div
            role="menu"
            className="absolute left-0 top-full pt-2 min-w-[240px] z-50"
          >
            <div className="rounded-xl border border-slate-200 bg-white shadow-lg py-2">
              {dropdownItems.map((item) => {
                if (!item) return null;
                return (
                  <button
                    key={item.label}
                    role="menuitem"
                    type="button"
                    onClick={() => {
                      setDropdownOpen(false);
                      if (item.onClick) {
                        item.onClick();
                      } else if (item.href) {
                        navigate(item.href);
                      }
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ---- Plain link ----
  return (
    <Button href={href} variant="plain" >
      {content}
    </Button>
  );
}

/* ------------------------------------------------------------
   Internal: mobile nav item
   - onClick only → <Button> (honors `loading`)
   - hasDropdown → expandable submenu; navigates via window.location
     so the panel closes cleanly on route change.
   - otherwise → plain anchor.
   ------------------------------------------------------------ */

function MobileNavItem({
  link,
  onActionDone,
}: {
  link: NavLink;
  onActionDone: () => void;
}) {
  const {
    label,
    href,
    variant = "plain",
    badge,
    hasDropdown,
    dropdownItems,
    loading,
    onClick = () => {},
  } = link;

  const [submenuOpen, setSubmenuOpen] = useState(false);
  const navigate = useNavigate();



  const content = (
    <>
      {label}

      {badge && (
        <Badge
          variant="new"
          className={variant === "highlight" ? "absolute -top-2 -right-2" : ""}
        >
          {badge}
        </Badge>
      )}
    </>
  );

  // Plain action entry (e.g. "Request Callback")
  if (onClick && !hasDropdown && !href) {
    return (
      <Button
        onClick={onClick}
        variant={variant}
        loading={loading}
      >
        {content}
      </Button>
    );
  }

  // Expandable submenu
  if (hasDropdown && dropdownItems && dropdownItems.length > 0) {
    return (
      <div>
        <div className="flex items-stretch">
          <Button
            href={href}
            variant={"plain"}
          >
            {content}
          </Button>
          <button
            type="button"
            className="px-3 text-slate-700"
            aria-label={`Toggle ${typeof label === "string" ? label : "account"} submenu`}
            aria-haspopup="true"
            aria-expanded={submenuOpen}
            onClick={() => setSubmenuOpen((open) => !open)}
          >
            <svg
              className={`w-4 h-4 transition-transform ${submenuOpen ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {submenuOpen && (
          <div className="mt-1 ml-3 pl-3 border-l border-slate-200 flex flex-col">
            {dropdownItems.map((item) => {
              if (!item) return null;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setSubmenuOpen(false);
                    if (item.onClick) {
                      item.onClick();
                      onActionDone();
                    } else if (item.href) {
                      navigate(item.href);
                    }
                  }}
                  className="text-left px-3 py-2 text-sm text-slate-600 hover:text-slate-900"
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Plain link
  return (
    <Button
      href={href}
      variant={variant}
      onClick={onActionDone}
    >
      {content}
    </Button>
  );
}