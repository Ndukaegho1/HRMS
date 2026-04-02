import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import PatientDetailsCard from "../../components/patients/PatientDetailsCard";
import PatientFilesList from "../../components/patients/PatientFilesList";
import PatientHeader from "../../components/patients/PatientHeader";
import PrescriptionHistory from "../../components/patients/PrescriptionHistory";
import VisitTimeline from "../../components/patients/VisitTimeline";
import { fileService } from "../../services/fileService";
import { patientService } from "../../services/patientService";
import { prescriptionService } from "../../services/prescriptionService";
import { Patient, Visit } from "../../types/patient";
import { Prescription } from "../../types/prescription";
import { PatientFile } from "../../types/file";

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

  return fallback;
};

export function DoctorPatientFolderPage() {
  const { patientId } = useParams<{ patientId: string }>();

  const [patient, setPatient] = useState<Patient | null>(null);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [files, setFiles] = useState<PatientFile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPatientFolder = async () => {
      if (!patientId) {
        setIsLoading(false);
        setError("Patient ID is required");
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        const [patientData, visitsData, prescriptionsData, filesData] = await Promise.all([
          patientService.getPatientById(patientId),
          patientService.getVisitsByPatientId(patientId),
          prescriptionService.getPrescriptionsByPatientId(patientId),
          fileService.getFilesByPatientId(patientId)
        ]);

        setPatient(patientData);
        setVisits(visitsData);
        setPrescriptions(prescriptionsData);
        setFiles(filesData);
      } catch (cause: unknown) {
        setError(resolveErrorMessage(cause, "Failed to load patient folder"));
      } finally {
        setIsLoading(false);
      }
    };

    void loadPatientFolder();
  }, [patientId]);

  const quickSummary = useMemo(() => {
    const completedVisits = visits.filter((visit) => visit.status === "completed").length;
    return {
      totalVisits: visits.length,
      completedVisits,
      pendingVisits: visits.length - completedVisits,
      prescriptions: prescriptions.length,
      files: files.length
    };
  }, [visits, prescriptions.length, files.length]);

  return (
    <div className="space-y-6">
      <PatientHeader patient={patient} />

      {error ? (
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
      ) : null}

      <div className="rounded-2xl border bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Quick Summary</h2>
        <div className="mt-4 grid gap-3 text-sm md:grid-cols-2 xl:grid-cols-5">
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Total Visits</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{quickSummary.totalVisits}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Completed Visits</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {quickSummary.completedVisits}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Pending Visits</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{quickSummary.pendingVisits}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Prescriptions</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{quickSummary.prescriptions}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs text-slate-500">Uploaded Files</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{quickSummary.files}</p>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="rounded-xl bg-white px-4 py-10 text-center text-sm text-slate-500 shadow-sm">
          Loading patient folder...
        </div>
      ) : (
        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <PatientDetailsCard patient={patient} />
            <PrescriptionHistory prescriptions={prescriptions} />
            <PatientFilesList files={files} />
          </div>

          <div>
            <VisitTimeline visits={visits} />
          </div>
        </div>
      )}
    </div>
  );
}
