import { QueueEntry } from "../../types/queue";

interface DoctorQueueListProps {
  queue: QueueEntry[];
  onStartConsultation: (entry: QueueEntry) => Promise<void>;
  onOpenPatientFolder: (patientId: string) => void;
}

const badgeStyles: Record<QueueEntry["status"], string> = {
  waiting: "bg-amber-50 text-amber-700",
  assigned: "bg-blue-50 text-blue-700",
  in_consultation: "bg-purple-50 text-purple-700",
  completed: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-700"
};

export default function DoctorQueueList({
  queue,
  onStartConsultation,
  onOpenPatientFolder
}: DoctorQueueListProps) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50">
            <tr className="text-left text-slate-600">
              <th className="px-4 py-3 font-medium">Patient ID</th>
              <th className="px-4 py-3 font-medium">Priority</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Reason</th>
              <th className="px-4 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {queue.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-slate-500">
                  No assigned patients.
                </td>
              </tr>
            ) : (
              queue.map((entry) => (
                <tr key={entry._id ?? `${entry.patientId}-${entry.createdAt ?? ""}`} className="border-t">
                  <td className="px-4 py-4">{entry.patientId}</td>
                  <td className="px-4 py-4 capitalize">{entry.priority}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${badgeStyles[entry.status]}`}
                    >
                      {entry.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="px-4 py-4">{entry.reasonForVisit || "-"}</td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <button
                        className="rounded-lg bg-[#153585] px-3 py-2 text-xs font-medium text-white disabled:opacity-60"
                        disabled={!entry._id || entry.status === "completed"}
                        onClick={() => onStartConsultation(entry)}
                      >
                        {entry.status === "in_consultation"
                          ? "Open Consultation"
                          : "Start Consultation"}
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
