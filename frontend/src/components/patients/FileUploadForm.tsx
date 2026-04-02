import { useState } from "react";
import { FileCategory } from "../../types/file";

interface FileUploadFormProps {
  onSubmit: (payload: {
    file: File;
    fileCategory: FileCategory;
    consultationId?: string;
  }) => Promise<void>;
  isUploading?: boolean;
  availableConsultationIds?: string[];
}

export default function FileUploadForm({
  onSubmit,
  isUploading = false,
  availableConsultationIds = []
}: FileUploadFormProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileCategory, setFileCategory] = useState<FileCategory>("document");
  const [consultationId, setConsultationId] = useState("");

  const handleSubmit = async () => {
    if (!selectedFile) {
      return;
    }

    await onSubmit({
      file: selectedFile,
      fileCategory,
      consultationId: consultationId || undefined
    });

    setSelectedFile(null);
    setFileCategory("document");
    setConsultationId("");
  };

  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Upload File</h2>

      <div className="mt-4 space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-800">Select File</label>
          <input
            type="file"
            className="block w-full rounded-xl border px-4 py-3 text-sm"
            onChange={(event) => setSelectedFile(event.target.files?.[0] || null)}
          />
          {selectedFile ? (
            <p className="mt-2 text-xs text-slate-500">Selected: {selectedFile.name}</p>
          ) : null}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-800">File Category</label>
          <select
            className="w-full rounded-xl border px-4 py-3 outline-none"
            value={fileCategory}
            onChange={(event) => setFileCategory(event.target.value as FileCategory)}
          >
            <option value="document">Document</option>
            <option value="lab_result">Lab Result</option>
            <option value="scan">Scan</option>
            <option value="xray">X-Ray</option>
            <option value="image">Image</option>
            <option value="prescription">Prescription</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-800">
            Link to Consultation (optional)
          </label>
          <select
            className="w-full rounded-xl border px-4 py-3 outline-none"
            value={consultationId}
            onChange={(event) => setConsultationId(event.target.value)}
          >
            <option value="">No consultation link</option>
            {availableConsultationIds.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => void handleSubmit()}
          disabled={!selectedFile || isUploading}
          className="rounded-xl bg-[#153585] px-4 py-3 text-white disabled:opacity-60"
        >
          {isUploading ? "Uploading..." : "Upload File"}
        </button>
      </div>
    </div>
  );
}
