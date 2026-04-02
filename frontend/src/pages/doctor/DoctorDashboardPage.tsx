import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AvailabilityToggleCard from "../../components/doctor/AvailabilityToggleCard";
import { userService } from "../../services/userService";
import { useAuthStore } from "../../store/authStore";
import { User } from "../../types/user";

const resolveErrorMessage = (cause: unknown, fallback: string) => {
  if (
    typeof cause === "object" &&
    cause !== null &&
    "response" in cause &&
    typeof (cause as { response?: { data?: { message?: string } } }).response?.data?.message ===
      "string"
  ) {
    return (
      (cause as { response?: { data?: { message?: string } } }).response?.data?.message ?? fallback
    );
  }

  if (cause instanceof Error && cause.message) {
    return cause.message;
  }

  return fallback;
};

export function DoctorDashboardPage() {
  const authUser = useAuthStore((state) => state.user);

  const [doctorProfile, setDoctorProfile] = useState<User | null>(null);
  const [isUpdatingAvailability, setIsUpdatingAvailability] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDoctorProfile = async () => {
    if (!authUser?.userId) {
      return;
    }

    const data = await userService.getUserById(authUser.userId);
    setDoctorProfile(data);
  };

  useEffect(() => {
    const bootstrap = async () => {
      try {
        await loadDoctorProfile();
      } catch (cause: unknown) {
        setError(resolveErrorMessage(cause, "Failed to load doctor profile"));
      }
    };

    void bootstrap();
  }, [authUser?.userId]);

  const handleToggleAvailability = async (nextValue: boolean) => {
    if (!authUser?.userId) {
      return;
    }

    setIsUpdatingAvailability(true);
    setError(null);

    try {
      const data = await userService.updateAvailability(authUser.userId, nextValue);
      setDoctorProfile(data);
    } catch (cause: unknown) {
      setError(resolveErrorMessage(cause, "Failed to update availability"));
    } finally {
      setIsUpdatingAvailability(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Doctor Dashboard</h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage your assigned patients and consultations.
        </p>
      </div>

      {error ? (
        <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
      ) : null}

      <div className="mb-6 rounded-2xl border bg-white p-4 shadow-sm">
        <p className="text-sm text-slate-500">Signed in as</p>
        <p className="mt-1 text-base font-medium text-slate-900">
          {doctorProfile?.fullName || authUser?.email || "Doctor"}
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <AvailabilityToggleCard
          isOnline={doctorProfile?.isOnline ?? false}
          isUpdating={isUpdatingAvailability}
          onToggle={handleToggleAvailability}
        />

        <div className="grid gap-4 md:grid-cols-2">
          <Link
            to="/doctor/queue"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <h2 className="text-lg font-semibold text-slate-900">Assigned Queue</h2>
            <p className="mt-2 text-sm text-slate-500">
              View patients assigned to you and start consultation.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
