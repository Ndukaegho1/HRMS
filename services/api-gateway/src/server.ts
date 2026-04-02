import http from "http";
import { Server as SocketIOServer } from "socket.io";
import { app } from "./app";
import { env } from "./config/env";
import { logger } from "./utils/logger";

const startServer = async () => {
  try {
    const httpServer = http.createServer(app);

    const io = new SocketIOServer(httpServer, {
      cors: {
        origin: env.FRONTEND_URL,
        methods: ["GET", "POST"]
      }
    });

    io.on("connection", (socket) => {
      logger.info(`Socket connected: ${socket.id}`);

      socket.on("join_room", (roomId: string) => {
        socket.join(roomId);
      });

      socket.on(
        "broadcast_event",
        (payload: { roomId: string; event: string; data: unknown }) => {
          io.to(payload.roomId).emit(payload.event, payload.data);
        }
      );

      socket.on("disconnect", () => {
        logger.info(`Socket disconnected: ${socket.id}`);
      });
    });

    httpServer.listen(env.PORT, () => {
      logger.info(`API Gateway running on port ${env.PORT}`);
    });
  } catch (error) {
    logger.error("Failed to start API Gateway:", error);
    process.exit(1);
  }
};

void startServer();
