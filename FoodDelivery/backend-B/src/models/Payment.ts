import mongoose, { Schema, Document, Model, Types } from "mongoose";

export type PaymentStatus = "INITIATED" | "SUCCESS" | "FAILED";

export interface IPayment extends Document {
  orderId: Types.ObjectId;
  status: PaymentStatus;
  provider: "MOCK";
  createdAt: Date;
  updatedAt: Date;
}

const PaymentSchema = new Schema<IPayment>(
  {
    orderId: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ["INITIATED", "SUCCESS", "FAILED"],
      required: true,
      default: "INITIATED",
    },
    provider: {
      type: String,
      enum: ["MOCK"],
      required: true,
      default: "MOCK",
    },
  },
  { timestamps: true }
);

export const Payment: Model<IPayment> =
  mongoose.models.Payment ||
  mongoose.model<IPayment>("Payment", PaymentSchema);



