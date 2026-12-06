// src/features/auth/useEmailLink.ts
import { useCallback } from "react";
import {
  isSignInWithEmailLink,
  sendSignInLinkToEmail,
  signInWithEmailLink,
  type ActionCodeSettings,
} from "firebase/auth";
import { getFirebaseAuthClient } from "../../config/firebase";
import { ROUTES } from "../../routes/paths";

const EMAIL_FOR_SIGN_IN_KEY = "checkout:emailForSignIn";

function buildActionCodeSettings(navLink?: string, firstName?: string, lastName?: string, navlink?:string): ActionCodeSettings {
  const continueUrl = new URL(ROUTES.AUTH_EMAIL_LINK, window.location.origin);

  // Start from the current checkout query so we preserve courseId/plan etc.
  const params = new URLSearchParams(window.location.search);

  // Overwrite with the explicit values passed in (encoded correctly).
  if (navLink) params.set("navLink", navLink);
  if (firstName) params.set("firstName", firstName);
  if (lastName)  params.set("lastName", lastName);

  // Use .search = params.toString() so it's properly encoded and prefixed.
  continueUrl.search = params.toString(); // URL will prepend '?' automatically
  console.log("Email link continue URL:", continueUrl.toString());
  
  return {
    url: continueUrl.toString(),
    handleCodeInApp: true,
  };
}

export function useEmailLink(navLink?: string, firstName?: string, lastName?: string) {
  const sendLink = useCallback(async (email: string) => {
    const auth = getFirebaseAuthClient();
    await sendSignInLinkToEmail(auth, email, buildActionCodeSettings(navLink, firstName, lastName));
    // Persist for the same-device return path. Firebase docs explicitly
    // recommend localStorage over passing the email in the URL (session
    // injection risk). [citation:2]
    window.localStorage.setItem(EMAIL_FOR_SIGN_IN_KEY, email);
  }, [navLink, firstName, lastName]);

  const completeSignIn = useCallback(async (href: string) => {
    const auth = getFirebaseAuthClient();
    if (!isSignInWithEmailLink(auth, href)) {
      throw new Error("This is not a valid email sign-in link.");
    }

    let email = window.localStorage.getItem(EMAIL_FOR_SIGN_IN_KEY);
    if (!email) {
      // User opened the link on a different device — Firebase requires
      // the email to complete the flow. Prompt them. [citation:2][citation:9]
      email = window.prompt("Please confirm the email you used to sign in:");
    }
    if (!email) throw new Error("Email is required to complete sign-in.");

    await signInWithEmailLink(auth, email, href);
    window.localStorage.removeItem(EMAIL_FOR_SIGN_IN_KEY);
    return email;
  }, []);

  return { sendLink, completeSignIn };
}