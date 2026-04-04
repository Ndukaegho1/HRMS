interface AdminStatCardProps {
  label: string;
  value: string | number;
  helperText?: string;
}

const AdminStatCard = ({ label, value, helperText }: AdminStatCardProps) => {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-3 text-3xl font-semibold text-slate-900">{value}</div>
      {helperText ? <div className="mt-2 text-sm text-slate-500">{helperText}</div> : null}
    </div>
  );
};

export default AdminStatCard;
