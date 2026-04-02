export function ok<T>(message: string, data: T) {
  return {
    success: true as const,
    message,
    data
  };
}

export function fail(message: string, error?: string) {
  return {
    success: false as const,
    message,
    error
  };
}

