import { useCallback, useEffect, useMemo, useState } from "react";
import AdminStatsGrid from "../../components/admin-dashboard/AdminStatsGrid";
import ConsultationStatusSummaryCard from "../../components/admin-dashboard/ConsultationStatusSummaryCard";
import DashboardDonutChartCard from "../../components/admin-dashboard/DashboardDonutChartCard";
import QueueStatusSummaryCard from "../../components/admin-dashboard/QueueStatusSummaryCard";
import RecentActivityFeedCard, {
  ActivityFeedItem
} from "../../components/admin-dashboard/RecentActivityFeedCard";
import RecentConsultationsCard from "../../components/admin-dashboard/RecentConsultationsCard";
import RecentPatientsCard from "../../components/admin-dashboard/RecentPatientsCard";
import { usePolling } from "../../hooks/usePolling";
import { consultationService } from "../../services/consultationService";
import { patientService } from "../../services/patientService";
import { queueService } from "../../services/queueService";
import { userService } from "../../services/userService";
import { useAuthStore } from "../../store/authStore";
import { Consultation } from "../../types/consultation";
import { Patient } from "../../types/patient";
import { QueueEntry } from "../../types/queue";
import { User } from "../../types/user";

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

const getTimeValue = (date?: string) => {
  if (!date) {
    return 0;
  }

  const parsed = new Date(date).getTime();
  return Number.isNaN(parsed) ? 0 : parsed;
};

