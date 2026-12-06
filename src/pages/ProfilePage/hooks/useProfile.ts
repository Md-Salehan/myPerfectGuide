// ============================================================
// src/pages/ProfilePage/hooks/useProfile.ts
// Data-only hook. UI state (editing, form drafts) lives in
// the page component / modal.
// ============================================================

import { useAuth } from "../../../features/auth/useAuth";
import {
    useGetMyProfileQuery,
    useUpdateMyProfileMutation,
} from "../../../services/profileApi";

export function useProfile() {
    const {isAuthReady} = useAuth();
    // const isAuthed = authState.status === "authenticated";
    console.log(isAuthReady, "isAuthed")
    const query = useGetMyProfileQuery(undefined,{
        skip: !isAuthReady
    });
    const [updateProfile, mutation] = useUpdateMyProfileMutation();

    return {
        profile: query.data ?? null,
        isLoading: query.isLoading || (query.isFetching && !query.data),
        isError: query.isError,
        refetch: query.refetch,
        updateProfile,
        isUpdating: mutation.isLoading,
        updateError: mutation.error,
    };
}