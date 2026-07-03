import mongoose from "mongoose";

const featureSchema = new mongoose.Schema(
  {
    featureName: { type: String, required: true },
    category: { type: String, required: true }, // e.g. "Auth", "Payments", "Chat"
    description: { type: String, default: "" },

    // Base hour ranges the AI will adjust from, per complexity tier
    baseHours: {
      low: { type: Number, required: true },
      medium: { type: Number, required: true },
      high: { type: Number, required: true },
    },

    // Which role primarily builds this (used for cost calc against hourlyRate)
    primaryRole: {
      type: String,
      enum: ["junior", "mid", "senior", "designer", "qa"],
      default: "mid",
    },

    appliesTo: [{ type: String, enum: ["mobile", "web", "website"] }],
    tags: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model("Feature", featureSchema);
