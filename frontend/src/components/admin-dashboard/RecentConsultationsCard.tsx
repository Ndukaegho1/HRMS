import { Consultation } from "../../types/consultation";

interface RecentConsultationsCardProps {
  consultations: Consultation[];
}

const RecentConsultationsCard = ({ consultations }: RecentConsultationsCardProps) => {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Recent Consultations</h2>

      <div className="mt-5 space-y-4">
        {consultations.length === 0 ? (
          <div className="rounded-xl bg-slate-50 px-4 py-6 text-sm text-slate-500">
            No recent consultations.
          </div>
        ) : (
          consultations.map((consultation) => (
            <div key={consultation.consultationId} className="rounded-xl border p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    {consultation.consultationId}
                  </div>
                  <div className="mt-1 text-sm text-slate-600">
                    Patient: {consultation.patientId} • Status: {consultation.status}
                  </div>
                </div>

                <div className="text-xs text-slate-500">
                  {consultation.createdAt ? new Date(consultation.createdAt).toLocaleString() : ""}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentConsultationsCard;
