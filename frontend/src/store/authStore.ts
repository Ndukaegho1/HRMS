import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthUser } from "../types/auth";
import { tokenStorage } from "../utils/token";

interface AuthStore {
  token: string | null;
  accessToken: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  isBootstrapping: boolean;
  setAuth: (token: string, user: AuthUser) => void;
  clearAuth: () => void;
  setBootstrapping: (value: boolean) => void;
  setSession: (payload: { accessToken?: string; token?: string; user: AuthUser }) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      token: tokenStorage.get(),
      accessToken: tokenStorage.get(),
      user: null,
      isAuthenticated: Boolean(tokenStorage.get()),
      isBootstrapping: true,

      setAuth: (token, user) => {
        tokenStorage.set(token);
        set({
          token,
          accessToken: token,
          user,
          isAuthenticated: true,
          isBootstrapping: false
        });
      },

      clearAuth: () => {
        tokenStorage.remove();
        set({
          token: null,
          accessToken: null,
          user: null,
          isAuthenticated: false,
          isBootstrapping: false
        });
      },

      setBootstrapping: (value) => {
        set({ isBootstrapping: value });
      },

      setSession: ({ accessToken, token, user }) => {
        const resolvedToken = token ?? accessToken;
        if (!resolvedToken) {
          return;
        }
        tokenStorage.set(resolvedToken);
        set({
          token: resolvedToken,
          accessToken: resolvedToken,
          user,
          isAuthenticated: true,
          isBootstrapping: false
        });
      },

      clearSession: () => {
        tokenStorage.remove();
        set({
          token: null,
          accessToken: null,
          user: null,
          isAuthenticated: false,
          isBootstrapping: false
        });
      }
    }),
    {
      name: "hrcs-auth",
      partialize: (state) => ({
        token: state.token,
        accessToken: state.accessToken,
        user: state.user,
        isAuthenticated: state.isAuthenticated
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) {
          return;
        }

        const persistedToken = state.token ?? state.accessToken ?? tokenStorage.get();

        if (!persistedToken) {
          return;
        }

        tokenStorage.set(persistedToken);
        useAuthStore.setState({
          token: persistedToken,
          accessToken: persistedToken,
          isAuthenticated: Boolean(persistedToken && state.user),
          isBootstrapping: true
        });
      }
    }
  )
);
