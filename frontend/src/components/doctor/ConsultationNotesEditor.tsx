import { useState } from "react";

interface ConsultationNotesEditorProps {
  onSave: (payload: {
    noteType: "note" | "diagnosis" | "instruction";
    content: string;
  }) => Promise<void>;
}

export default function ConsultationNotesEditor({ onSave }: ConsultationNotesEditorProps) {
  const [noteType, setNoteType] = useState<"note" | "diagnosis" | "instruction">("note");
  const [content, setContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!content.trim()) {
      return;
    }

    setIsSaving(true);
    try {
      await onSave({ noteType, content });
      setContent("");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Consultation Notes</h2>

      <div className="mt-4 space-y-4">
        <select
          className="w-full rounded-xl border px-4 py-3 outline-none"
          value={noteType}
          onChange={(event) =>
            setNoteType(event.target.value as "note" | "diagnosis" | "instruction")
          }
        >
          <option value="note">General Note</option>
          <option value="diagnosis">Diagnosis</option>
          <option value="instruction">Instruction</option>
        </select>

        <textarea
          className="min-h-[140px] w-full rounded-xl border px-4 py-3 outline-none"
          placeholder="Write consultation note..."
          value={content}
          onChange={(event) => setContent(event.target.value)}
        />

        <button
          onClick={handleSave}
          disabled={isSaving || !content.trim()}
          className="rounded-xl bg-[#153585] px-4 py-3 text-white disabled:opacity-60"
        >
          {isSaving ? "Saving..." : "Save Note"}
        </button>
      </div>
    </div>
  );
}

