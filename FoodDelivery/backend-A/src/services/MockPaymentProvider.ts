export type PaymentResultStatus = "SUCCESS" | "FAILED";

export interface PaymentResult {
  status: PaymentResultStatus;
  provider: "MOCK";
}

export class MockPaymentProvider {
  async charge(_orderId: string, _amount: number): Promise<PaymentResult> {
    // Simulate async processing and random failures
    await new Promise((resolve) => setTimeout(resolve, 300));
    const ok = Math.random() > 0.1; // 90% success
    return {
      status: ok ? "SUCCESS" : "FAILED",
      provider: "MOCK",
    };
  }
}



