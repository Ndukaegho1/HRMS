export function formatDate(value?: string | Date) {
  if (!value) {
    return "-";
  }
  return new Date(value).toLocaleString();
}

