import { PatientFile } from "../../types/file";

interface PatientFilesListProps {
  files: PatientFile[];
  onDeleteFile?: (fileId: string) => Promise<void>;
}

export default function PatientFilesList({ files, onDeleteFile }: PatientFilesListProps) {
  return (
    <div className="rounded-2xl border bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Patient Files</h2>

      <div className="mt-4 space-y-3">
        {files.length === 0 ? (
          <p className="text-sm text-slate-500">No uploaded files found.</p>
        ) : (
          files.map((file) => (
            <div
              key={file._id ?? `${file.publicId}-${file.createdAt ?? ""}`}
              className="flex flex-col gap-3 rounded-xl border p-4 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <div className="text-sm font-semibold text-slate-900">{file.originalName}</div>
                <div className="mt-1 text-xs text-slate-500">
                  {file.fileCategory} | {file.mimeType}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={file.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex rounded-xl border px-4 py-2 text-sm font-medium"
                >
                  Open File
                </a>

                {onDeleteFile && file._id ? (
                  <button
                    type="button"
                    onClick={() => void onDeleteFile(file._id!)}
                    className="inline-flex rounded-xl border border-red-200 px-4 py-2 text-sm font-medium text-red-600"
                  >
                    Delete
                  </button>
                ) : null}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
