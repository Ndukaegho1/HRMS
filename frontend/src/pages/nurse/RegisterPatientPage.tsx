import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PatientRegistrationForm, {
  PatientRegistrationFormValues
} from "../../components/nurse/PatientRegistrationForm";
import { patientService } from "../../services/patientService";
import { useAuthStore } from "../../store/authStore";

const HOSPITAL_ID = "HSP-001";

export function RegisterPatientPage() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (values: PatientRegistrationFormValues) => {
    if (!user) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const patient = await patientService.createPatient({
        hospitalId: HOSPITAL_ID,
        fullName: values.fullName,
        gender: values.gender,
        age: values.age ? Number(values.age) : undefined,
        phoneNumber: values.phoneNumber || undefined,
        address: values.address || undefined,
        emergencyContactName: values.emergencyContactName || undefined,
        emergencyContactPhone: values.emergencyContactPhone || undefined,
        createdBy: user.userId
      });

      navigate("/nurse/queue", {
        state: {
          newlyCreatedPatient: patient
        },
        replace: true
      });
    } catch (cause: unknown) {
      if (
        typeof cause === "object" &&
        cause !== null &&
        "response" in cause &&
        typeof (cause as { response?: { data?: { message?: string } } }).response?.data
          ?.message === "string"
      ) {
        setError(
          (cause as { response?: { data?: { message?: string } } }).response?.data?.message ??
            "Failed to register patient"
        );
      } else {
        setError("Failed to register patient");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="mx-auto max-w-4xl rounded-2xl border bg-white p-8 shadow-sm">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900">Register Patient</h1>
          <p className="mt-2 text-sm text-slate-500">
            Create a patient folder and basic hospital record.
          </p>
        </div>

        <PatientRegistrationForm onSubmit={handleSubmit} isLoading={isLoading} error={error} />
      </div>
    </div>
  );
}
