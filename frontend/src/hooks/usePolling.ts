import { useEffect, useRef } from "react";

export const usePolling = (
  callback: () => Promise<void> | void,
  intervalMs: number,
  enabled = true
) => {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const interval = setInterval(() => {
      void savedCallback.current();
    }, intervalMs);

    return () => clearInterval(interval);
  }, [intervalMs, enabled]);
};
