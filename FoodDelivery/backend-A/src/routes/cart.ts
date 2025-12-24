import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import { Cart } from "../models/Cart";

const router = Router();

router.use(authMiddleware);

router.get("/", async (req, res) => {
  const userId = req.user!.sub;
  const cart = await Cart.findOne({ userId }).exec();
  res.json(cart ?? { userId, items: [] });
});

router.post("/items", async (req, res) => {
  const userId = req.user!.sub;
  const { menuItemId, quantity } = req.body;
  if (!menuItemId || !quantity || quantity <= 0) {
    res.status(400).json({ error: "menuItemId and positive quantity are required" });
    return;
  }

  const cart =
    (await Cart.findOne({ userId }).exec()) ||
    new Cart({ userId, items: [] });

  const existing = cart.items.find(
    (i) => String(i.menuItemId) === String(menuItemId)
  );
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.items.push({ menuItemId, quantity });
  }

  await cart.save();
  res.status(200).json(cart);
});

router.patch("/items/:menuItemId", async (req, res) => {
  const userId = req.user!.sub;
  const { menuItemId } = req.params;
  const { quantity } = req.body;

  const cart = await Cart.findOne({ userId }).exec();
  if (!cart) {
    res.status(404).json({ error: "Cart not found" });
    return;
  }

  const item = cart.items.find(
    (i) => String(i.menuItemId) === String(menuItemId)
  );
  if (!item) {
    res.status(404).json({ error: "Item not in cart" });
    return;
  }

  if (quantity <= 0) {
    cart.items = cart.items.filter(
      (i) => String(i.menuItemId) !== String(menuItemId)
    );
  } else {
    item.quantity = quantity;
  }

  await cart.save();
  res.json(cart);
});

router.delete("/items/:menuItemId", async (req, res) => {
  const userId = req.user!.sub;
  const { menuItemId } = req.params;

  const cart = await Cart.findOne({ userId }).exec();
  if (!cart) {
    res.status(404).json({ error: "Cart not found" });
    return;
  }

  cart.items = cart.items.filter(
    (i) => String(i.menuItemId) !== String(menuItemId)
  );
  await cart.save();
  res.status(204).send();
});

export default router;



