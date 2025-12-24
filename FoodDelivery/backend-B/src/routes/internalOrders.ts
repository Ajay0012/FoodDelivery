import { Router } from "express";
import { OrderStatus, IOrderItem } from "../models/Order";
import { OrderDomainService } from "../services/OrderDomainService";

const router = Router();
const domainService = new OrderDomainService();

router.post("/", async (req, res) => {
  try {
    const {
      userId,
      restaurantId,
      items,
      deliveryAddress,
    }: {
      userId: string;
      restaurantId: string;
      items: IOrderItem[];
      deliveryAddress: string;
    } = req.body;

    if (!userId || !restaurantId || !deliveryAddress || !items?.length) {
      res.status(400).json({ error: "Missing required order fields" });
      return;
    }

    const order = await domainService.createOrder({
      userId,
      restaurantId,
      items,
      deliveryAddress,
    });

    res.status(201).json(order);
  } catch (err: any) {
    res.status(400).json({ error: err.message ?? "Failed to create order" });
  }
});

router.post("/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body as { status: OrderStatus };
    if (!status) {
      res.status(400).json({ error: "status is required" });
      return;
    }

    const order = await domainService.updateStatus(id, status);
    res.json(order);
  } catch (err: any) {
    res.status(400).json({ error: err.message ?? "Failed to update status" });
  }
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const order = await domainService.getOrder(id);
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  res.json(order);
});

export default router;




