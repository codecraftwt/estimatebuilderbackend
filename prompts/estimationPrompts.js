/**
 * PROMPT ENGINEERING NOTES
 * ------------------------
 * We use a TWO-STEP pipeline instead of one big prompt:
 *   Step 1: Extract structured features from free-text description
 *   Step 2: Reason about complexity/hours USING our own feature library as ground truth
 *
 * Why two steps instead of one?
 * - Single-shot prompts that ask an LLM to "estimate hours" tend to hallucinate numbers
 *   with no grounding, and produce different results every run.
 * - By grounding Step 2 in YOUR feature library's baseHours, the AI's job becomes
 *   "select and adjust", not "invent" - far more consistent and defensible to a client.
 * - Splitting into two steps also lets you cache/reuse Step 1 output for editing later.
 */

export const FEATURE_EXTRACTION_PROMPT = ({ description, projectType, platforms }) => `
You are a senior technical project scoping assistant. A client or freelancer has described
a software project. Your job is ONLY to extract a structured list of features - do NOT
estimate hours or cost yet.

Project type: ${projectType}
Target platforms: ${platforms.join(", ")}

Project description:
"""
${description}
"""

Instructions:
1. Read the description carefully and identify every distinct feature or capability implied,
   including ones the client didn't explicitly name but that are clearly required
   (e.g. "users can log in" implies password reset, session handling).
2. For each feature, assign:
   - "name": short, clear feature name (e.g. "Social Login (Google/Apple)")
   - "category": one of [Auth, Payments, Chat, Notifications, Admin Panel, Content Management,
     Search, Media/Upload, Social Features, Booking/Scheduling, Analytics/Reporting,
     Third-Party Integration, UI/UX Design, DevOps/Infrastructure, Testing/QA, Other]
   - "complexity": "low", "medium", or "high" based on typical implementation effort
   - "reasoning": one short sentence explaining why you included it and chose that complexity

3. Do not include generic project setup tasks (repo setup, CI/CD) unless the client
   specifically mentions infrastructure needs - those are handled separately.
4. Be thorough but realistic - a typical MVP has 8-20 features, a complex platform may have 25-40.

Return ONLY valid JSON in this exact structure, with no preamble, no markdown code fences, no explanation:

{
  "features": [
    {
      "name": "string",
      "category": "string",
      "complexity": "low" | "medium" | "high",
      "reasoning": "string"
    }
  ]
}
`;

export const ESTIMATION_REASONING_PROMPT = ({ extractedFeatures, matchedLibraryData, projectType, platforms }) => `
You are a senior technical estimator at a software development agency. You will finalize
hour estimates for a project's features using YOUR AGENCY'S OWN base-hour library as the
grounding reference - do not invent numbers outside logical adjustments to these ranges.

Project type: ${projectType}
Platforms: ${platforms.join(", ")}
Number of platforms (affects multi-platform features): ${platforms.length}

Here are the extracted features along with the matched base-hour ranges from our
internal feature library (baseHours = hours for a single platform at that complexity):

${JSON.stringify(matchedLibraryData, null, 2)}

Instructions:
1. For each feature, select a final hour estimate. Start from the matched baseHours value
   for its complexity tier, then adjust up or down (within +/-30% of that base) ONLY if the
   feature's context (multi-platform reuse, unusual integration, stated constraints) justifies it.
2. If a feature applies to multiple platforms (e.g. "Mobile" + "Web"), do NOT simply multiply
   hours by platform count - shared backend logic is only built once. Add roughly 30-40% extra
   hours per additional platform for UI-only rework, not 100%.
3. Assign a "role" to each feature from: junior, mid, senior, designer, qa - based on who
   would typically execute this work.
4. Write a one-sentence "justification" per feature explaining the final hour number in
   plain language a non-technical client could understand.
5. Do not recalculate cost - only return hours. Cost is calculated separately from the
   agency's own rate card.

Return ONLY valid JSON in this exact structure, with no preamble, no markdown code fences:

{
  "lineItems": [
    {
      "name": "string",
      "category": "string",
      "complexity": "low" | "medium" | "high",
      "hours": number,
      "role": "junior" | "mid" | "senior" | "designer" | "qa",
      "justification": "string"
    }
  ]
}
`;

/**
 * OPTIONAL Step 3 (Phase 2 feature): Executive summary generator
 * Use this to turn the final numbers into client-friendly proposal copy.
 */
export const PROPOSAL_SUMMARY_PROMPT = ({ title, totalHours, totalCost, currency, lineItemCount }) => `
Write a short, professional 3-4 sentence executive summary for a project estimate proposal.

Project title: ${title}
Total features scoped: ${lineItemCount}
Total estimated hours: ${totalHours}
Total estimated cost: ${totalCost} ${currency}

Tone: confident, professional, client-facing. No fluff, no exclamation marks, no emojis.
Do not repeat the raw numbers verbatim in a list - weave them into natural sentences.
Return plain text only, no markdown.
`;
