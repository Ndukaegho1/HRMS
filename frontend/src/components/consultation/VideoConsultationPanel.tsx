import ConsultationControlBar from "./ConsultationControlBar";
import VideoParticipantCard from "./VideoParticipantCard";

interface VideoConsultationPanelProps {
  patientLabel: string;
  doctorLabel: string;
  connectionState: "idle" | "connecting" | "connected" | "disconnected";
  isMuted: boolean;
  isCameraOff: boolean;
  isInCall: boolean;
  onToggleMute: () => void;
  onToggleCamera: () => void;
  onJoinCall: () => void;
  onLeaveCall: () => void;
}

const connectionTextMap = {
  idle: "Call not started",
  connecting: "Connecting...",
  connected: "Connected",
  disconnected: "Disconnected"
} as const;

export default function VideoConsultationPanel({
  patientLabel,
  doctorLabel,
  connectionState,
  isMuted,
  isCameraOff,
  isInCall,
  onToggleMute,
  onToggleCamera,
  onJoinCall,
  onLeaveCall
}: VideoConsultationPanelProps) {
  return (
    <div className="space-y-4 rounded-2xl border bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Remote Consultation Room</h2>
          <p className="mt-1 text-sm text-slate-500">Status: {connectionTextMap[connectionState]}</p>
        </div>

        <div
          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
            connectionState === "connected"
              ? "bg-green-50 text-green-700"
              : connectionState === "connecting"
                ? "bg-amber-50 text-amber-700"
                : "bg-slate-100 text-slate-700"
          }`}
        >
          {connectionTextMap[connectionState]}
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <VideoParticipantCard
          name={patientLabel}
          roleLabel="Patient / Hospital Room"
          isConnected={connectionState === "connected"}
          cameraOff={false}
        />

        <VideoParticipantCard
          name={doctorLabel}
          roleLabel="Doctor"
          isLocal
          isConnected={connectionState === "connected"}
          muted={isMuted}
          cameraOff={isCameraOff}
        />
      </div>

      <ConsultationControlBar
        isMuted={isMuted}
        isCameraOff={isCameraOff}
        isInCall={isInCall}
        onToggleMute={onToggleMute}
        onToggleCamera={onToggleCamera}
        onJoinCall={onJoinCall}
        onLeaveCall={onLeaveCall}
      />

      <div className="rounded-xl bg-slate-50 px-4 py-3 text-xs text-slate-500">
        SDK integration point: replace the participant placeholders with actual Agora or Twilio
        video streams using <code>videoSessionId</code> from the consultation record.
      </div>
    </div>
  );
}
