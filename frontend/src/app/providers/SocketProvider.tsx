import type { PropsWithChildren } from "react";
import { createContext, useEffect, useMemo, useState } from "react";
import { io, type Socket } from "socket.io-client";
import { useAuthStore } from "../../store/authStore";
import { SOCKET_URL } from "../../utils/constants";

export const SocketContext = createContext<Socket | null>(null);

export function SocketProvider({ children }: PropsWithChildren) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const token = useAuthStore((state) => state.token);
  const accessToken = useAuthStore((state) => state.accessToken);
  const isBootstrapping = useAuthStore((state) => state.isBootstrapping);

  useEffect(() => {
    const authToken = token ?? accessToken;

    if (isBootstrapping || !authToken) {
      setSocket(null);
      return;
    }

    const socketClient = io(SOCKET_URL, {
      transports: ["websocket"],
      auth: { token: authToken }
    });

    setSocket(socketClient);

    return () => {
      socketClient.disconnect();
    };
  }, [accessToken, token, isBootstrapping]);

  const value = useMemo(() => socket, [socket]);

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
}
