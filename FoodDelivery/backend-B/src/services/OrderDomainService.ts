import { Types } from "mongoose";
import { Order, IOrder, OrderStatus, IOrderItem } from "../models/Order";
import { Restaurant } from "../models/Restaurant";
import { EtaCalculator } from "./EtaCalculator";

export class OrderDomainService {
  private etaCalculator: EtaCalculator;

  constructor(etaCalculator = new EtaCalculator()) {
    this.etaCalculator = etaCalculator;
  }

  async createOrder(params: {
    userId: string;
    restaurantId: string;
    items: IOrderItem[];
    deliveryAddress: string;
  }): Promise<IOrder> {
    const { userId, restaurantId, items, deliveryAddress } = params;
    const totalAmount = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Fetch restaurant avg prep from shared collection (same DB).
    const restaurant = await Restaurant.findById(restaurantId).exec();
    const avgPrep = restaurant?.avgPrepMinutes ?? 20;

    const order = new Order({
      userId: new Types.ObjectId(userId),
      restaurantId: new Types.ObjectId(restaurantId),
      items,
      totalAmount,
      status: "PENDING_PAYMENT" as OrderStatus,
      etaMinutes: this.etaCalculator.computeEtaMinutes(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ({} as any) as IOrder,
        avgPrep
      ),
      deliveryAddress,
    });

    await order.save();
    return order;
  }

  async updateStatus(orderId: string, status: OrderStatus): Promise<IOrder> {
    const order = await Order.findById(orderId).exec();
    if (!order) {
      throw new Error("Order not found");
    }

    // Minimal state machine: cannot move from CANCELLED/DELIVERED.
    if (order.status === "CANCELLED" || order.status === "DELIVERED") {
      throw new Error("Order already finalized");
    }

    order.status = status;
    await order.save();
    return order;
  }

  async getOrder(orderId: string): Promise<IOrder | null> {
    return Order.findById(orderId).exec();
  }
}



