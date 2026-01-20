import mongoose from "mongoose";
import { title } from "motion/react-client";

const orderSchema = new mongoose.Schema({
  userUid: { type: String, required: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      title: { type: String },
      quantity: { type: Number, default: 1 },
      priceAtPurchase: Number,
    },
  ],
  total: Number,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Order", orderSchema);