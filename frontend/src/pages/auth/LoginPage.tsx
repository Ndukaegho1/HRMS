import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "../../components/auth/LoginForm";
import { authService } from "../../services/authService";
import { useAuthStore } from "../../store/authStore";
import { tokenStorage } from "../../utils/token";

function roleHome(role: "admin" | "doctor" | "nurse") {
  if (role === "admin") {
    return "/admin/dashboard";
  }
  if (role === "doctor") {
    return "/doctor/dashboard";
  }
  return "/nurse/dashboard";
}

export function LoginPage() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (values: { email: string; password: string }) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await authService.login(values);
      const { token, user } = result;

      tokenStorage.set(token);
      setAuth(token, user);
      navigate(roleHome(user.role), { replace: true });
    } catch (cause: unknown) {
      const fallback = "Incorrect email or password";
      if (
        typeof cause === "object" &&
        cause !== null &&
        "response" in cause &&
        typeof (cause as { response?: { data?: { message?: string } } }).response?.data
          ?.message === "string"
      ) {
        setError(
          (cause as { response?: { data?: { message?: string } } }).response?.data?.message ??
            fallback
        );
      } else {
        setError(fallback);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-sm">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">
          Hospital Remote Consultation System
        </h1>
        <p className="mt-2 text-sm text-slate-500">Sign in to continue</p>
      </div>

      <LoginForm onSubmit={handleLogin} isLoading={isLoading} error={error} />
    </div>
  );
}
