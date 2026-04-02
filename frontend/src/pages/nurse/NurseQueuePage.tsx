import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AssignDoctorModal from "../../components/nurse/AssignDoctorModal";
import QueueTable from "../../components/nurse/QueueTable";
import { usePolling } from "../../hooks/usePolling";
import { queueService } from "../../services/queueService";
import { userService } from "../../services/userService";
import { Patient } from "../../types/patient";
import { QueueEntry } from "../../types/queue";
import { User } from "../../types/user";
import { useAuthStore } from "../../store/authStore";

const HOSPITAL_ID = "HSP-001";

export function NurseQueuePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAuthStore((state) => state.user);

  const newlyCreatedPatient = (
    location.state as { newlyCreatedPatient?: Patient } | null
  )?.newlyCreatedPatient;

  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [doctors, setDoctors] = useState<User[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<QueueEntry | null>(null);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [pageError, setPageError] = useState<string | null>(null);

  const onlineDoctorsFirst = useMemo(
    () => [...doctors].sort((a, b) => Number(b.isOnline) - Number(a.isOnline)),
    [doctors]
  );

  const loadQueue = async () => {
    const data = await queueService.getQueue(HOSPITAL_ID);
    setQueue(data);
  };

  const loadDoctors = async () => {
    const data = await userService.getUsers(HOSPITAL_ID, "doctor");
    setDoctors(data);
  };

  useEffect(() => {
    const bootstrap = async () => {
      try {
        await Promise.all([loadQueue(), loadDoctors()]);
      } catch (cause: unknown) {
        if (
          typeof cause === "object" &&
          cause !== null &&
          "response" in cause &&
          typeof (cause as { response?: { data?: { message?: string } } }).response?.data
            ?.message === "string"
        ) {
          setPageError(
            (cause as { response?: { data?: { message?: string } } }).response?.data?.message ??
              "Failed to load queue page"
          );
        } else {
          setPageError("Failed to load queue page");
        }
      }
    };

    void bootstrap();
  }, []);

  usePolling(
    async () => {
      try {
        await Promise.all([loadQueue(), loadDoctors()]);
      } catch {
        // silent polling failure
      }
    },
    10000,
    true
  );

  useEffect(() => {
    const addNewlyCreatedPatientToQueue = async () => {
      if (!newlyCreatedPatient || !user) {
        return;
      }

      try {
        await queueService.createQueueEntry({
          hospitalId: HOSPITAL_ID,
          patientId: newlyCreatedPatient.patientId,
          assignedBy: user.userId,
          priority: "normal",
          reasonForVisit: "General consultation"
        });

        await loadQueue();
      } catch (cause: unknown) {
        if (
          typeof cause === "object" &&
          cause !== null &&
          "response" in cause &&
          typeof (cause as { response?: { data?: { message?: string } } }).response?.data
            ?.message === "string"
        ) {
          setPageError(
            (cause as { response?: { data?: { message?: string } } }).response?.data?.message ??
              "Failed to add patient to queue"
          );
        } else {
          setPageError("Failed to add patient to queue");
        }
      }
    };

    void addNewlyCreatedPatientToQueue();
  }, [newlyCreatedPatient, user]);

  const handleOpenAssignDoctor = (entry: QueueEntry) => {
    setSelectedEntry(entry);
    setIsAssignModalOpen(true);
  };

  const handleAssignDoctor = async (doctorId: string) => {
    if (!selectedEntry?._id) {
      return;
    }

    await queueService.assignDoctor(selectedEntry._id, doctorId);
    await loadQueue();

    setIsAssignModalOpen(false);
    setSelectedEntry(null);
  };

  const handleUpdateStatus = async (entryId: string, status: QueueEntry["status"]) => {
    await queueService.updateQueueStatus(entryId, status);
    await loadQueue();
  };

  const handleOpenPatientFolder = (patientId: string) => {
    navigate(`/nurse/patients/${patientId}`);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Patient Queue</h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage waiting patients and assign doctors.
        </p>
      </div>

      {pageError ? (
        <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
          {pageError}
        </div>
      ) : null}

      <QueueTable
        queue={queue}
        onAssignDoctor={handleOpenAssignDoctor}
        onUpdateStatus={handleUpdateStatus}
        onOpenPatientFolder={handleOpenPatientFolder}
      />

      <AssignDoctorModal
        isOpen={isAssignModalOpen}
        doctors={onlineDoctorsFirst}
        onClose={() => {
          setIsAssignModalOpen(false);
          setSelectedEntry(null);
        }}
        onAssign={handleAssignDoctor}
      />
    </div>
  );
}
