interface AvailabilityToggleCardProps {
  isOnline: boolean;
  isUpdating?: boolean;
  onToggle: (nextValue: boolean) => Promise<void>;
}

export default function AvailabilityToggleCard({
  isOnline,
  isUpdating = false,
  onToggle
}: AvailabilityToggleCardProps) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Availability Status</h2>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div>
          <div className="text-sm font-medium text-slate-800">
            {isOnline ? "You are Online" : "You are Offline"}
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Nurses can assign patients to you when you are online.
          </p>
        </div>

        <button
          type="button"
          disabled={isUpdating}
          onClick={() => void onToggle(!isOnline)}
          className={`rounded-xl px-4 py-3 text-sm font-medium text-white disabled:opacity-60 ${
            isOnline ? "bg-green-600" : "bg-[#153585]"
          }`}
        >
          {isUpdating ? "Updating..." : isOnline ? "Go Offline" : "Go Online"}
        </button>
      </div>
    </div>
  );
}
