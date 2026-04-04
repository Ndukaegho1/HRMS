interface QueueStatusSummaryCardProps {
  waiting: number;
  assigned: number;
  inConsultation: number;
  completed: number;
  cancelled: number;
}

const QueueStatusSummaryCard = ({
  waiting,
  assigned,
  inConsultation,
  completed,
  cancelled
}: QueueStatusSummaryCardProps) => {
  const rows = [
    { label: "Waiting", value: waiting },
    { label: "Assigned", value: assigned },
    { label: "In Consultation", value: inConsultation },
    { label: "Completed", value: completed },
    { label: "Cancelled", value: cancelled }
  ];

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Queue Status Summary</h2>

      <div className="mt-5 space-y-3">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3"
          >
            <span className="text-sm text-slate-700">{row.label}</span>
            <span className="text-sm font-semibold text-slate-900">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QueueStatusSummaryCard;
