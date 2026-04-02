import { useMemo, useState } from "react";
import { FileCategory, PatientFile } from "../../types/file";
import { Visit } from "../../types/patient";
import FileUploadForm from "./FileUploadForm";
import PatientFilesList from "./PatientFilesList";

interface PatientFilesManagerProps {
  files: PatientFile[];
  visits: Visit[];
  onUpload: (payload: {
    file: File;
    fileCategory: FileCategory;
    consultationId?: string;
  }) => Promise<void>;
  isUploading?: boolean;
}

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

export default function PatientFilesManager({
  files,
  visits,
  onUpload,
  isUploading = false
}: PatientFilesManagerProps) {
  const availableConsultationIds = useMemo(() => {
    return Array.from(
      new Set(
        visits
          .map((visit) => visit.consultationId)
          .filter((consultationId): consultationId is string => Boolean(consultationId))
      )
    );
  }, [visits]);

  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleUpload = async (payload: {
    file: File;
    fileCategory: FileCategory;
    consultationId?: string;
  }) => {
    setUploadError(null);

    try {
      await onUpload(payload);
    } catch (cause: unknown) {
      setUploadError(resolveErrorMessage(cause, "Failed to upload file"));
      throw cause;
    }
  };

  return (
    <div className="space-y-6">
      <FileUploadForm
        onSubmit={handleUpload}
        isUploading={isUploading}
        availableConsultationIds={availableConsultationIds}
      />

      {uploadError ? (
        <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{uploadError}</div>
      ) : null}

      <PatientFilesList files={files} />
    </div>
  );
}
