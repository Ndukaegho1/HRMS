import { Prescription } from "../../types/prescription";

interface PrescriptionHistoryProps {
  prescriptions: Prescription[];
}

export default function PrescriptionHistory({ prescriptions }: PrescriptionHistoryProps) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Prescription History</h2>

      <div className="mt-4 space-y-4">
        {prescriptions.length === 0 ? (
          <p className="text-sm text-slate-500">No prescriptions found.</p>
        ) : (
          prescriptions.map((prescription) => (
            <div
              key={prescription._id ?? prescription.consultationId}
              className="rounded-xl border p-4"
            >
              <div className="mb-3 text-xs text-slate-500">
                {new Date(prescription.issuedAt).toLocaleString()}
              </div>

              <div className="space-y-3">
                {prescription.medications.map((medication, index) => (
                  <div
                    key={`${prescription.consultationId}-${medication.drugName}-${index}`}
                    className="rounded-lg bg-slate-50 p-3"
                  >
                    <div className="text-sm font-semibold text-slate-900">{medication.drugName}</div>
                    <div className="mt-2 space-y-1 text-sm text-slate-600">
                      <div>Dosage: {medication.dosage}</div>
                      <div>Frequency: {medication.frequency}</div>
                      <div>Duration: {medication.duration}</div>
                      <div>Instructions: {medication.instructions || "-"}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 text-sm text-slate-600">
                <span className="font-medium text-slate-800">Notes:</span> {prescription.notes || "-"}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
