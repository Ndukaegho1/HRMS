import { useCallback, useEffect, useMemo, useState } from "react";
import AdminQueueFilters from "../../components/admin-queue/AdminQueueFilters";
import AdminQueueTable from "../../components/admin-queue/AdminQueueTable";
import { useSocketEvent } from "../../hooks/useSocketEvent";
import { usePolling } from "../../hooks/usePolling";
import { queueService } from "../../services/queueService";
import { useAuthStore } from "../../store/authStore";
import { QueueEntry } from "../../types/queue";
import { QueueRealtimePayload } from "../../types/realtime";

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

export function AdminQueuePage() {
  const authUser = useAuthStore((state) => state.user);
  const hospitalId = authUser?.hospitalId;

  const [queueEntries, setQueueEntries] = useState<QueueEntry[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadQueue = useCallback(async () => {
    if (!hospitalId) {
      setQueueEntries([]);
      setError("Hospital context is missing for the current session");
      setIsLoading(false);
      return;
    }

    try {
      const queueData = await queueService.getQueue(hospitalId);
      setQueueEntries(queueData);
      setError(null);
    } catch (cause: unknown) {
      setError(resolveErrorMessage(cause, "Failed to load queue"));
    } finally {
      setIsLoading(false);
    }
  }, [hospitalId]);

  useEffect(() => {
    setIsLoading(true);
    void loadQueue();
  }, [loadQueue]);

  usePolling(loadQueue, 15000, Boolean(hospitalId));

  useSocketEvent<QueueRealtimePayload>(
    "queue.updated",
    () => {
      void loadQueue();
    },
    Boolean(hospitalId)
  );

  useSocketEvent<QueueRealtimePayload>(
    "queue.created",
    () => {
      void loadQueue();
    },
    Boolean(hospitalId)
  );

  const filteredEntries = useMemo(() => {
    return queueEntries.filter((entry) => {
      const matchesSearch = search
        ? entry.patientId.toLowerCase().includes(search.trim().toLowerCase())
        : true;
      const matchesStatus = status === "all" ? true : entry.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [queueEntries, search, status]);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Admin Queue</h1>
        <p className="mt-2 text-sm text-slate-500">
          View live patient queue status across the hospital.
        </p>
      </div>

      {error ? (
        <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
      ) : null}

      {isLoading && !error ? (
        <div className="mb-6 rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
          Loading queue entries...
        </div>
      ) : null}

      <div className="space-y-6">
        <AdminQueueFilters
          search={search}
          status={status}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
        />

        <AdminQueueTable entries={filteredEntries} />
      </div>
    </div>
  );
}
