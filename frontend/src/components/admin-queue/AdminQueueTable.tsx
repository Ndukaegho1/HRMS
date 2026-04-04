import { QueueEntry } from "../../types/queue";
import AdminQueueStatusBadge from "./AdminQueueStatusBadge";

interface AdminQueueTableProps {
  entries: QueueEntry[];
}

const AdminQueueTable = ({ entries }: AdminQueueTableProps) => {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Patient ID
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Doctor ID
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Priority
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Status
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Reason
              </th>
              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Created
              </th>
            </tr>
          </thead>

          <tbody>
            {entries.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-sm text-slate-500">
                  No queue entries found.
                </td>
              </tr>
            ) : (
              entries.map((entry) => (
                <tr key={entry._id || `${entry.patientId}-${entry.createdAt}`} className="border-t">
                  <td className="px-5 py-4 text-sm text-slate-900">{entry.patientId}</td>
                  <td className="px-5 py-4 text-sm text-slate-700">{entry.doctorId || "-"}</td>
                  <td className="px-5 py-4 text-sm capitalize text-slate-700">{entry.priority}</td>
                  <td className="px-5 py-4">
                    <AdminQueueStatusBadge status={entry.status} />
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-700">{entry.reasonForVisit || "-"}</td>
                  <td className="px-5 py-4 text-sm text-slate-500">
                    {entry.createdAt ? new Date(entry.createdAt).toLocaleString() : ""}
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

export default AdminQueueTable;
