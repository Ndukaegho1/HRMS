import { useState } from "react";
import { User } from "../../types/user";

interface AssignDoctorModalProps {
  isOpen: boolean;
  doctors: User[];
  onClose: () => void;
  onAssign: (doctorId: string) => Promise<void>;
}

export default function AssignDoctorModal({
  isOpen,
  doctors,
  onClose,
  onAssign
}: AssignDoctorModalProps) {
  const [selectedDoctorId, setSelectedDoctorId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) {
    return null;
  }

  const handleAssign = async () => {
    if (!selectedDoctorId) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onAssign(selectedDoctorId);
      setSelectedDoctorId("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">
        <h2 className="text-lg font-semibold text-slate-900">Assign Doctor</h2>
        <p className="mt-2 text-sm text-slate-500">Select a doctor for this patient.</p>

        <div className="mt-5">
          <select
            className="w-full rounded-xl border px-4 py-3 outline-none"
            value={selectedDoctorId}
            onChange={(event) => setSelectedDoctorId(event.target.value)}
          >
            <option value="">Select doctor</option>
            {doctors.map((doctor) => (
              <option key={doctor.userId} value={doctor.userId}>
                {doctor.fullName} {doctor.isOnline ? "(Online)" : "(Offline)"}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button className="rounded-xl border px-4 py-2 text-sm" onClick={onClose}>
            Cancel
          </button>
          <button
            className="rounded-xl bg-[#153585] px-4 py-2 text-sm text-white disabled:opacity-60"
            disabled={!selectedDoctorId || isSubmitting}
            onClick={handleAssign}
          >
            {isSubmitting ? "Assigning..." : "Assign"}
          </button>
        </div>
      </div>
    </div>
  );
}

