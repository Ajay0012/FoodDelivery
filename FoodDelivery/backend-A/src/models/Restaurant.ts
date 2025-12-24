import mongoose, { Schema, Document, Model } from "mongoose";

export interface IRestaurant extends Document {
  name: string;
  description?: string;
  cuisine: string;
  location: string;
  avgPrepMinutes: number;
  rating: number;
  isOpen: boolean;
}

const RestaurantSchema = new Schema<IRestaurant>(
  {
    name: { type: String, required: true },
    description: { type: String },
    cuisine: { type: String, required: true },
    location: { type: String, required: true },
    avgPrepMinutes: { type: Number, required: true, default: 20 },
    rating: { type: Number, required: true, default: 4 },
    isOpen: { type: Boolean, required: true, default: true },
  },
  { timestamps: true }
);

export const Restaurant: Model<IRestaurant> =
  mongoose.models.Restaurant ||
  mongoose.model<IRestaurant>("Restaurant", RestaurantSchema);



