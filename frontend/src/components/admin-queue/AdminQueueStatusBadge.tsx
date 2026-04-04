interface AdminQueueStatusBadgeProps {
  status: "waiting" | "assigned" | "in_consultation" | "completed" | "cancelled";
}

const statusClasses: Record<AdminQueueStatusBadgeProps["status"], string> = {
  waiting: "bg-amber-50 text-amber-700 border-amber-200",
  assigned: "bg-blue-50 text-blue-700 border-blue-200",
  in_consultation: "bg-violet-50 text-violet-700 border-violet-200",
  completed: "bg-green-50 text-green-700 border-green-200",
  cancelled: "bg-red-50 text-red-700 border-red-200"
};

const readableLabel: Record<AdminQueueStatusBadgeProps["status"], string> = {
  waiting: "Waiting",
  assigned: "Assigned",
  in_consultation: "In Consultation",
  completed: "Completed",
  cancelled: "Cancelled"
};

const AdminQueueStatusBadge = ({ status }: AdminQueueStatusBadgeProps) => {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${statusClasses[status]}`}
    >
      {readableLabel[status]}
    </span>
  );
};

export default AdminQueueStatusBadge;
