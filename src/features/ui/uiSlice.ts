// ============================================================
// src/features/ui/uiSlice.ts
// ============================================================

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type AuthModalMode = "login" | "register";

export interface UiState {
  mobileMenuOpen: boolean;
  authModal: {
    isOpen: boolean;
    mode: AuthModalMode;
  };
}

const initialState: UiState = {
  mobileMenuOpen: false,
  authModal: {
    isOpen: false,
    mode: "login",
  },
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openMobileMenu(state) {
      state.mobileMenuOpen = true;
    },
    closeMobileMenu(state) {
      state.mobileMenuOpen = false;
    },
    setMobileMenuOpen(state, action: PayloadAction<boolean>) {
      state.mobileMenuOpen = action.payload;
    },
    
    /* ---------- Auth Modal ---------- */
    openAuthModal(state, action: PayloadAction<AuthModalMode>) {
      state.authModal.isOpen = true;
      state.authModal.mode = action.payload;
    },
    closeAuthModal(state) {
      state.authModal.isOpen = false;
    },
    setAuthModalMode(state, action: PayloadAction<AuthModalMode>) {
      state.authModal.mode = action.payload;
    },
  },
});

export const {
  openMobileMenu,
  closeMobileMenu,
  setMobileMenuOpen,
  openAuthModal,
  closeAuthModal,
  setAuthModalMode,
} = uiSlice.actions;

export const selectMobileMenuOpen = (state: { ui: UiState }): boolean =>
  state.ui.mobileMenuOpen;

export const selectAuthModal = (state: { ui: UiState }) => state.ui.authModal;

export default uiSlice.reducer;