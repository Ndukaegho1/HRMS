import { Patient } from "../../types/patient";

interface PatientHeaderProps {
  patient: Patient | null;
}

export default function PatientHeader({ patient }: PatientHeaderProps) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            {patient?.fullName || "Patient Folder"}
          </h1>
          <p className="mt-2 text-sm text-slate-500">Patient ID: {patient?.patientId || "-"}</p>
        </div>

        <div className="grid gap-2 text-sm text-slate-600">
          <div>
            <span className="font-medium text-slate-800">Gender:</span> {patient?.gender || "-"}
          </div>
          <div>
            <span className="font-medium text-slate-800">Age:</span> {patient?.age ?? "-"}
          </div>
          <div>
            <span className="font-medium text-slate-800">Phone:</span>{" "}
            {patient?.phoneNumber || "-"}
          </div>
        </div>
      </div>
    </div>
  );
}
