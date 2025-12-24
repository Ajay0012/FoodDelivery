import { IOrder } from "../models/Order";

// Very simple ETA strategy: base restaurant prep + 10 minutes.
export class EtaCalculator {
  computeEtaMinutes(_order: IOrder, restaurantAvgPrepMinutes: number): number {
    const bufferMinutes = 10;
    return restaurantAvgPrepMinutes + bufferMinutes;
  }
}



