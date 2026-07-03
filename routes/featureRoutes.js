import express from "express";
import { protect } from "../middleware/auth.js";
import Feature from "../models/Feature.js";

const router = express.Router();
router.use(protect);

// GET all features in the library (used by settings/admin UI)
router.get("/", async (req, res) => {
  const features = await Feature.find({}).sort({ category: 1, featureName: 1 });
  res.json(features);
});

// POST create a new feature entry (extend your library over time)
router.post("/", async (req, res) => {
  try {
    const feature = await Feature.create(req.body);
    res.status(201).json(feature);
  } catch (err) {
    res.status(400).json({ message: "Failed to create feature", error: err.message });
  }
});

// PUT update base hours for a feature (tune your pricing over time)
router.put("/:id", async (req, res) => {
  const feature = await Feature.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!feature) return res.status(404).json({ message: "Feature not found" });
  res.json(feature);
});

router.delete("/:id", async (req, res) => {
  await Feature.findByIdAndDelete(req.params.id);
  res.json({ message: "Feature deleted" });
});

export default router;
