import type { Server as HttpServer } from "http";
import type { Server as SocketIOServer } from "socket.io";

export interface GatewayRealtime {
  httpServer: HttpServer;
  io: SocketIOServer;
}
