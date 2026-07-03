import Estimate from "../models/Estimate.js";
import { extractFeatures, estimateHours, generateProposalSummary } from "../services/aiService.js";
import { matchFeaturesToLibrary, calculateCosts } from "../services/pricingEngine.js";

/**
 * POST /api/estimates
 * Full pipeline: description -> AI extraction -> library matching -> AI hour reasoning
 *                -> cost calculation (in code) -> save
 */
export const createEstimate = async (req, res) => {
  try {
    const { title, clientName, projectType, platforms, description } = req.body;

    if (!title || !projectType || !platforms?.length || !description) {
      return res.status(400).json({ message: "title, projectType, platforms, and description are required" });
    }

    // STEP 1: AI extracts structured features from free text
    const extractedFeatures = await extractFeatures({ description, projectType, platforms });

    // STEP 2: Match each feature to our own base-hours library
    const matchedLibraryData = await matchFeaturesToLibrary(extractedFeatures);

    // STEP 3: AI reasons about final hours, grounded in library data
    const aiLineItems = await estimateHours({
      extractedFeatures,
      matchedLibraryData,
      projectType,
      platforms,
    });

    // STEP 4: Calculate cost ourselves using the user's rate card (never trust AI math)
    const { lineItems, totalHours, totalCost } = calculateCosts(aiLineItems, req.user.hourlyRate);

    const estimate = await Estimate.create({
      userId: req.user._id,
      title,
      clientName,
      projectType,
      platforms,
      rawDescription: description,
      lineItems,
      totalHours,
      totalCost,
      currency: req.user.currency,
    });

    res.status(201).json(estimate);
  } catch (err) {
    res.status(500).json({ message: "Failed to generate estimate", error: err.message });
  }
};

/** GET /api/estimates - list all estimates for logged-in user */
export const getEstimates = async (req, res) => {
  const estimates = await Estimate.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json(estimates);
};

/** GET /api/estimates/:id */
export const getEstimateById = async (req, res) => {
  const estimate = await Estimate.findOne({ _id: req.params.id, userId: req.user._id });
  if (!estimate) return res.status(404).json({ message: "Estimate not found" });
  res.json(estimate);
};

/** PUT /api/estimates/:id - manual edits to line items (professional tools always allow overrides) */
export const updateEstimate = async (req, res) => {
  try {
    const { lineItems, title, clientName, status } = req.body;
    const estimate = await Estimate.findOne({ _id: req.params.id, userId: req.user._id });
    if (!estimate) return res.status(404).json({ message: "Estimate not found" });

    if (lineItems) {
      // Recalculate totals whenever line items are manually edited
      const totalHours = lineItems.reduce((sum, i) => sum + i.hours, 0);
      const totalCost = lineItems.reduce((sum, i) => sum + i.hours * i.ratePerHour, 0);
      estimate.lineItems = lineItems;
      estimate.totalHours = Math.round(totalHours * 10) / 10;
      estimate.totalCost = Math.round(totalCost * 100) / 100;
    }
    if (title) estimate.title = title;
    if (clientName !== undefined) estimate.clientName = clientName;
    if (status) estimate.status = status;

    await estimate.save();
    res.json(estimate);
  } catch (err) {
    res.status(500).json({ message: "Failed to update estimate", error: err.message });
  }
};

/** DELETE /api/estimates/:id */
export const deleteEstimate = async (req, res) => {
  const estimate = await Estimate.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!estimate) return res.status(404).json({ message: "Estimate not found" });
  res.json({ message: "Estimate deleted" });
};

/** GET /api/estimates/shared/:token - public, no auth, for client-facing view */
export const getSharedEstimate = async (req, res) => {
  const estimate = await Estimate.findOne({ shareToken: req.params.token }).populate(
    "userId",
    "companyName logoUrl"
  );
  if (!estimate) return res.status(404).json({ message: "Estimate not found" });
  res.json(estimate);
};