export function AdminDashboardPage() {
  const authUser = useAuthStore((state) => state.user);
  const hospitalId = authUser?.hospitalId;

  const [doctors, setDoctors] = useState<User[]>([]);
  const [nurses, setNurses] = useState<User[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [queueEntries, setQueueEntries] = useState<QueueEntry[]>([]);
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    if (!hospitalId) {
      setDoctors([]);
      setNurses([]);
      setPatients([]);
      setQueueEntries([]);
      setConsultations([]);
      setError("Hospital context is missing for the current session");
      setIsLoading(false);
      return;
    }

    try {
      const [doctorData, nurseData, patientData, queueData, consultationData] = await Promise.all([
        userService.getUsers(hospitalId, "doctor"),
        userService.getUsers(hospitalId, "nurse"),
        patientService.getPatients(hospitalId),
        queueService.getQueue(hospitalId),
        consultationService.getConsultations(hospitalId)
      ]);

      setDoctors(doctorData);
      setNurses(nurseData);
      setPatients(patientData);
      setQueueEntries(queueData);
      setConsultations(consultationData);
      setError(null);
    } catch (cause: unknown) {
      setError(resolveErrorMessage(cause, "Failed to load admin dashboard"));
    } finally {
      setIsLoading(false);
    }
  }, [hospitalId]);

  useEffect(() => {
    setIsLoading(true);
    void loadDashboard();
  }, [loadDashboard]);

  usePolling(loadDashboard, 20000, Boolean(hospitalId));

  const queueSummary = useMemo(() => {
    return {
      waiting: queueEntries.filter((item) => item.status === "waiting").length,
      assigned: queueEntries.filter((item) => item.status === "assigned").length,
      inConsultation: queueEntries.filter((item) => item.status === "in_consultation").length,
      completed: queueEntries.filter((item) => item.status === "completed").length,
      cancelled: queueEntries.filter((item) => item.status === "cancelled").length
    };
  }, [queueEntries]);

  const consultationSummary = useMemo(() => {
    return {
      waiting: consultations.filter((item) => item.status === "waiting").length,
      inProgress: consultations.filter((item) => item.status === "in_progress").length,
      completed: consultations.filter((item) => item.status === "completed").length,
      cancelled: consultations.filter((item) => item.status === "cancelled").length
    };
  }, [consultations]);

  const recentPatients = useMemo(() => {
    return [...patients]
      .sort((a, b) => getTimeValue(b.createdAt) - getTimeValue(a.createdAt))
      .slice(0, 5);
  }, [patients]);

  const recentConsultations = useMemo(() => {
    return [...consultations]
      .sort((a, b) => getTimeValue(b.createdAt) - getTimeValue(a.createdAt))
      .slice(0, 5);
  }, [consultations]);

  const queueChartData = useMemo(
    () => [
      { name: "Waiting", value: queueSummary.waiting },
      { name: "Assigned", value: queueSummary.assigned },
      { name: "In Consultation", value: queueSummary.inConsultation },
      { name: "Completed", value: queueSummary.completed },
      { name: "Cancelled", value: queueSummary.cancelled }
    ],
    [queueSummary]
  );

  const consultationChartData = useMemo(
    () => [
      { name: "Waiting", value: consultationSummary.waiting },
      { name: "In Progress", value: consultationSummary.inProgress },
      { name: "Completed", value: consultationSummary.completed },
      { name: "Cancelled", value: consultationSummary.cancelled }
    ],
    [consultationSummary]
  );

  const recentActivity = useMemo<ActivityFeedItem[]>(() => {
    const patientItems: ActivityFeedItem[] = [...patients]
      .sort((a, b) => getTimeValue(b.createdAt) - getTimeValue(a.createdAt))
      .slice(0, 5)
      .map((patient) => ({
        id: `patient-${patient.patientId}`,
        title: "Patient registered",
        description: `${patient.fullName} was added to the hospital system.`,
        timestamp: patient.createdAt
      }));

    const consultationItems: ActivityFeedItem[] = [...consultations]
      .sort((a, b) => getTimeValue(b.updatedAt || b.createdAt) - getTimeValue(a.updatedAt || a.createdAt))
      .slice(0, 5)
      .map((consultation) => ({
        id: `consultation-${consultation.consultationId}`,
        title:
          consultation.status === "completed"
            ? "Consultation completed"
            : consultation.status === "in_progress"
              ? "Consultation started"
              : consultation.status === "cancelled"
                ? "Consultation cancelled"
                : "Consultation created",
        description: `${consultation.consultationId} for patient ${consultation.patientId}.`,
        timestamp: consultation.updatedAt || consultation.createdAt
      }));

    return [...patientItems, ...consultationItems]
      .sort((a, b) => getTimeValue(b.timestamp) - getTimeValue(a.timestamp))
      .slice(0, 8);
  }, [patients, consultations]);

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Admin Dashboard</h1>
        <p className="mt-2 text-sm text-slate-500">
          Live hospital summary across staff, patients, queue, and consultations.
        </p>
      </div>

      {error ? (
        <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
      ) : null}

      {isLoading && !error ? (
        <div className="mb-6 rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
          Loading dashboard...
        </div>
      ) : null}

      <div className="space-y-6">
        <AdminStatsGrid
          doctorCount={doctors.length}
          nurseCount={nurses.length}
          patientCount={patients.length}
          waitingQueueCount={queueSummary.waiting}
          inConsultationCount={queueSummary.inConsultation}
          completedConsultationCount={consultationSummary.completed}
        />

        <div className="grid gap-6 xl:grid-cols-2">
          <DashboardDonutChartCard title="Queue Distribution" data={queueChartData} />
          <DashboardDonutChartCard title="Consultation Distribution" data={consultationChartData} />
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <QueueStatusSummaryCard
            waiting={queueSummary.waiting}
            assigned={queueSummary.assigned}
            inConsultation={queueSummary.inConsultation}
            completed={queueSummary.completed}
            cancelled={queueSummary.cancelled}
          />

          <ConsultationStatusSummaryCard
            waiting={consultationSummary.waiting}
            inProgress={consultationSummary.inProgress}
            completed={consultationSummary.completed}
            cancelled={consultationSummary.cancelled}
          />
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <RecentPatientsCard patients={recentPatients} />
          <RecentConsultationsCard consultations={recentConsultations} />
        </div>

        <RecentActivityFeedCard items={recentActivity} />
      </div>
    </div>
  );
}
