import { Patient } from "../../types/patient";

interface PatientDetailsCardProps {
  patient: Patient | null;
}

export default function PatientDetailsCard({ patient }: PatientDetailsCardProps) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Patient Details</h2>

      <div className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
        <div>
          <span className="font-medium text-slate-800">Address:</span> {patient?.address || "-"}
        </div>
        <div>
          <span className="font-medium text-slate-800">Marital Status:</span>{" "}
          {patient?.maritalStatus || "-"}
        </div>
        <div>
          <span className="font-medium text-slate-800">Blood Group:</span>{" "}
          {patient?.bloodGroup || "-"}
        </div>
        <div>
          <span className="font-medium text-slate-800">Genotype:</span> {patient?.genotype || "-"}
        </div>
        <div>
          <span className="font-medium text-slate-800">Emergency Contact:</span>{" "}
          {patient?.emergencyContactName || "-"}
        </div>
        <div>
          <span className="font-medium text-slate-800">Emergency Phone:</span>{" "}
          {patient?.emergencyContactPhone || "-"}
        </div>
      </div>

      <div className="mt-5 space-y-3 text-sm text-slate-600">
        <div>
          <span className="font-medium text-slate-800">Allergies:</span>{" "}
          {patient?.allergies?.length ? patient.allergies.join(", ") : "-"}
        </div>
        <div>
          <span className="font-medium text-slate-800">Chronic Conditions:</span>{" "}
          {patient?.chronicConditions?.length ? patient.chronicConditions.join(", ") : "-"}
        </div>
      </div>
    </div>
  );
}
