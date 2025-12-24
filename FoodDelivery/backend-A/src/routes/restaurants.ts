import { Router } from "express";
import { Restaurant } from "../models/Restaurant";
import { MenuItem } from "../models/MenuItem";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const restaurants = await Restaurant.find({ isOpen: true }).exec();
    res.json(
      restaurants.map((r) => ({
        id: r._id,
        name: r.name,
        description: r.description,
        cuisine: r.cuisine,
        location: r.location,
        avgPrepMinutes: r.avgPrepMinutes,
        rating: r.rating,
        isOpen: r.isOpen,
      }))
    );
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch restaurants" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const restaurant = await Restaurant.findById(id).exec();
    
    if (!restaurant) {
      return res.status(404).json({ error: "Restaurant not found" });
    }
    
    res.json({
      id: restaurant._id,
      name: restaurant.name,
      description: restaurant.description,
      cuisine: restaurant.cuisine,
      location: restaurant.location,
      avgPrepMinutes: restaurant.avgPrepMinutes,
      rating: restaurant.rating,
      isOpen: restaurant.isOpen,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch restaurant" });
  }
});

router.get("/:id/menu", async (req, res) => {
  try {
    const { id } = req.params;
    const items = await MenuItem.find({ restaurantId: id, isAvailable: true }).exec();
    res.json(
      items.map((m) => ({
        id: m._id,
        restaurantId: m.restaurantId,
        name: m.name,
        description: m.description,
        price: m.price,
        imageUrl: m.imageUrl,
      }))
    );
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch menu items" });
  }
});

export default router;




