import { createProxyMiddleware, fixRequestBody } from "http-proxy-middleware";
import type { Request, Response } from "express";

export const buildServiceProxy = (target: string, basePathRewrite: string) =>
  createProxyMiddleware({
    target,
    changeOrigin: true,
    on: {
      proxyReq: fixRequestBody,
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
    pathRewrite: (path: string, _req: Request) => {
      const rewritten = path.replace(new RegExp(basePathRewrite), "");
      return rewritten || "/";
    }
  });
