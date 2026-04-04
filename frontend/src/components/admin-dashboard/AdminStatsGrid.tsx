import ClickableAdminStatCard from "./ClickableAdminStatCard";

interface AdminStatsGridProps {
  doctorCount: number;
  nurseCount: number;
  patientCount: number;
  waitingQueueCount: number;
  inConsultationCount: number;
  completedConsultationCount: number;
}

const AdminStatsGrid = ({
  doctorCount,
  nurseCount,
  patientCount,
  waitingQueueCount,
  inConsultationCount,
  completedConsultationCount
}: AdminStatsGridProps) => {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <ClickableAdminStatCard label="Doctors" value={doctorCount} to="/admin/doctors" />
      <ClickableAdminStatCard label="Nurses" value={nurseCount} to="/admin/nurses" />
      <ClickableAdminStatCard label="Patients" value={patientCount} to="/admin/patients" />
      <ClickableAdminStatCard label="Waiting Queue" value={waitingQueueCount} to="/admin/queue" />
      <ClickableAdminStatCard
        label="In Consultation"
        value={inConsultationCount}
        to="/admin/consultations"
      />
      <ClickableAdminStatCard
        label="Completed Consultations"
        value={completedConsultationCount}
        to="/admin/consultations"
      />
    </div>
  );
};

export default AdminStatsGrid;
