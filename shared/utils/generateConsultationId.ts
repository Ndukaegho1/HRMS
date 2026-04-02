function randomSegment(length: number) {
  return Math.random().toString(36).slice(2, 2 + length).toUpperCase();
}

export function generateConsultationId(prefix = "CONS"): string {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `${prefix}-${stamp}-${randomSegment(5)}`;
}

