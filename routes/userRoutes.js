import express from "express";
import { protect } from "../middleware/auth.js";
import User from "../models/User.js";

const router = express.Router();
router.use(protect);

router.get("/settings", async (req, res) => {
  res.json(req.user);
});

router.put("/settings", async (req, res) => {
  const { companyName, logoUrl, hourlyRate, currency } = req.body;
  const user = await User.findById(req.user._id);

  if (companyName !== undefined) user.companyName = companyName;
  if (logoUrl !== undefined) user.logoUrl = logoUrl;
  if (currency !== undefined) user.currency = currency;
  if (hourlyRate) user.hourlyRate = { ...user.hourlyRate.toObject(), ...hourlyRate };

  await user.save();
  res.json(user);
});

export default router;
