import { useCallback, useEffect, useState } from "react";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { getFirebaseAuthClient } from "../../config/firebase";
import { useMeQuery, useLogoutMutation, useLoginRegStudentMutation, type StudentProfileInput } from "../../services/authApi";
import {
  setLoading,
  setPrincipal,
  setUnauthenticated,
  setAuthError,
} from "./authSlice";

export function useAuth() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((s) => s.auth);

  // null = not yet known, false = signed out, User = signed in
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [loginRegStudentMutation] = useLoginRegStudentMutation();

  // 1. Subscribe to Firebase FIRST — this is the source of truth.
  useEffect(() => {
    dispatch(setLoading());
    const unsub = onAuthStateChanged(getFirebaseAuthClient(), (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
      if (!user) dispatch(setUnauthenticated());
      // For signed-in case, /me (below) will hydrate the principal.
    });
    return unsub;
  }, [dispatch]);

  // 2. Only query /me once Firebase has decided there IS a user.
  const { data: result, isError, error } = useMeQuery(undefined, {
    skip: !firebaseUser,
  });

  const [logoutMutation] = useLogoutMutation();

  useEffect(() => {
    if (result?.data?.user) dispatch(setPrincipal(result.data.user));
  }, [result, dispatch]);

  useEffect(() => {
    if (isError) {
      dispatch(
        setAuthError(
          (error as { data?: { error?: { message?: string } } })?.data
            ?.error?.message ?? "Failed to load session",
        ),
      );
    }
  }, [isError, error, dispatch]);

  const triggerLoginReg = useCallback(
      async (input?: StudentProfileInput) => {
        dispatch(setLoading());
        try {
          const result = await loginRegStudentMutation(input ?? {}).unwrap();
          dispatch(setPrincipal(result?.data?.user));
          return result?.data?.user;
        } catch (e) {
          const msg =
            (e as { data?: { error?: { message?: string } } })?.data?.error
              ?.message ?? "Login failed";
          dispatch(setAuthError(msg));
          throw e;
        }
      },
      [loginRegStudentMutation, dispatch],
    );

  const logout = useCallback(async () => {
    dispatch(setLoading());
    try {
      await logoutMutation().unwrap();
    } catch {
      // ignore — must still sign out client-side
    } finally {
      await signOut(getFirebaseAuthClient());
      dispatch(setUnauthenticated());
    }
  }, [logoutMutation, dispatch]);

  return {
    ...auth,
    // expose readiness so callers can show a spinner instead of "Log In"
    isAuthReady: authReady,
    logout,
    triggerLoginReg,
  };
}