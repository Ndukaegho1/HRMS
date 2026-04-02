import { Router } from "express";
import { createProxyMiddleware, fixRequestBody } from "http-proxy-middleware";
import { serviceConfig } from "../config/serviceConfig";

export const apiRouter = Router();

function createServiceProxy(target: string, upstreamBasePath: string) {
  return createProxyMiddleware({
    target,
    changeOrigin: true,
    on: {
      proxyReq: fixRequestBody
    },
    pathRewrite: (path) => {
      const normalizedPath = path === "/" ? "" : path;
      return `${upstreamBasePath}${normalizedPath}`;
    }
  });
}

apiRouter.use(
  "/auth",
  createServiceProxy(serviceConfig.targets.auth, "/api/v1/auth")
);

apiRouter.use(
  "/users",
  createServiceProxy(serviceConfig.targets.users, "/api/v1/users")
);

apiRouter.use(
  "/patients",
  createServiceProxy(serviceConfig.targets.patients, "/api/v1/patients")
);

apiRouter.use(
  "/visits",
  createServiceProxy(serviceConfig.targets.patients, "/api/v1/visits")
);

apiRouter.use(
  "/consultations",
  createServiceProxy(serviceConfig.targets.consultations, "/api/v1/consultations")
);

apiRouter.use(
  "/queue",
  createServiceProxy(serviceConfig.targets.queue, "/api/v1/queue")
);

apiRouter.use(
  "/prescriptions",
  createServiceProxy(serviceConfig.targets.prescriptions, "/api/v1/prescriptions")
);

apiRouter.use(
  "/files",
  createServiceProxy(serviceConfig.targets.files, "/api/v1/files")
);

apiRouter.use(
  "/notifications",
  createServiceProxy(serviceConfig.targets.notifications, "/api/v1/notifications")
);
