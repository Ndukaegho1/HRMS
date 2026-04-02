import { Visit } from "../../types/patient";

interface VisitCardProps {
  visit: Visit;
}

export default function VisitCard({ visit }: VisitCardProps) {
  return (
    <div className="rounded-xl border p-4">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div className="text-sm font-semibold text-slate-900">
          Consultation: {visit.consultationId}
        </div>
        <div className="text-xs text-slate-500">{new Date(visit.visitDate).toLocaleString()}</div>
      </div>

      <div className="mt-3 space-y-2 text-sm text-slate-600">
        <div>
          <span className="font-medium text-slate-800">Symptoms:</span>{" "}
          {visit.symptoms?.length ? visit.symptoms.join(", ") : "-"}
        </div>
        <div>
          <span className="font-medium text-slate-800">Diagnosis:</span> {visit.diagnosis || "-"}
        </div>
        <div>
          <span className="font-medium text-slate-800">Notes:</span> {visit.notes || "-"}
        </div>
        <div>
          <span className="font-medium text-slate-800">Status:</span> {visit.status}
        </div>
      </div>

      <div className="mt-4 grid gap-2 text-sm text-slate-600 md:grid-cols-2">
        <div>
          <span className="font-medium text-slate-800">Blood Pressure:</span>{" "}
          {visit.vitals?.bloodPressure || "-"}
        </div>
        <div>
          <span className="font-medium text-slate-800">Temperature:</span>{" "}
          {visit.vitals?.temperature ?? "-"}
        </div>
        <div>
          <span className="font-medium text-slate-800">Heart Rate:</span>{" "}
          {visit.vitals?.heartRate ?? "-"}
        </div>
        <div>
          <span className="font-medium text-slate-800">Oxygen:</span>{" "}
          {visit.vitals?.oxygenSaturation ?? "-"}
        </div>
      </div>
    </div>
  );
}
