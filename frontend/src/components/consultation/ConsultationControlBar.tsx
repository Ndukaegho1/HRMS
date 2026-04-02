interface ConsultationControlBarProps {
  isMuted: boolean;
  isCameraOff: boolean;
  isInCall: boolean;
  onToggleMute: () => void;
  onToggleCamera: () => void;
  onJoinCall: () => void;
  onLeaveCall: () => void;
}

export default function ConsultationControlBar({
  isMuted,
  isCameraOff,
  isInCall,
  onToggleMute,
  onToggleCamera,
  onJoinCall,
  onLeaveCall
}: ConsultationControlBarProps) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onToggleMute}
          className="rounded-xl border px-4 py-3 text-sm font-medium"
        >
          {isMuted ? "Unmute Mic" : "Mute Mic"}
        </button>

        <button
          type="button"
          onClick={onToggleCamera}
          className="rounded-xl border px-4 py-3 text-sm font-medium"
        >
          {isCameraOff ? "Turn Camera On" : "Turn Camera Off"}
        </button>

        {!isInCall ? (
          <button
            type="button"
            onClick={onJoinCall}
            className="rounded-xl bg-[#153585] px-4 py-3 text-sm font-medium text-white"
          >
            Join Call
          </button>
        ) : (
          <button
            type="button"
            onClick={onLeaveCall}
            className="rounded-xl bg-red-600 px-4 py-3 text-sm font-medium text-white"
          >
            Leave Call
          </button>
        )}
      </div>
    </div>
  );
}
