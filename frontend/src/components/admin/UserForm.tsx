import { FormEvent, useState } from "react";

interface UserFormProps {
  role: "doctor" | "nurse";
  onSubmit: (payload: {
    fullName: string;
    email: string;
    phoneNumber: string;
    gender?: "male" | "female" | "other";
    departmentId?: string;
    specialization?: string;
    licenseNumber?: string;
    password: string;
  }) => Promise<void>;
  isSubmitting?: boolean;
  departmentOptions?: Array<{ _id?: string; name: string }>;
}

export default function UserForm({
  role,
  onSubmit,
  isSubmitting = false,
  departmentOptions = []
}: UserFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [gender, setGender] = useState<"male" | "female" | "other">("male");
  const [departmentId, setDepartmentId] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [password, setPassword] = useState("");

  const isDoctor = role === "doctor";

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    await onSubmit({
      fullName,
      email,
      phoneNumber,
      gender,
      departmentId: departmentId || undefined,
      specialization: isDoctor ? specialization || undefined : undefined,
      licenseNumber: isDoctor ? licenseNumber || undefined : undefined,
      password
    });

    setFullName("");
    setEmail("");
    setPhoneNumber("");
    setGender("male");
    setDepartmentId("");
    setSpecialization("");
    setLicenseNumber("");
    setPassword("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">
        Create {role === "doctor" ? "Doctor" : "Nurse"}
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        <input
          className="w-full rounded-xl border px-4 py-3 outline-none"
          placeholder="Full name"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          required
        />

        <input
          type="email"
          className="w-full rounded-xl border px-4 py-3 outline-none"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          className="w-full rounded-xl border px-4 py-3 outline-none"
          placeholder="Phone number"
          value={phoneNumber}
          onChange={(event) => setPhoneNumber(event.target.value)}
          required
        />

        <select
          className="w-full rounded-xl border px-4 py-3 outline-none"
          value={gender}
          onChange={(event) => setGender(event.target.value as "male" | "female" | "other")}
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <select
          className="w-full rounded-xl border px-4 py-3 outline-none"
          value={departmentId}
          onChange={(event) => setDepartmentId(event.target.value)}
        >
          <option value="">Select department</option>
          {departmentOptions.map((department) => (
            <option key={department._id ?? department.name} value={department._id ?? ""}>
              {department.name}
            </option>
          ))}
        </select>

        <input
          type="password"
          className="w-full rounded-xl border px-4 py-3 outline-none"
          placeholder="Temporary password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {isDoctor ? (
          <>
            <input
              className="w-full rounded-xl border px-4 py-3 outline-none"
              placeholder="Specialization"
              value={specialization}
              onChange={(event) => setSpecialization(event.target.value)}
            />

            <input
              className="w-full rounded-xl border px-4 py-3 outline-none"
              placeholder="License number"
              value={licenseNumber}
              onChange={(event) => setLicenseNumber(event.target.value)}
            />
          </>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-xl bg-[#153585] px-5 py-3 font-medium text-white disabled:opacity-60"
      >
        {isSubmitting ? "Saving..." : `Create ${role === "doctor" ? "Doctor" : "Nurse"}`}
      </button>
    </form>
  );
}
