import { useEffect, useState } from "react";
import DepartmentForm from "../../components/admin/DepartmentForm";
import DepartmentTable from "../../components/admin/DepartmentTable";
import { departmentService } from "../../services/departmentService";
import { Department } from "../../types/user";

const HOSPITAL_ID = "HSP-001";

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

export function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDepartments = async () => {
    const departmentsData = await departmentService.getDepartments(HOSPITAL_ID);
    setDepartments(departmentsData);
  };

  useEffect(() => {
    const init = async () => {
      try {
        await loadDepartments();
      } catch (cause: unknown) {
        setError(resolveErrorMessage(cause, "Failed to load departments"));
      }
    };

    void init();
  }, []);

  const handleCreateDepartment = async (payload: { name: string; description?: string }) => {
    setIsSubmitting(true);
    setError(null);

    try {
      await departmentService.createDepartment({
        hospitalId: HOSPITAL_ID,
        name: payload.name,
        description: payload.description
      });

      await loadDepartments();
    } catch (cause: unknown) {
      setError(resolveErrorMessage(cause, "Failed to create department"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {error ? (
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
      ) : null}

      <DepartmentForm onSubmit={handleCreateDepartment} isSubmitting={isSubmitting} />
      <DepartmentTable departments={departments} />
    </div>
  );
}
