import { Router, Request, Response } from "express";
import { GatewayServiceClient } from "../services/GatewayServiceClient";

const router = Router();

// Initialize Gateway Service Client with load balancing
const gatewayClient = new GatewayServiceClient(
  (process.env.GATEWAY_SERVICE_URLS || "http://localhost:4000")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
);

// Health check endpoint for gateway status
router.get("/gateway/health", async (_req: Request, res: Response) => {
  try {
    const healthStatus = gatewayClient.getHealthStatus();
    const healthyCount = gatewayClient.getHealthyCount();
    const totalCount = gatewayClient.getTotalCount();

    res.json({
      status: healthyCount > 0 ? "operational" : "degraded",
      healthy: healthyCount,
      total: totalCount,
      gateways: healthStatus,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Proxy route for restaurants
router.get("/restaurants", async (req: Request, res: Response) => {
  try {
    const data = await gatewayClient.proxyRequest("GET", "/restaurants", undefined, req.headers);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({
      error: "Gateway unavailable",
      message: "All gateway instances are down. Please try again later.",
      details: error.message,
    });
  }
});

router.get("/restaurants/:id", async (req: Request, res: Response) => {
  try {
    const data = await gatewayClient.proxyRequest("GET", `/restaurants/${req.params.id}`, undefined, req.headers);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({
      error: "Gateway unavailable",
      message: "All gateway instances are down. Please try again later.",
      details: error.message,
    });
  }
});

router.get("/restaurants/:id/menu", async (req: Request, res: Response) => {
  try {
    const data = await gatewayClient.proxyRequest("GET", `/restaurants/${req.params.id}/menu`, undefined, req.headers);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({
      error: "Gateway unavailable",
      message: "All gateway instances are down. Please try again later.",
      details: error.message,
    });
  }
});

// Proxy route for cart (requires authentication)
router.get("/cart", async (req: Request, res: Response) => {
  try {
    const data = await gatewayClient.proxyRequest("GET", "/cart", undefined, req.headers);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({
      error: "Gateway unavailable",
      message: "All gateway instances are down. Please try again later.",
      details: error.message,
    });
  }
});

router.post("/cart/items", async (req: Request, res: Response) => {
  try {
    const data = await gatewayClient.proxyRequest("POST", "/cart/items", req.body, req.headers);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({
      error: "Gateway unavailable",
      message: "All gateway instances are down. Please try again later.",
      details: error.message,
    });
  }
});

router.patch("/cart/items/:id", async (req: Request, res: Response) => {
  try {
    const data = await gatewayClient.proxyRequest("PATCH", `/cart/items/${req.params.id}`, req.body, req.headers);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({
      error: "Gateway unavailable",
      message: "All gateway instances are down. Please try again later.",
      details: error.message,
    });
  }
});

router.delete("/cart/items/:id", async (req: Request, res: Response) => {
  try {
    const data = await gatewayClient.proxyRequest("DELETE", `/cart/items/${req.params.id}`, undefined, req.headers);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({
      error: "Gateway unavailable",
      message: "All gateway instances are down. Please try again later.",
      details: error.message,
    });
  }
});

// Proxy route for authentication
router.post("/auth/register", async (req: Request, res: Response) => {
  try {
    const data = await gatewayClient.proxyRequest("POST", "/auth/register", req.body, req.headers);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({
      error: "Gateway unavailable",
      message: "All gateway instances are down. Please try again later.",
      details: error.message,
    });
  }
});

router.post("/auth/login", async (req: Request, res: Response) => {
  try {
    const data = await gatewayClient.proxyRequest("POST", "/auth/login", req.body, req.headers);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({
      error: "Gateway unavailable",
      message: "All gateway instances are down. Please try again later.",
      details: error.message,
    });
  }
});

// Proxy route for orders (will forward to gateway, which then forwards to orders service)
router.post("/orders", async (req: Request, res: Response) => {
  try {
    const data = await gatewayClient.proxyRequest("POST", "/orders", req.body, req.headers);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({
      error: "Gateway unavailable",
      message: "All gateway instances are down. Please try again later.",
      details: error.message,
    });
  }
});

router.get("/orders/:id", async (req: Request, res: Response) => {
  try {
    const data = await gatewayClient.proxyRequest("GET", `/orders/${req.params.id}`, undefined, req.headers);
    res.json(data);
  } catch (error: any) {
    res.status(500).json({
      error: "Gateway unavailable",
      message: "All gateway instances are down. Please try again later.",
      details: error.message,
    });
  }
});

export default router;

