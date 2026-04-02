import { Prescription } from "../../types/prescription";

interface PrescriptionViewerProps {
  prescription: Prescription | null;
}

export default function PrescriptionViewer({ prescription }: PrescriptionViewerProps) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Saved Prescription</h2>

      <div className="mt-4">
        {!prescription ? (
          <p className="text-sm text-slate-500">No prescription saved yet.</p>
        ) : (
          <div className="space-y-4">
            {prescription.medications.map((medication, index) => (
              <div key={index} className="rounded-xl border p-4">
                <div className="text-sm font-semibold text-slate-800">{medication.drugName}</div>
                <div className="mt-2 space-y-1 text-sm text-slate-600">
                  <p>
                    <span className="font-medium text-slate-800">Dosage:</span> {medication.dosage}
                  </p>
                  <p>
                    <span className="font-medium text-slate-800">Frequency:</span>{" "}
                    {medication.frequency}
                  </p>
                  <p>
                    <span className="font-medium text-slate-800">Duration:</span>{" "}
                    {medication.duration}
                  </p>
                  <p>
                    <span className="font-medium text-slate-800">Instructions:</span>{" "}
                    {medication.instructions || "-"}
                  </p>
                </div>
              </div>
            ))}

            <div className="rounded-xl border p-4">
              <h3 className="text-sm font-semibold text-slate-800">Notes</h3>
              <p className="mt-2 text-sm text-slate-600">{prescription.notes || "-"}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

