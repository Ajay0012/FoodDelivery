import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import { Cart } from "../models/Cart";
import { MenuItem } from "../models/MenuItem";
import { Order } from "../models/Order";
import { OrderServiceClient } from "../services/OrderServiceClient";
import { emitOrderUpdate } from "../realtime";
import { MockPaymentProvider } from "../services/MockPaymentProvider";

const router = Router();

const orderClient = new OrderServiceClient(
  (process.env.ORDER_SERVICE_URLS || "http://localhost:5000")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
);
const paymentProvider = new MockPaymentProvider();

router.use(authMiddleware);

router.post("/", async (req, res) => {
  try {
    const userId = req.user!.sub;
    const { deliveryAddress, restaurantId } = req.body;
    if (!deliveryAddress || !restaurantId) {
      res.status(400).json({ error: "deliveryAddress and restaurantId are required" });
      return;
    }

    const cart = await Cart.findOne({ userId }).exec();
    if (!cart || cart.items.length === 0) {
      res.status(400).json({ error: "Cart is empty" });
      return;
    }

    const menuItems = await MenuItem.find({
      _id: { $in: cart.items.map((i) => i.menuItemId) },
    }).exec();

    const itemMap = new Map(menuItems.map((m) => [String(m._id), m]));
    const orderItems = cart.items.map((i) => {
      const m = itemMap.get(String(i.menuItemId));
      if (!m) {
        throw new Error("Menu item missing");
      }
      return {
        menuItemId: m._id,
        quantity: i.quantity,
        price: m.price,
      };
    });

    let created;
    try {
      created = await orderClient.createOrder({
        userId,
        restaurantId,
        items: orderItems,
        deliveryAddress,
      });
    } catch (err) {
      // fallback: degraded mode create locally
      const totalAmount = orderItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const localOrder = new Order({
        userId,
        restaurantId,
        items: orderItems,
        totalAmount,
        status: "PENDING_PAYMENT",
        etaMinutes: 40,
        deliveryAddress,
        syncNeeded: true,
      });
      await localOrder.save();
      created = localOrder;
    }

    // mock payment step
    const totalAmount =
      created.totalAmount ??
      orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const payment = await paymentProvider.charge(String(created._id), totalAmount);

    if (payment.status === "SUCCESS") {
      try {
        // try to update remote order status
        await orderClient.updateStatus(String(created._id), "PAID");
      } catch {
        // fallback: update local record
        await Order.findByIdAndUpdate(created._id, { status: "PAID" }).exec();
      }
      emitOrderUpdate(String(created._id), { status: "PAID" });
    } else {
      emitOrderUpdate(String(created._id), { status: "FAILED" });
    }

    // Clear cart on success
    cart.items = [];
    await cart.save();

    emitOrderUpdate(String(created._id), {
      status: created.status,
      etaMinutes: created.etaMinutes,
    });

    res.status(201).json(created);
  } catch (err: any) {
    res.status(400).json({ error: err.message ?? "Failed to place order" });
  }
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const order = await Order.findById(id).exec();
  if (!order) {
    res.status(404).json({ error: "Order not found locally" });
    return;
  }
  if (String(order.userId) !== req.user!.sub) {
    res.status(403).json({ error: "Forbidden" });
    return;
  }
  res.json(order);
});

export default router;



