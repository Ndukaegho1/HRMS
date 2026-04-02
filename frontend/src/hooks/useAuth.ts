import { useMemo } from "react";
import { useAuthStore } from "../store/authStore";

export function useAuth() {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isBootstrapping = useAuthStore((state) => state.isBootstrapping);
  const setAuth = useAuthStore((state) => state.setAuth);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const setBootstrapping = useAuthStore((state) => state.setBootstrapping);
  const accessToken = useAuthStore((state) => state.accessToken);
  const setSession = useAuthStore((state) => state.setSession);
  const clearSession = useAuthStore((state) => state.clearSession);

  const resolvedIsAuthenticated = useMemo(
    () => isAuthenticated || Boolean((token ?? accessToken) && user),
    [accessToken, isAuthenticated, token, user]
  );

  return {
    token,
    accessToken,
    user,
    isAuthenticated: resolvedIsAuthenticated,
    isBootstrapping,
    setAuth,
    clearAuth,
    setBootstrapping,
    setSession,
    clearSession
  };
}
