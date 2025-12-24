import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectMongo } from "./config/db";
import internalOrdersRouter from "./routes/internalOrders";
import gatewayProxyRouter from "./routes/gatewayProxy";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "backend-orders" });
});

// Internal order routes (used by gateway)
app.use("/internal/orders", internalOrdersRouter);

// Gateway proxy routes (for load balancing and failover)
// These routes allow the Orders Backend to act as a proxy/fallback for Gateway
app.use("/", gatewayProxyRouter);

connectMongo()
  .then(() => {
    app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Orders backend listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error("Failed to start orders backend", err);
    process.exit(1);
  });




