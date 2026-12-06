// ============================================================
// src/pages/ProfilePage/sections/PageHeader.tsx
// Blue hero banner — same chrome as the other page headers.
// ============================================================

interface PageHeaderProps {
  displayName: string;
}

export function PageHeader({ displayName }: PageHeaderProps) {
  return (
    <section
      aria-labelledby="profile-page-heading"
      className="relative overflow-hidden bg-[#0056D2]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-white/[0.04]"
      />

      <div className="shell relative pb-10 pt-10 sm:pb-12 sm:pt-14 lg:pt-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="min-w-0 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[12px] font-semibold text-white ring-1 ring-inset ring-white/25 backdrop-blur-sm">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-emerald-300"
                />
                {"Student account"}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[12px] font-semibold text-white ring-1 ring-inset ring-white/25 backdrop-blur-sm">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3 w-3 text-emerald-300"
                >
                  <path d="m5 12 5 5L20 7" />
                </svg>
                Verified account
              </span>
            </div>

            <h1
              id="profile-page-heading"
              className="mt-5 text-[2.25rem] font-bold leading-[1.05] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.5rem]"
            >
              My{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10 text-white">Profile</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 z-0 h-2.5 rounded-full bg-white/20 sm:bottom-1.5 sm:h-3"
                />
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-blue-50/85 sm:text-base">
              {displayName
                ? `Welcome back, ${displayName}. Review your account details, contact info and verification status.`
                : "Review your account details, contact info and verification status."}
            </p>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="h-px bg-white/15" />
    </section>
  );
}