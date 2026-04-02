import { useEffect, useState } from "react";
import UserForm from "../../components/admin/UserForm";
import UserTable from "../../components/admin/UserTable";
import { authService } from "../../services/authService";
import { departmentService } from "../../services/departmentService";
import { userService } from "../../services/userService";
import { Department, User } from "../../types/user";

const HOSPITAL_ID = "HSP-001";

const generateUserId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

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

export function NursesPage() {
  const [nurses, setNurses] = useState<User[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    const [nursesData, departmentsData] = await Promise.all([
      userService.getUsers(HOSPITAL_ID, "nurse"),
      departmentService.getDepartments(HOSPITAL_ID)
    ]);

    setNurses(nursesData);
    setDepartments(departmentsData);
  };

  useEffect(() => {
    const init = async () => {
      try {
        await loadData();
      } catch (cause: unknown) {
        setError(resolveErrorMessage(cause, "Failed to load nurses"));
      }
    };

    void init();
  }, []);

  const handleCreateNurse = async (payload: {
    fullName: string;
    email: string;
    phoneNumber: string;
    gender?: "male" | "female" | "other";
    departmentId?: string;
    specialization?: string;
    licenseNumber?: string;
    password: string;
  }) => {
    setIsSubmitting(true);
    setError(null);

    const userId = generateUserId("NRS");

    try {
      await userService.createUser({
        userId,
        hospitalId: HOSPITAL_ID,
        fullName: payload.fullName,
        email: payload.email,
        phoneNumber: payload.phoneNumber,
        role: "nurse",
        gender: payload.gender,
        departmentId: payload.departmentId
      });

      await authService.register({
        userId,
        email: payload.email,
        password: payload.password,
        role: "nurse"
      });

      await loadData();
    } catch (cause: unknown) {
      setError(resolveErrorMessage(cause, "Failed to create nurse"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {error ? (
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
      ) : null}

      <UserForm
        role="nurse"
        onSubmit={handleCreateNurse}
        isSubmitting={isSubmitting}
        departmentOptions={departments}
      />

      <UserTable title="Nurses" users={nurses} />
    </div>
  );
}
