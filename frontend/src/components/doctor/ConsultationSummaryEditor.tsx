import { useState } from "react";

interface ConsultationSummaryEditorProps {
  initialValue?: string;
  onSave: (summary: string) => Promise<void>;
  onEndConsultation: (summary: string) => Promise<void>;
}

export default function ConsultationSummaryEditor({
  initialValue = "",
  onSave,
  onEndConsultation
}: ConsultationSummaryEditorProps) {
  const [summary, setSummary] = useState(initialValue);
  const [isSaving, setIsSaving] = useState(false);
  const [isEnding, setIsEnding] = useState(false);

  const handleSave = async () => {
    if (!summary.trim()) {
      return;
    }

    setIsSaving(true);
    try {
      await onSave(summary);
    } finally {
      setIsSaving(false);
    }
  };

  const handleEnd = async () => {
    if (!summary.trim()) {
      return;
    }

    setIsEnding(true);
    try {
      await onEndConsultation(summary);
    } finally {
      setIsEnding(false);
    }
  };

  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Consultation Summary</h2>

      <div className="mt-4 space-y-4">
        <textarea
          className="min-h-[160px] w-full rounded-xl border px-4 py-3 outline-none"
          placeholder="Write consultation summary..."
          value={summary}
          onChange={(event) => setSummary(event.target.value)}
        />

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleSave}
            disabled={isSaving || !summary.trim()}
            className="rounded-xl border px-4 py-3 disabled:opacity-60"
          >
            {isSaving ? "Saving..." : "Save Summary"}
          </button>

          <button
            onClick={handleEnd}
            disabled={isEnding || !summary.trim()}
            className="rounded-xl bg-[#153585] px-4 py-3 text-white disabled:opacity-60"
          >
            {isEnding ? "Ending..." : "End Consultation"}
          </button>
        </div>
      </div>
    </div>
  );
}

