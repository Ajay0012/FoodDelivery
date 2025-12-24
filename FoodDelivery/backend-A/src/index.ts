import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import { Server as SocketIOServer } from "socket.io";
import { connectMongo } from "./config/db";
import authRoutes from "./routes/auth";
import restaurantRoutes from "./routes/restaurants";
import cartRoutes from "./routes/cart";
import orderRoutes from "./routes/orders";
import { setIo } from "./realtime";

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: {
    origin: "*",
  },
});
setIo(io);

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "backend-gateway" });
});

app.use("/auth", authRoutes);
app.use("/restaurants", restaurantRoutes);
app.use("/cart", cartRoutes);
app.use("/orders", orderRoutes);

io.on("connection", (socket) => {
  // Placeholder for real-time order tracking rooms
  socket.on("joinOrderRoom", (orderId: string) => {
    socket.join(`order-${orderId}`);
  });
});

connectMongo()
  .then(() => {
    server.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Gateway backend listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error("Failed to start gateway backend", err);
    process.exit(1);
  });



