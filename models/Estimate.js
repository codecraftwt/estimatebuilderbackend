import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const lineItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    complexity: { type: String, enum: ["low", "medium", "high"], default: "medium" },
    hours: { type: Number, required: true },
    role: { type: String, default: "mid" },
    ratePerHour: { type: Number, required: true },
    cost: { type: Number, required: true },
    justification: { type: String, default: "" }, // AI's one-line reasoning
  },
  { _id: false }
);

const estimateSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    title: { type: String, required: true },
    clientName: { type: String, default: "" },
    projectType: { type: String, enum: ["mobile", "web", "website"], required: true },
    platforms: [{ type: String }], // e.g. ["iOS", "Android", "Web"]

    rawDescription: { type: String, required: true }, // what the user typed

    lineItems: [lineItemSchema],

    totalHours: { type: Number, default: 0 },
    totalCost: { type: Number, default: 0 },
    currency: { type: String, default: "USD" },

    status: { type: String, enum: ["draft", "final", "sent"], default: "draft" },
    shareToken: { type: String, default: () => uuidv4(), unique: true },
  },
  { timestamps: true }
);

export default mongoose.model("Estimate", estimateSchema);
