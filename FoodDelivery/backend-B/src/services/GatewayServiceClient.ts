import axios, { AxiosInstance } from "axios";

interface HealthState {
  healthy: boolean;
  lastCheckedAt: number;
  consecutiveFailures: number;
}

export class GatewayServiceClient {
  private clients: AxiosInstance[];
  private health: HealthState[];
  private pointer = 0;
  private failureThreshold = 3;
  private retryMs = 10_000;
  private healthCheckInterval: NodeJS.Timeout | null = null;

  constructor(baseUrls: string[]) {
    if (!baseUrls.length) {
      throw new Error("GatewayServiceClient requires at least one base URL");
    }
    this.clients = baseUrls.map((url) =>
      axios.create({
        baseURL: url,
        timeout: 5_000,
      })
    );
    this.health = baseUrls.map(() => ({
      healthy: true,
      lastCheckedAt: Date.now(),
      consecutiveFailures: 0,
    }));

    // Start periodic health checks
    this.startHealthChecks();
  }

  private startHealthChecks(): void {
    // Check health every 10 seconds
    this.healthCheckInterval = setInterval(() => {
      this.healthCheck().catch((err) => {
        console.error("Health check error:", err);
      });
    }, 10_000);
  }

  stopHealthChecks(): void {
    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval);
      this.healthCheckInterval = null;
    }
  }

  private pickClient(): number | null {
    const total = this.clients.length;
    for (let i = 0; i < total; i += 1) {
      const idx = (this.pointer + i) % total;
      if (this.health[idx].healthy) {
        this.pointer = idx + 1;
        return idx;
      }
    }
    return null;
  }

  private recordFailure(idx: number): void {
    const state = this.health[idx];
    state.consecutiveFailures += 1;
    state.lastCheckedAt = Date.now();
    if (state.consecutiveFailures >= this.failureThreshold) {
      state.healthy = false;
      console.warn(`Gateway instance ${idx} marked as unhealthy after ${state.consecutiveFailures} failures`);
    }
  }

  private recordSuccess(idx: number): void {
    const state = this.health[idx];
    if (!state.healthy) {
      console.log(`Gateway instance ${idx} recovered and marked as healthy`);
    }
    this.health[idx] = {
      healthy: true,
      consecutiveFailures: 0,
      lastCheckedAt: Date.now(),
    };
  }

  async healthCheck(): Promise<void> {
    await Promise.all(
      this.clients.map(async (client, idx) => {
        try {
          await client.get("/health");
          this.recordSuccess(idx);
        } catch {
          this.recordFailure(idx);
        }
      })
    );
  }

  private async withClient<T>(
    fn: (client: AxiosInstance, idx: number) => Promise<T>
  ): Promise<T> {
    let idx = this.pickClient();
    if (idx === null) {
      // Try to recover if some time passed
      const now = Date.now();
      this.health.forEach((h, i) => {
        if (!h.healthy && now - h.lastCheckedAt > this.retryMs) {
          this.health[i].healthy = true;
          this.health[i].consecutiveFailures = 0;
        }
      });
      idx = this.pickClient();
    }

    if (idx === null) {
      throw new Error("No healthy gateway instances available");
    }

    try {
      const result = await fn(this.clients[idx], idx);
      this.recordSuccess(idx);
      return result;
    } catch (err) {
      this.recordFailure(idx);
      throw err;
    }
  }

  async proxyRequest(method: string, path: string, data?: any, headers?: any): Promise<any> {
    return this.withClient(async (client, idx) => {
      const config: any = {
        method: method.toLowerCase(),
        url: path,
        headers: headers || {},
      };

      if (data && (method.toLowerCase() === "post" || method.toLowerCase() === "put" || method.toLowerCase() === "patch")) {
        config.data = data;
      }

      const response = await client.request(config);
      return response.data;
    });
  }

  getHealthyCount(): number {
    return this.health.filter((h) => h.healthy).length;
  }

  getTotalCount(): number {
    return this.health.length;
  }

  getHealthStatus(): Array<{ url: string; healthy: boolean; failures: number }> {
    return this.clients.map((client, idx) => ({
      url: client.defaults.baseURL || "unknown",
      healthy: this.health[idx].healthy,
      failures: this.health[idx].consecutiveFailures,
    }));
  }
}

