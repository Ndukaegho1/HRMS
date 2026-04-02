interface VideoParticipantCardProps {
  name: string;
  roleLabel: string;
  isLocal?: boolean;
  isConnected?: boolean;
  muted?: boolean;
  cameraOff?: boolean;
}

export default function VideoParticipantCard({
  name,
  roleLabel,
  isLocal = false,
  isConnected = true,
  muted = false,
  cameraOff = false
}: VideoParticipantCardProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border bg-slate-900">
      <div className="flex h-[240px] items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-white">
        {cameraOff ? (
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-xl font-semibold">
              {name.charAt(0).toUpperCase()}
            </div>
            <p className="mt-3 text-sm text-slate-200">Camera Off</p>
          </div>
        ) : (
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-xl font-semibold">
              {name.charAt(0).toUpperCase()}
            </div>
            <p className="mt-3 text-sm text-slate-200">
              {isConnected ? "Connected" : "Waiting for connection"}
            </p>
          </div>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-black/40 px-4 py-3 text-xs text-white backdrop-blur-sm">
        <div>
          <div className="font-medium">{name}</div>
          <div className="text-white/80">
            {roleLabel} {isLocal ? "• You" : ""}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {muted ? <span className="rounded-full bg-red-500/80 px-2 py-1">Muted</span> : null}
          {!isConnected ? (
            <span className="rounded-full bg-amber-500/80 px-2 py-1">Reconnecting</span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
