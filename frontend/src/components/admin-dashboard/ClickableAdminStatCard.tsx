import { useNavigate } from "react-router-dom";

interface ClickableAdminStatCardProps {
  label: string;
  value: string | number;
  helperText?: string;
  to?: string;
}

const ClickableAdminStatCard = ({ label, value, helperText, to }: ClickableAdminStatCardProps) => {
  const navigate = useNavigate();
  const isClickable = Boolean(to);

  return (
    <button
      type="button"
      onClick={() => {
        if (to) {
          navigate(to);
        }
      }}
      className={`w-full rounded-2xl border bg-white p-5 text-left shadow-sm transition ${
        isClickable ? "hover:-translate-y-0.5 hover:shadow-md" : ""
      }`}
    >
      <div className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-3 text-3xl font-semibold text-slate-900">{value}</div>
      {helperText ? <div className="mt-2 text-sm text-slate-500">{helperText}</div> : null}
    </button>
  );
};

export default ClickableAdminStatCard;
