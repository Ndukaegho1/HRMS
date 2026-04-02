import { useEffect, useState } from "react";
import { Medication } from "../../types/prescription";

interface PrescriptionFormProps {
  onSubmit: (payload: { notes?: string; medications: Medication[] }) => Promise<void>;
  isSubmitting?: boolean;
  initialNotes?: string;
  initialMedications?: Medication[];
}

const emptyMedication: Medication = {
  drugName: "",
  dosage: "",
  frequency: "",
  duration: "",
  instructions: ""
};

export default function PrescriptionForm({
  onSubmit,
  isSubmitting = false,
  initialNotes = "",
  initialMedications = [emptyMedication]
}: PrescriptionFormProps) {
  const [notes, setNotes] = useState(initialNotes);
  const [medications, setMedications] = useState<Medication[]>(
    initialMedications.length > 0 ? initialMedications : [emptyMedication]
  );

  useEffect(() => {
    setNotes(initialNotes);
    setMedications(initialMedications.length > 0 ? initialMedications : [emptyMedication]);
  }, [initialNotes, initialMedications]);

  const updateMedication = (index: number, field: keyof Medication, value: string) => {
    setMedications((previous) =>
      previous.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      )
    );
  };

  const addMedication = () => {
    setMedications((previous) => [...previous, { ...emptyMedication }]);
  };

  const removeMedication = (index: number) => {
    setMedications((previous) =>
      previous.length === 1 ? previous : previous.filter((_, itemIndex) => itemIndex !== index)
    );
  };

  const handleSubmit = async () => {
    const cleaned = medications.filter(
      (item) =>
        item.drugName.trim() &&
        item.dosage.trim() &&
        item.frequency.trim() &&
        item.duration.trim()
    );

    if (cleaned.length === 0) {
      return;
    }

    await onSubmit({
      notes: notes.trim() || undefined,
      medications: cleaned
    });
  };

  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Prescription</h2>

      <div className="mt-4 space-y-5">
        {medications.map((medication, index) => (
          <div key={index} className="rounded-xl border p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">Medication {index + 1}</h3>
              <button
                type="button"
                onClick={() => removeMedication(index)}
                className="text-xs text-red-600"
              >
                Remove
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <input
                className="w-full rounded-xl border px-4 py-3 outline-none"
                placeholder="Drug name"
                value={medication.drugName}
                onChange={(event) => updateMedication(index, "drugName", event.target.value)}
              />

              <input
                className="w-full rounded-xl border px-4 py-3 outline-none"
                placeholder="Dosage"
                value={medication.dosage}
                onChange={(event) => updateMedication(index, "dosage", event.target.value)}
              />

              <input
                className="w-full rounded-xl border px-4 py-3 outline-none"
                placeholder="Frequency"
                value={medication.frequency}
                onChange={(event) => updateMedication(index, "frequency", event.target.value)}
              />

              <input
                className="w-full rounded-xl border px-4 py-3 outline-none"
                placeholder="Duration"
                value={medication.duration}
                onChange={(event) => updateMedication(index, "duration", event.target.value)}
              />

              <div className="md:col-span-2">
                <input
                  className="w-full rounded-xl border px-4 py-3 outline-none"
                  placeholder="Instructions"
                  value={medication.instructions || ""}
                  onChange={(event) => updateMedication(index, "instructions", event.target.value)}
                />
              </div>
            </div>
          </div>
        ))}

        <button type="button" onClick={addMedication} className="rounded-xl border px-4 py-3 text-sm">
          Add Medication
        </button>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-800">Prescription Notes</label>
          <textarea
            className="min-h-[120px] w-full rounded-xl border px-4 py-3 outline-none"
            placeholder="Additional prescription notes..."
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="rounded-xl bg-[#153585] px-4 py-3 text-white disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : "Save Prescription"}
        </button>
      </div>
    </div>
  );
}

