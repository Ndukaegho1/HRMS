import { PropsWithChildren, useEffect } from "react";
import { authService } from "../../services/authService";
import { useAuthStore } from "../../store/authStore";
import { tokenStorage } from "../../utils/token";

export function AuthProvider({ children }: PropsWithChildren) {
  const setAuth = useAuthStore((state) => state.setAuth);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const setBootstrapping = useAuthStore((state) => state.setBootstrapping);

  useEffect(() => {
    let mounted = true;

    const bootstrap = async () => {
      setBootstrapping(true);

      const token = tokenStorage.get();

      if (!token) {
        clearAuth();
        if (mounted) {
          setBootstrapping(false);
        }
        return;
      }

      try {
        const user = await authService.me();
        if (!mounted) {
          return;
        }

        setAuth(token, {
          ...user,
          isActive: true
        });
      } catch {
        tokenStorage.remove();
        if (mounted) {
          clearAuth();
        }
      } finally {
        if (mounted) {
          setBootstrapping(false);
        }
      }
    };

    void bootstrap();

    return () => {
      mounted = false;
    };
  }, [setAuth, clearAuth, setBootstrapping]);

  return <>{children}</>;
}

