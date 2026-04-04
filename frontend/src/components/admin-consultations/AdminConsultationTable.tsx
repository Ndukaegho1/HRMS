import { Consultation } from "../../types/consultation";
import AdminConsultationStatusBadge from "./AdminConsultationStatusBadge";

interface AdminConsultationTableProps {
  consultations: Consultation[];
}

const AdminConsultationTable = ({ consultations }: AdminConsultationTableProps) => {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Consultation ID
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Patient ID
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Doctor ID
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Type
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Status
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Summary
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Created
              </th>
            </tr>
          </thead>

          <tbody>
            {consultations.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-5 py-8 text-center text-sm text-slate-500">
                  No consultations found.
                </td>
              </tr>
            ) : (
              consultations.map((consultation) => (
                <tr key={consultation.consultationId} className="border-t">
                  <td className="px-5 py-4 text-sm text-slate-900">{consultation.consultationId}</td>
                  <td className="px-5 py-4 text-sm text-slate-700">{consultation.patientId}</td>
                  <td className="px-5 py-4 text-sm text-slate-700">{consultation.doctorId}</td>
                  <td className="px-5 py-4 text-sm capitalize text-slate-700">
                    {consultation.consultationType || "-"}
                  </td>
                  <td className="px-5 py-4">
                    <AdminConsultationStatusBadge status={consultation.status} />
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-700">
                    {consultation.summary
                      ? consultation.summary.length > 80
                        ? `${consultation.summary.slice(0, 80)}...`
                        : consultation.summary
                      : "-"}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-500">
                    {consultation.createdAt ? new Date(consultation.createdAt).toLocaleString() : ""}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminConsultationTable;
