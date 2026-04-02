import { Link } from "react-router-dom";

export function NurseDashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Nurse Dashboard</h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage patient intake and queue operations.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Link
          to="/nurse/patients/register"
          className="rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md"
        >
          <h2 className="text-lg font-semibold text-slate-900">Register Patient</h2>
          <p className="mt-2 text-sm text-slate-500">
            Create a new patient folder and basic record.
          </p>
        </Link>

        <Link
          to="/nurse/queue"
          className="rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-md"
        >
          <h2 className="text-lg font-semibold text-slate-900">Manage Queue</h2>
          <p className="mt-2 text-sm text-slate-500">
            Add patients to queue and assign doctors.
          </p>
        </Link>
      </div>
    </div>
  );
}
