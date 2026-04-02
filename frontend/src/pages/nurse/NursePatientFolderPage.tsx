import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import PatientDetailsCard from "../../components/patients/PatientDetailsCard";
import PatientFilesManager from "../../components/patients/PatientFilesManager";
import PatientHeader from "../../components/patients/PatientHeader";
import PrescriptionHistory from "../../components/patients/PrescriptionHistory";
import VisitTimeline from "../../components/patients/VisitTimeline";
import { useAuthStore } from "../../store/authStore";
import { fileService } from "../../services/fileService";
import { patientService } from "../../services/patientService";
import { prescriptionService } from "../../services/prescriptionService";
import { Patient, Visit } from "../../types/patient";
import { Prescription } from "../../types/prescription";
import { FileCategory, PatientFile } from "../../types/file";

const HOSPITAL_ID = "HSP-001";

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

export function NursePatientFolderPage() {
  const { patientId } = useParams<{ patientId: string }>();
  const user = useAuthStore((state) => state.user);

  const [patient, setPatient] = useState<Patient | null>(null);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [files, setFiles] = useState<PatientFile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadPatientFolder = async (targetPatientId: string) => {
    const [patientData, visitsData, prescriptionsData, filesData] = await Promise.all([
      patientService.getPatientById(targetPatientId),
      patientService.getVisitsByPatientId(targetPatientId),
      prescriptionService.getPrescriptionsByPatientId(targetPatientId),
      fileService.getFilesByPatientId(targetPatientId)
    ]);

    setPatient(patientData);
    setVisits(visitsData);
    setPrescriptions(prescriptionsData);
    setFiles(filesData);
  };

  const loadPatientFiles = async (targetPatientId: string) => {
    const filesData = await fileService.getFilesByPatientId(targetPatientId);
    setFiles(filesData);
  };

  useEffect(() => {
    const init = async () => {
      if (!patientId) {
        setIsLoading(false);
        setError("Patient ID is required");
        return;
      }

      try {
        setIsLoading(true);
        setError(null);
        await loadPatientFolder(patientId);
      } catch (cause: unknown) {
        setError(resolveErrorMessage(cause, "Failed to load patient folder"));
      } finally {
        setIsLoading(false);
      }
    };

    void init();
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

  const handleUpload = async (payload: {
    file: File;
    fileCategory: FileCategory;
    consultationId?: string;
  }) => {
    if (!patientId) {
      throw new Error("Patient ID is required");
    }

    if (!user) {
      throw new Error("Authenticated user is required");
    }

    setIsUploading(true);

    try {
      await fileService.uploadPatientFile({
        file: payload.file,
        hospitalId: HOSPITAL_ID,
        patientId,
        consultationId: payload.consultationId,
        uploadedBy: user.userId,
        fileCategory: payload.fileCategory
      });

      await loadPatientFiles(patientId);
    } finally {
      setIsUploading(false);
    }
  };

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
            <PatientFilesManager
              files={files}
              visits={visits}
              onUpload={handleUpload}
              isUploading={isUploading}
            />
          </div>

          <div>
            <VisitTimeline visits={visits} />
          </div>
        </div>
      )}
    </div>
  );
}
