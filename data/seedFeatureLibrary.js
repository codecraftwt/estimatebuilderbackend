import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import Feature from "../models/Feature.js";
import featureLibrary from "./featureLibrarySeed.js";
import mongoose from "mongoose";

dotenv.config();

const run = async () => {
  await connectDB();
  console.log("Clearing existing feature library...");
  await Feature.deleteMany({});

  console.log(`Inserting ${featureLibrary.length} features...`);
  await Feature.insertMany(featureLibrary);

  console.log("Feature library seeded successfully.");
  await mongoose.connection.close();
  process.exit(0);
};

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
