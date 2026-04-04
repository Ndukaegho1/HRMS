import { Patient } from "../../types/patient";

interface RecentPatientsCardProps {
  patients: Patient[];
}

const RecentPatientsCard = ({ patients }: RecentPatientsCardProps) => {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Recent Patients</h2>

      <div className="mt-5 space-y-4">
        {patients.length === 0 ? (
          <div className="rounded-xl bg-slate-50 px-4 py-6 text-sm text-slate-500">
            No recent patients.
          </div>
        ) : (
          patients.map((patient) => (
            <div key={patient.patientId} className="rounded-xl border p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-slate-900">{patient.fullName}</div>
                  <div className="mt-1 text-sm text-slate-600">
                    {patient.patientId} • {patient.gender} • Age {patient.age ?? "-"}
                  </div>
                </div>

                <div className="text-xs text-slate-500">
                  {patient.createdAt ? new Date(patient.createdAt).toLocaleString() : ""}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentPatientsCard;
