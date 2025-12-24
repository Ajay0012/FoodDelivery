import axios, { AxiosInstance } from "axios";
import { IOrderItem, OrderStatus } from "../models/Order";

interface HealthState {
  healthy: boolean;
  lastCheckedAt: number;
  consecutiveFailures: number;
}

export class OrderServiceClient {
  private clients: AxiosInstance[];
  private health: HealthState[];
  private pointer = 0;
  private failureThreshold = 3;
  private retryMs = 10_000;

  constructor(baseUrls: string[]) {
    if (!baseUrls.length) {
      throw new Error("OrderServiceClient requires at least one base URL");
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
    }
  }

  private recordSuccess(idx: number): void {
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
      throw new Error("No healthy order service instances available");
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

  async createOrder(params: {
    userId: string;
    restaurantId: string;
    items: IOrderItem[];
    deliveryAddress: string;
  }): Promise<any> {
    return this.withClient((client) =>
      client
        .post("/internal/orders", params)
        .then((res) => res.data)
    );
  }

  async updateStatus(orderId: string, status: OrderStatus): Promise<any> {
    return this.withClient((client) =>
      client.post(`/internal/orders/${orderId}/status`, { status }).then((res) => res.data)
    );
  }
}



