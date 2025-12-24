import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/food_delivery";

export async function connectMongo(): Promise<void> {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  await mongoose.connect(MONGODB_URI);
  // Basic connection logging; in a larger app use a logger abstraction.
  // eslint-disable-next-line no-console
  console.log("Gateway connected to MongoDB");
}



