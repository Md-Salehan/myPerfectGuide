// ============================================================
// src/routes/paths.ts
// Central route path constants.
// ============================================================



export const ROUTES = {
  /** About Us page — migrated from about_us.html. */
  HOME: "/",
  ABOUT: "about/",
  CONTACT: "contact/",
  CHECKOUT: "order/:courseKey/",
  ALL_COURSES: "courses/",
  COURSE_1: "courses/complete-taxation-compliance/",
  COURSE_2: "courses/digital-marketing/",
  COURSE_3: "courses/itr-filing/",
  COURSE_4: "courses/accounting-bookkeeping/",
  COURSE_5: "courses/tax-planning/",
  AUTH_EMAIL_LINK: "auth/email-link/",
  CHECKOUT_SUCCESS: "order/success/",
  DASHBOARD: "dashboard/",
  PROFILE: "profile/",
  PURCHASES: "purchases/",
  LOGIN: "login/",
  REGISTER: "register/",
} as const;

/**
 * Convenience union of every route value. Useful when a
 * component needs to accept "any valid route" as a prop.
 */
export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];