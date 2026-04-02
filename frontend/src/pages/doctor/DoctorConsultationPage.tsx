import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import VideoConsultationPanel from "../../components/consultation/VideoConsultationPanel";
import ConsultationNotesEditor from "../../components/doctor/ConsultationNotesEditor";
import ConsultationSummaryEditor from "../../components/doctor/ConsultationSummaryEditor";
import PrescriptionForm from "../../components/doctor/PrescriptionForm";
import PrescriptionViewer from "../../components/doctor/PrescriptionViewer";
import { consultationService } from "../../services/consultationService";
import { patientService } from "../../services/patientService";
import { prescriptionService } from "../../services/prescriptionService";
import { queueService } from "../../services/queueService";
import { Consultation, ConsultationNote } from "../../types/consultation";
import { Visit } from "../../types/patient";
import { Medication, Prescription } from "../../types/prescription";
import { useAuthStore } from "../../store/authStore";

export function DoctorConsultationPage() {
  const { consultationId } = useParams<{ consultationId: string }>();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);

  const [consultation, setConsultation] = useState<Consultation | null>(null);
  const [notes, setNotes] = useState<ConsultationNote[]>([]);
  const [visit, setVisit] = useState<Visit | null>(null);
  const [prescription, setPrescription] = useState<Prescription | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSavingPrescription, setIsSavingPrescription] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [isInCall, setIsInCall] = useState(false);
  const [connectionState, setConnectionState] = useState<
    "idle" | "connecting" | "connected" | "disconnected"
  >("idle");

  const loadConsultation = async () => {
    if (!consultationId) {
      return;
    }
    const data = await consultationService.getConsultationById(consultationId);
    setConsultation(data);
  };

  const loadNotes = async () => {
    if (!consultationId) {
      return;
    }
    const data = await consultationService.getConsultationNotes(consultationId);
    setNotes(data);
  };

  const loadVisit = async () => {
    if (!consultationId) {
      return;
    }

    try {
      const data = await patientService.getVisitByConsultationId(consultationId);
      setVisit(data);
    } catch {
      setVisit(null);
    }
  };

  const loadPrescription = async () => {
    if (!consultationId) {
      return;
    }

    try {
      const data = await prescriptionService.getPrescriptionByConsultationId(consultationId);
      setPrescription(data);
    } catch {
      setPrescription(null);
    }
  };

  useEffect(() => {
    const bootstrap = async () => {
      try {
        await Promise.all([loadConsultation(), loadNotes(), loadVisit(), loadPrescription()]);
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
              "Failed to load consultation"
          );
        } else {
          setError("Failed to load consultation");
        }
      }
    };

    void bootstrap();
  }, [consultationId]);

  const handleSaveNote = async (payload: {
    noteType: "note" | "diagnosis" | "instruction";
    content: string;
  }) => {
    if (!consultation || !user) {
      return;
    }

    await consultationService.createConsultationNote({
      consultationId: consultation.consultationId,
      patientId: consultation.patientId,
      doctorId: user.userId,
      noteType: payload.noteType,
      content: payload.content
    });

    await loadNotes();
  };

  const handleSaveSummary = async (summary: string) => {
    if (!consultationId) {
      return;
    }
    await consultationService.updateConsultationSummary(consultationId, summary);
    await loadConsultation();
  };

  const handleSavePrescription = async (payload: {
    notes?: string;
    medications: Medication[];
  }) => {
    if (!consultation || !user) {
      return;
    }

    setIsSavingPrescription(true);

    try {
      if (prescription?._id) {
        await prescriptionService.updatePrescription(prescription._id, {
          notes: payload.notes,
          medications: payload.medications
        });
      } else {
        await prescriptionService.createPrescription({
          hospitalId: consultation.hospitalId,
          patientId: consultation.patientId,
          consultationId: consultation.consultationId,
          doctorId: user.userId,
          issuedAt: new Date().toISOString(),
          notes: payload.notes,
          medications: payload.medications
        });
      }

      await loadPrescription();
    } finally {
      setIsSavingPrescription(false);
    }
  };

  const handleEndConsultation = async (summary: string) => {
    if (!consultationId || !consultation) {
      return;
    }

    await consultationService.endConsultation(consultationId, { summary });

    if (consultation.queueId) {
      await queueService.updateQueueStatus(consultation.queueId, "completed");
    }

    if (visit) {
      await patientService.updateVisit(consultationId, {
        status: "completed"
      });
    }

    navigate("/doctor/queue", { replace: true });
  };

  const handleJoinCall = async () => {
    setConnectionState("connecting");

    await new Promise((resolve) => setTimeout(resolve, 700));

    setIsInCall(true);
    setConnectionState("connected");
  };

  const handleLeaveCall = async () => {
    setIsInCall(false);
    setConnectionState("disconnected");
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const handleToggleCamera = () => {
    setIsCameraOff((prev) => !prev);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-slate-900">Consultation Session</h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage doctor notes, summary, prescription, and consultation progress.
        </p>
      </div>

      {error ? (
        <div className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>
      ) : null}

      <div className="mb-6">
        <VideoConsultationPanel
          patientLabel={consultation?.patientId || "Patient"}
          doctorLabel={user?.email || "Doctor"}
          connectionState={connectionState}
          isMuted={isMuted}
          isCameraOff={isCameraOff}
          isInCall={isInCall}
          onToggleMute={handleToggleMute}
          onToggleCamera={handleToggleCamera}
          onJoinCall={() => void handleJoinCall()}
          onLeaveCall={() => void handleLeaveCall()}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Consultation Details</h2>

            <div className="mt-4 grid gap-3 text-sm text-slate-600 md:grid-cols-2">
              <div>
                <span className="font-medium text-slate-800">Consultation ID:</span>{" "}
                {consultation?.consultationId || "-"}
              </div>
              <div>
                <span className="font-medium text-slate-800">Patient ID:</span>{" "}
                {consultation?.patientId || "-"}
              </div>
              <div>
                <span className="font-medium text-slate-800">Status:</span>{" "}
                {consultation?.status || "-"}
              </div>
              <div>
                <span className="font-medium text-slate-800">Type:</span>{" "}
                {consultation?.consultationType || "-"}
              </div>
            </div>

            <div className="mt-4">
              <button
                type="button"
                disabled={!consultation?.patientId}
                onClick={() =>
                  consultation?.patientId && navigate(`/doctor/patients/${consultation.patientId}`)
                }
                className="rounded-xl border px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-60"
              >
                Open Patient Folder
              </button>
            </div>
          </div>

          <ConsultationNotesEditor onSave={handleSaveNote} />

          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Saved Notes</h2>

            <div className="mt-4 space-y-3">
              {notes.length === 0 ? (
                <p className="text-sm text-slate-500">No notes added yet.</p>
              ) : (
                notes.map((note) => (
                  <div key={note._id} className="rounded-xl border p-4">
                    <div className="mb-2 text-xs font-medium uppercase text-slate-500">
                      {note.noteType}
                    </div>
                    <p className="text-sm text-slate-700">{note.content}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          <PrescriptionForm
            onSubmit={handleSavePrescription}
            isSubmitting={isSavingPrescription}
            initialNotes={prescription?.notes || ""}
            initialMedications={prescription?.medications || []}
          />
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Visit Info</h2>

            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div>
                <span className="font-medium text-slate-800">Symptoms:</span>{" "}
                {visit?.symptoms?.join(", ") || "-"}
              </div>
              <div>
                <span className="font-medium text-slate-800">Diagnosis:</span>{" "}
                {visit?.diagnosis || "-"}
              </div>
              <div>
                <span className="font-medium text-slate-800">Blood Pressure:</span>{" "}
                {visit?.vitals?.bloodPressure || "-"}
              </div>
              <div>
                <span className="font-medium text-slate-800">Temperature:</span>{" "}
                {visit?.vitals?.temperature || "-"}
              </div>
              <div>
                <span className="font-medium text-slate-800">Heart Rate:</span>{" "}
                {visit?.vitals?.heartRate || "-"}
              </div>
            </div>
          </div>

          <PrescriptionViewer prescription={prescription} />

          <ConsultationSummaryEditor
            initialValue={consultation?.summary || ""}
            onSave={handleSaveSummary}
            onEndConsultation={handleEndConsultation}
          />
        </div>
      </div>
    </div>
  );
}
