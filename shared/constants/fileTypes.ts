export const FILE_CATEGORIES = [
  "lab_result",
  "scan",
  "xray",
  "image",
  "document",
  "prescription"
] as const;

export type FileCategory = (typeof FILE_CATEGORIES)[number];

