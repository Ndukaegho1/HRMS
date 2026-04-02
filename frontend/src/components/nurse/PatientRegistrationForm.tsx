import { FormEvent, useState } from "react";

export interface PatientRegistrationFormValues {
  fullName: string;
  gender: "male" | "female" | "other";
  age: string;
  phoneNumber: string;
  address: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
}

interface PatientRegistrationFormProps {
  onSubmit: (values: PatientRegistrationFormValues) => Promise<void>;
  isLoading?: boolean;
  error?: string | null;
}

export default function PatientRegistrationForm({
  onSubmit,
  isLoading = false,
  error
}: PatientRegistrationFormProps) {
  const [values, setValues] = useState<PatientRegistrationFormValues>({
    fullName: "",
    gender: "male",
    age: "",
    phoneNumber: "",
    address: "",
    emergencyContactName: "",
    emergencyContactPhone: ""
  });

  const handleChange = (key: keyof PatientRegistrationFormValues, value: string) => {
    setValues((previous) => ({
      ...previous,
      [key]: value
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium">Full Name</label>
          <input
            type="text"
            className="w-full rounded-xl border px-4 py-3 outline-none"
            value={values.fullName}
            onChange={(event) => handleChange("fullName", event.target.value)}
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Gender</label>
          <select
            className="w-full rounded-xl border px-4 py-3 outline-none"
            value={values.gender}
            onChange={(event) =>
              handleChange("gender", event.target.value as "male" | "female" | "other")
            }
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Age</label>
          <input
            type="number"
            className="w-full rounded-xl border px-4 py-3 outline-none"
            value={values.age}
            onChange={(event) => handleChange("age", event.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Phone Number</label>
          <input
            type="text"
            className="w-full rounded-xl border px-4 py-3 outline-none"
            value={values.phoneNumber}
            onChange={(event) => handleChange("phoneNumber", event.target.value)}
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-medium">Address</label>
          <input
            type="text"
            className="w-full rounded-xl border px-4 py-3 outline-none"
            value={values.address}
            onChange={(event) => handleChange("address", event.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Emergency Contact Name</label>
          <input
            type="text"
            className="w-full rounded-xl border px-4 py-3 outline-none"
            value={values.emergencyContactName}
            onChange={(event) => handleChange("emergencyContactName", event.target.value)}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Emergency Contact Phone</label>
          <input
            type="text"
            className="w-full rounded-xl border px-4 py-3 outline-none"
            value={values.emergencyContactPhone}
            onChange={(event) => handleChange("emergencyContactPhone", event.target.value)}
          />
        </div>
      </div>

      {error ? (
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
      ) : null}

      <button
        type="submit"
        disabled={isLoading}
        className="rounded-xl bg-[#153585] px-5 py-3 font-medium text-white disabled:opacity-60"
      >
        {isLoading ? "Registering..." : "Register Patient"}
      </button>
    </form>
  );
}

