import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DoctorQueueList from "../../components/doctor/DoctorQueueList";
import { usePolling } from "../../hooks/usePolling";
import { consultationService } from "../../services/consultationService";
import { queueService } from "../../services/queueService";
import { QueueEntry } from "../../types/queue";
import { useAuthStore } from "../../store/authStore";

const HOSPITAL_ID = "HSP-001";

export function DoctorQueuePage() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);

  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [error, setError] = useState<string | null>(null);

  const loadQueue = async () => {
    if (!user) {
      return;
    }

    const data = await queueService.getQueue(undefined, user.userId);
    setQueue(data);
  };

  useEffect(() => {
    const bootstrap = async () => {
      try {
        await loadQueue();
      } catch (cause: unknown) {
        if (
          typeof cause === "object" &&
          cause !== null &&
          "response" in cause &&
          typeof (cause as { response?: { data?: { message?: string } } }).response?.data
            ?.message === "string"
        ) {
          setError(
            (cause as { response?: { data?: { message?: string } } }).response?.data?.message ??
              "Failed to load doctor queue"
          );
        } else {
          setError("Failed to load doctor queue");
        }
      }
    };

    void bootstrap();
  }, [user]);

  usePolling(
    async () => {
      try {
        await loadQueue();
      } catch {
        // silent polling failure
      }
    },
    10000,
    Boolean(user?.userId)
  );

  const handleStartConsultation = async (entry: QueueEntry) => {
    if (!user || !entry._id) {
      return;
    }

    try {
      await queueService.updateQueueStatus(entry._id, "in_consultation");

      const consultation = await consultationService.createConsultation({
        hospitalId: HOSPITAL_ID,
        patientId: entry.patientId,
        doctorId: user.userId,
        queueId: entry._id,
        departmentId: entry.departmentId,
        consultationType: "remote"
      });

      await consultationService.startConsultation(consultation.consultationId, {
        videoProvider: "agora"
      });

      navigate(`/doctor/consultations/${consultation.consultationId}`);
    } catch (cause: unknown) {
      if (
        typeof cause === "object" &&
        cause !== null &&
        "response" in cause &&
        typeof (cause as { response?: { data?: { message?: string } } }).response?.data
          ?.message === "string"
      ) {
        setError(
          (cause as { response?: { data?: { message?: string } } }).response?.data?.message ??
            "Failed to start consultation"
        );
      } else {
        setError("Failed to start consultation");
      }
    }
  };

  const handleOpenPatientFolder = (patientId: string) => {
    navigate(`/doctor/patients/${patientId}`);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Assigned Queue</h1>
        <p className="mt-2 text-sm text-slate-500">
          Start and manage consultations assigned to you.
        </p>
      </div>

      {error ? (
        <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
      ) : null}

      <DoctorQueueList
        queue={queue}
        onStartConsultation={handleStartConsultation}
        onOpenPatientFolder={handleOpenPatientFolder}
      />
    </div>
  );
}
