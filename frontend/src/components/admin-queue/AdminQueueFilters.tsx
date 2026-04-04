import { ChangeEvent } from "react";

interface AdminQueueFiltersProps {
  search: string;
  status: string;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

const AdminQueueFilters = ({
  search,
  status,
  onSearchChange,
  onStatusChange
}: AdminQueueFiltersProps) => {
  return (
    <div className="grid gap-4 rounded-2xl border bg-white p-5 shadow-sm md:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Search by Patient ID</label>
        <input
          type="text"
          value={search}
          onChange={(event: ChangeEvent<HTMLInputElement>) => onSearchChange(event.target.value)}
          placeholder="Enter patient ID"
          className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">Filter by Status</label>
        <select
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
          className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="waiting">Waiting</option>
          <option value="assigned">Assigned</option>
          <option value="in_consultation">In Consultation</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>
    </div>
  );
};

export default AdminQueueFilters;
