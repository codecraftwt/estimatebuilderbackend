import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },

    companyName: { type: String, default: "" },
    logoUrl: { type: String, default: "" },

    // Rate card used by the pricing engine to convert hours -> cost
    hourlyRate: {
      junior: { type: Number, default: 20 },
      mid: { type: Number, default: 35 },
      senior: { type: Number, default: 55 },
      designer: { type: Number, default: 40 },
      qa: { type: Number, default: 25 },
    },

    currency: { type: String, default: "USD" },
    plan: { type: String, enum: ["free", "pro"], default: "free" },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
