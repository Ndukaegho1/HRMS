import { Visit } from "../../types/patient";
import VisitCard from "./VisitCard";

interface VisitTimelineProps {
  visits: Visit[];
}

export default function VisitTimeline({ visits }: VisitTimelineProps) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Visit History</h2>

      <div className="mt-4 space-y-4">
        {visits.length === 0 ? (
          <p className="text-sm text-slate-500">No visits recorded yet.</p>
        ) : (
          visits.map((visit) => <VisitCard key={visit._id ?? visit.consultationId} visit={visit} />)
        )}
      </div>
    </div>
  );
}
