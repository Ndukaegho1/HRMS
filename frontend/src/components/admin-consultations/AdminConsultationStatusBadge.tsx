interface AdminConsultationStatusBadgeProps {
  status: "waiting" | "in_progress" | "completed" | "cancelled";
}

const statusClasses: Record<AdminConsultationStatusBadgeProps["status"], string> = {
  waiting: "bg-amber-50 text-amber-700 border-amber-200",
  in_progress: "bg-blue-50 text-blue-700 border-blue-200",
  completed: "bg-green-50 text-green-700 border-green-200",
  cancelled: "bg-red-50 text-red-700 border-red-200"
};

const readableLabel: Record<AdminConsultationStatusBadgeProps["status"], string> = {
  waiting: "Waiting",
  in_progress: "In Progress",
  completed: "Completed",
  cancelled: "Cancelled"
};

const AdminConsultationStatusBadge = ({ status }: AdminConsultationStatusBadgeProps) => {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${statusClasses[status]}`}
    >
      {readableLabel[status]}
    </span>
  );
};

export default AdminConsultationStatusBadge;
