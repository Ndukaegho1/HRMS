import { createProxyMiddleware, fixRequestBody } from "http-proxy-middleware";
import type { Request, Response } from "express";
import type { GatewayAuthenticatedRequest } from "../middlewares/auth.middleware";

export const buildServiceProxy = (
  target: string,
  sourcePrefix: string,
  targetPrefix: string
) =>
  createProxyMiddleware({
    target,
    changeOrigin: true,
    on: {
      proxyReq: (proxyReq, req, res, options) => {
        void res;
        void options;
        const authReq = req as GatewayAuthenticatedRequest;
        const canSetHeaders = !(proxyReq as unknown as { headersSent?: boolean }).headersSent;

        if (authReq.authUser && canSetHeaders) {
          try {
            proxyReq.setHeader("x-user-id", authReq.authUser.userId);
            proxyReq.setHeader("x-user-email", authReq.authUser.email);
            proxyReq.setHeader("x-user-role", authReq.authUser.role);
          } catch {
            // Avoid crashing the gateway if the proxied request has already committed headers.
          }
        }

        fixRequestBody(proxyReq, req as Request);
      },
      error: (err, _req, res) => {
        console.error("Proxy error:", err.message);

        const response = res as Response;
        if (!response.headersSent) {
          response.status(502).json({
            success: false,
            message: "Service unavailable"
          });
        }
      }
    },
    pathRewrite: (path: string) => {
      const rewritten = path.replace(new RegExp(sourcePrefix), targetPrefix);
      return rewritten || targetPrefix || "/";
    }
  });
