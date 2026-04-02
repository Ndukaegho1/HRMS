import { QueueEntry } from "../../types/queue";

interface QueueTableProps {
  queue: QueueEntry[];
  onAssignDoctor: (entry: QueueEntry) => void;
  onUpdateStatus: (entryId: string, status: QueueEntry["status"]) => Promise<void>;
  onOpenPatientFolder: (patientId: string) => void;
}

const statusBadgeStyles: Record<QueueEntry["status"], string> = {
  waiting: "bg-amber-50 text-amber-700",
  assigned: "bg-blue-50 text-blue-700",
  in_consultation: "bg-purple-50 text-purple-700",
  completed: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-700"
};

export default function QueueTable({
  queue,
  onAssignDoctor,
  onUpdateStatus,
  onOpenPatientFolder
}: QueueTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50">
            <tr className="text-left text-slate-600">
              <th className="px-4 py-3 font-medium">Patient ID</th>
              <th className="px-4 py-3 font-medium">Priority</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Doctor</th>
              <th className="px-4 py-3 font-medium">Reason</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {queue.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                  No queue entries found.
                </td>
              </tr>
            ) : (
              queue.map((entry) => (
                <tr key={entry._id ?? `${entry.patientId}-${entry.createdAt ?? ""}`} className="border-t">
                  <td className="px-4 py-4">{entry.patientId}</td>
                  <td className="px-4 py-4 capitalize">{entry.priority}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${statusBadgeStyles[entry.status]}`}
                    >
                      {entry.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="px-4 py-4">{entry.doctorId || "Not assigned"}</td>
                  <td className="px-4 py-4">{entry.reasonForVisit || "-"}</td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        className="rounded-lg border px-3 py-2 text-xs font-medium"
                        onClick={() => onAssignDoctor(entry)}
                      >
                        Assign Doctor
                      </button>

                      <button
                        className="rounded-lg border px-3 py-2 text-xs font-medium"
                        onClick={() => entry._id && onUpdateStatus(entry._id, "in_consultation")}
                      >
                        Start
                      </button>

                      <button
                        className="rounded-lg border px-3 py-2 text-xs font-medium"
                        onClick={() => entry._id && onUpdateStatus(entry._id, "completed")}
                      >
                        Complete
                      </button>

                      <button
                        className="rounded-lg border px-3 py-2 text-xs font-medium"
                        onClick={() => onOpenPatientFolder(entry.patientId)}
                      >
                        Patient Folder
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
