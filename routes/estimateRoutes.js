import express from "express";
import { protect } from "../middleware/auth.js";
import {
  createEstimate,
  getEstimates,
  getEstimateById,
  updateEstimate,
  deleteEstimate,
  getSharedEstimate,
} from "../controllers/estimateController.js";
import { generateEstimatePDF } from "../services/pdfService.js";
import Estimate from "../models/Estimate.js";

const router = express.Router();

// Public route - no auth - for client-facing shareable proposal view
router.get("/shared/:token", getSharedEstimate);

// Protected routes
router.use(protect);
router.post("/", createEstimate);
router.get("/", getEstimates);
router.get("/:id", getEstimateById);
router.put("/:id", updateEstimate);
router.delete("/:id", deleteEstimate);

router.get("/:id/pdf", async (req, res) => {
  try {
    const estimate = await Estimate.findOne({ _id: req.params.id, userId: req.user._id });
    if (!estimate) return res.status(404).json({ message: "Estimate not found" });

    const pdfBuffer = await generateEstimatePDF(estimate, req.user);
    res.set({ "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${estimate.title}.pdf"` });
    res.send(pdfBuffer);
  } catch (err) {
    res.status(500).json({ message: "Failed to generate PDF", error: err.message });
  }
});

export default router;
