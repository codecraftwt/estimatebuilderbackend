import Feature from "../models/Feature.js";

/**
 * Finds the closest matching feature in our library for a given AI-extracted feature.
 * Uses simple category + keyword matching. This is intentionally simple and
 * explainable rather than a fuzzy ML matcher - keeps the system debuggable.
 */
export async function matchFeaturesToLibrary(extractedFeatures) {
  const libraryFeatures = await Feature.find({});

  return extractedFeatures.map((extracted) => {
    const nameLower = extracted.name.toLowerCase();
    const categoryLower = extracted.category.toLowerCase();

    // 1. Try exact/partial name match within the same category
    let match = libraryFeatures.find(
      (lib) =>
        lib.category.toLowerCase() === categoryLower &&
        (nameLower.includes(lib.featureName.toLowerCase()) ||
          lib.featureName.toLowerCase().includes(nameLower))
    );

    // 2. Fall back to any feature in the same category
    if (!match) {
      match = libraryFeatures.find((lib) => lib.category.toLowerCase() === categoryLower);
    }

    // 3. Fall back to a generic "Other" default so nothing is unpriced
    if (!match) {
      match = {
        featureName: "Custom / Uncategorized Feature",
        baseHours: { low: 6, medium: 14, high: 28 },
        primaryRole: "mid",
      };
    }

    return {
      extractedName: extracted.name,
      category: extracted.category,
      complexity: extracted.complexity,
      reasoning: extracted.reasoning,
      matchedLibraryFeature: match.featureName,
      baseHours: match.baseHours,
      suggestedRole: match.primaryRole,
    };
  });
}

/**
 * Takes the AI's final line items (hours + role) and calculates cost
 * using the USER'S OWN rate card. This math is ALWAYS done here in code,
 * never trusted to the AI, so numbers are consistent and auditable.
 */
export function calculateCosts(lineItems, hourlyRate) {
  const pricedItems = lineItems.map((item) => {
    const rate = hourlyRate[item.role] || hourlyRate.mid;
    const cost = Math.round(item.hours * rate * 100) / 100;
    return { ...item, ratePerHour: rate, cost };
  });

  const totalHours = pricedItems.reduce((sum, item) => sum + item.hours, 0);
  const totalCost = pricedItems.reduce((sum, item) => sum + item.cost, 0);

  return {
    lineItems: pricedItems,
    totalHours: Math.round(totalHours * 10) / 10,
    totalCost: Math.round(totalCost * 100) / 100,
  };
}

/** Applies a platform-count multiplier adjustment as a safety net (belt + suspenders vs AI). */
export function applyPlatformAdjustment(hours, platformCount) {
  if (platformCount <= 1) return hours;
  const extraPlatforms = platformCount - 1;
  return Math.round(hours * (1 + extraPlatforms * 0.35) * 10) / 10;
}
