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

export function DoctorsPage() {
  const [doctors, setDoctors] = useState<User[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    const [doctorsData, departmentsData] = await Promise.all([
      userService.getUsers(HOSPITAL_ID, "doctor"),
      departmentService.getDepartments(HOSPITAL_ID)
    ]);

    setDoctors(doctorsData);
    setDepartments(departmentsData);
  };

  useEffect(() => {
    const init = async () => {
      try {
        await loadData();
      } catch (cause: unknown) {
        setError(resolveErrorMessage(cause, "Failed to load doctors"));
      }
    };

    void init();
  }, []);

  const handleCreateDoctor = async (payload: {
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

    const userId = generateUserId("DOC");

    try {
      await userService.createUser({
        userId,
        hospitalId: HOSPITAL_ID,
        fullName: payload.fullName,
        email: payload.email,
        phoneNumber: payload.phoneNumber,
        role: "doctor",
        gender: payload.gender,
        departmentId: payload.departmentId,
        specialization: payload.specialization,
        licenseNumber: payload.licenseNumber
      });

      await authService.register({
        userId,
        email: payload.email,
        password: payload.password,
        role: "doctor"
      });

      await loadData();
    } catch (cause: unknown) {
      setError(resolveErrorMessage(cause, "Failed to create doctor"));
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
        role="doctor"
        onSubmit={handleCreateDoctor}
        isSubmitting={isSubmitting}
        departmentOptions={departments}
      />

      <UserTable title="Doctors" users={doctors} />
    </div>
  );
}
