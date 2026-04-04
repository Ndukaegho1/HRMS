import { useCallback, useEffect, useMemo, useState } from "react";
import AdminConsultationFilters from "../../components/admin-consultations/AdminConsultationFilters";
import AdminConsultationTable from "../../components/admin-consultations/AdminConsultationTable";
import { usePolling } from "../../hooks/usePolling";
import { useSocketEvent } from "../../hooks/useSocketEvent";
import { consultationService } from "../../services/consultationService";
import { useAuthStore } from "../../store/authStore";
import { Consultation } from "../../types/consultation";
import { ConsultationRealtimePayload } from "../../types/realtime";

const resolveErrorMessage = (cause: unknown, fallback: string) => {
  if (
    typeof cause === "object" &&
    cause !== null &&
    "response" in cause &&
    typeof (cause as { response?: { data?: { message?: string } } }).response?.data?.message ===
      "string"
  ) {
    return (
      (cause as { response?: { data?: { message?: string } } }).response?.data?.message ?? fallback
    );
  }

  if (cause instanceof Error && cause.message) {
    return cause.message;
  }

  return fallback;
};

export function AdminConsultationsPage() {
  const authUser = useAuthStore((state) => state.user);
  const hospitalId = authUser?.hospitalId;

  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadConsultations = useCallback(async () => {
    if (!hospitalId) {
      setConsultations([]);
      setError("Hospital context is missing for the current session");
      setIsLoading(false);
      return;
    }

    try {
      const consultationData = await consultationService.getConsultations(hospitalId);
      setConsultations(consultationData);
      setError(null);
    } catch (cause: unknown) {
      setError(resolveErrorMessage(cause, "Failed to load consultations"));
    } finally {
      setIsLoading(false);
    }
  }, [hospitalId]);

  useEffect(() => {
    setIsLoading(true);
    void loadConsultations();
  }, [loadConsultations]);

  usePolling(loadConsultations, 15000, Boolean(hospitalId));

  useSocketEvent<ConsultationRealtimePayload>(
    "consultation.updated",
    () => {
      void loadConsultations();
    },
    Boolean(hospitalId)
  );

  useSocketEvent<ConsultationRealtimePayload>(
    "consultation.ended",
    () => {
      void loadConsultations();
    },
    Boolean(hospitalId)
  );

  const filteredConsultations = useMemo(() => {
    const query = search.trim().toLowerCase();

    return consultations.filter((consultation) => {
      const matchesSearch = query
        ? consultation.consultationId.toLowerCase().includes(query) ||
          consultation.patientId.toLowerCase().includes(query)
        : true;
      const matchesStatus = status === "all" ? true : consultation.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [consultations, search, status]);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Admin Consultations</h1>
        <p className="mt-2 text-sm text-slate-500">
          View hospital-wide consultation activity and status.
        </p>
      </div>

      {error ? (
        <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
      ) : null}

      {isLoading && !error ? (
        <div className="mb-6 rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
          Loading consultations...
        </div>
      ) : null}

      <div className="space-y-6">
        <AdminConsultationFilters
          search={search}
          status={status}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
        />

        <AdminConsultationTable consultations={filteredConsultations} />
      </div>
    </div>
  );
}
