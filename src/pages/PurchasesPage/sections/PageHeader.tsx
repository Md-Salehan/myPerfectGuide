// ============================================================
// src/pages/PurchasesPage/sections/PageHeader.tsx
// Blue hero banner — mirrors the All Courses header for
// visual consistency across the app.
// ============================================================

interface PageHeaderProps {
  totalCount: number;
  activeCount: number;
}

export function PageHeader({ totalCount, activeCount }: PageHeaderProps) {
  return (
    <section
      aria-labelledby="purchases-page-heading"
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
                Lifetime access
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
                Invoice on file
              </span>
            </div>

            <h1
              id="purchases-page-heading"
              className="mt-5 text-[2.25rem] font-bold leading-[1.05] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.5rem]"
            >
              My{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10 text-white">Courses</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 z-0 h-2.5 rounded-full bg-white/20 sm:bottom-1.5 sm:h-3"
                />
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-blue-50/85 sm:text-base">
              Everything you've purchased, with invoices and access details in one
              place. Pick up where you left off or download a receipt.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-stretch gap-3 lg:justify-end">
            <div className="flex min-w-[9.5rem] items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_8px_24px_-12px_rgba(2,20,60,0.45)] ring-1 ring-inset ring-white/60">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500 text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                </svg>
              </span>
              <div className="leading-tight">
                <p className="text-lg font-bold tabular-nums text-slate-900">
                  {totalCount}
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-400">
                  {totalCount === 1 ? "Purchase" : "Purchases"}
                </p>
              </div>
            </div>

            <div className="flex min-w-[11rem] items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_8px_24px_-12px_rgba(2,20,60,0.45)] ring-1 ring-inset ring-white/60">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <div className="min-w-0 leading-tight">
                <p className="text-sm font-bold text-emerald-600">
                  {activeCount} Active
                </p>
                <p className="truncate text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                  Access ready
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="h-px bg-white/15" />
    </section>
  );
}