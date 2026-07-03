import { ChatAnthropic } from "@langchain/anthropic";
import { ChatOpenAI } from "@langchain/openai";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { StringOutputParser } from "@langchain/core/output_parsers";
import {
  FEATURE_EXTRACTION_PROMPT,
  ESTIMATION_REASONING_PROMPT,
  PROPOSAL_SUMMARY_PROMPT,
} from "../prompts/estimationPrompts.js";

// ─── Constants ──────────────────────────────────────────────────────────────

const DEFAULT_MODELS = {
  anthropic: "claude-3-5-sonnet-20241022",
  openai:    "gpt-4o",
  google:    "gemini-2.5-flash",
};

/**
 * Token budget per step.
 * Gemini 2.5-flash supports large output windows;
 * these values are generous enough to avoid truncation on large projects.
 */
const TOKEN_BUDGETS = {
  features:  8192,   // Step 1: feature extraction (25-40 features)
  estimate:  10240,  // Step 2: estimation with justifications
  summary:   512,    // Step 3: short executive summary
};

const MAX_RETRIES = 2;

// ─── Logger ──────────────────────────────────────────────────────────────────

const log = {
  info:  (...args) => console.log(`[aiService] [INFO]`, ...args),
  warn:  (...args) => console.warn(`[aiService] [WARN]`, ...args),
  error: (...args) => console.error(`[aiService] [ERROR]`, ...args),
};

// ─── Model Factory ───────────────────────────────────────────────────────────

function getChatModel(maxTokens) {
  const provider  = process.env.AI_PROVIDER || "anthropic";
  const modelName = process.env.AI_MODEL || DEFAULT_MODELS[provider] || DEFAULT_MODELS.anthropic;
  const apiKey    = process.env.AI_API_KEY;

  if (!apiKey) throw new Error("Missing AI_API_KEY in .env");

  log.info(`Using provider="${provider}" model="${modelName}" maxTokens=${maxTokens}`);

  if (provider === "anthropic") {
    return new ChatAnthropic({ apiKey, model: modelName, maxTokens });
  } else if (provider === "openai") {
    return new ChatOpenAI({ apiKey, model: modelName, maxCompletionTokens: maxTokens });
  } else if (provider === "google") {
    return new ChatGoogleGenerativeAI({ apiKey, model: modelName, maxOutputTokens: maxTokens });
  } else {
    throw new Error(`Unsupported AI_PROVIDER: "${provider}". Supported: anthropic, openai, google`);
  }
}

// ─── JSON Extraction ─────────────────────────────────────────────────────────

/**
 * Robustly extracts and parses JSON from AI output.
 *
 * Handles:
 *  1. Markdown code fences (```json ... ```)
 *  2. Extra text before/after the JSON object
 *  3. Truncated responses — attempts to auto-close them
 */
function safeParseJSON(text, step = "unknown") {
  log.info(`[step=${step}] Raw AI response length: ${text.length} chars`);

  // Strip markdown code fences
  let cleaned = text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```\s*$/, "")
    .trim();

  // Extract the outermost JSON object (from first `{` to last `}`)
  const firstBrace = cleaned.indexOf("{");
  const lastBrace  = cleaned.lastIndexOf("}");

  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  } else if (firstBrace !== -1) {
    // Likely truncated — attempt to close all open structures
    log.warn(`[step=${step}] Response may be truncated (no closing brace found). Attempting JSON repair...`);
    cleaned = repairTruncatedJSON(cleaned.slice(firstBrace));
  }

  // Attempt clean parse
  try {
    const parsed = JSON.parse(cleaned);
    log.info(`[step=${step}] JSON parsed successfully.`);
    return parsed;
  } catch (err) {
    // Attempt repair as last resort
    log.warn(`[step=${step}] Initial parse failed: ${err.message}. Attempting repair...`);
    try {
      const repaired = repairTruncatedJSON(cleaned);
      const parsed   = JSON.parse(repaired);
      log.warn(`[step=${step}] Repaired JSON parsed successfully (partial data may be present).`);
      return parsed;
    } catch (repairErr) {
      log.error(`[step=${step}] JSON repair failed: ${repairErr.message}`);
      log.error(`[step=${step}] Cleaned text snippet:\n${cleaned.slice(0, 800)}`);
      throw new Error(
        `AI returned invalid JSON at step "${step}": ${err.message}\n` +
        `Raw (first 500 chars): ${text.slice(0, 500)}`
      );
    }
  }
}

/**
 * Attempts to close an unterminated JSON string by tracking
 * open braces, brackets, and string state.
 */
function repairTruncatedJSON(text) {
  let inString = false;
  let escaped  = false;
  const stack  = [];

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (escaped) { escaped = false; continue; }
    if (ch === "\\" && inString) { escaped = true; continue; }
    if (ch === '"') { inString = !inString; continue; }
    if (!inString) {
      if (ch === "{" || ch === "[") stack.push(ch);
      else if (ch === "}" || ch === "]") stack.pop();
    }
  }

  let repaired = text;

  // Close any open string first
  if (inString) repaired += '"';

  // Close any remaining open containers (LIFO)
  const closes = { "{": "}", "[": "]" };
  while (stack.length) {
    repaired += closes[stack.pop()];
  }

  return repaired;
}

// ─── Core AI Caller ──────────────────────────────────────────────────────────

/**
 * Invokes the AI model with retry logic and exponential backoff.
 */
async function callAI(prompt, maxTokens, step = "unknown") {
  let lastError;

  for (let attempt = 1; attempt <= MAX_RETRIES + 1; attempt++) {
    log.info(`[step=${step}] Attempt ${attempt}/${MAX_RETRIES + 1} — calling AI...`);
    try {
      const chatModel = getChatModel(maxTokens);
      const parser    = new StringOutputParser();
      const chain     = chatModel.pipe(parser);
      const result    = await chain.invoke(prompt);
      log.info(`[step=${step}] AI call succeeded on attempt ${attempt}. Response length: ${result.length} chars`);
      return result;
    } catch (err) {
      lastError = err;
      log.warn(`[step=${step}] Attempt ${attempt} failed: ${err.message}`);
      if (attempt <= MAX_RETRIES) {
        const delayMs = attempt * 1500; // 1.5s, 3s backoff
        log.info(`[step=${step}] Retrying in ${delayMs}ms...`);
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
  }

  throw new Error(`[step=${step}] All ${MAX_RETRIES + 1} attempts failed. Last error: ${lastError.message}`);
}

// ─── Public API ──────────────────────────────────────────────────────────────

/** STEP 1: Extract structured features from free-text description */
export async function extractFeatures({ description, projectType, platforms }) {
  log.info(`extractFeatures() — projectType="${projectType}" platforms=[${platforms.join(", ")}] descriptionLength=${description.length}`);

  const prompt = FEATURE_EXTRACTION_PROMPT({ description, projectType, platforms });
  const raw    = await callAI(prompt, TOKEN_BUDGETS.features, "extract-features");
  const parsed = safeParseJSON(raw, "extract-features");

  const features = parsed.features || [];
  log.info(`extractFeatures() completed — ${features.length} features extracted.`);
  return features;
}

/** STEP 2: Reason about final hours, grounded in the feature library */
export async function estimateHours({ extractedFeatures, matchedLibraryData, projectType, platforms }) {
  log.info(`estimateHours() — ${extractedFeatures.length} features to estimate, projectType="${projectType}"`);

  const prompt    = ESTIMATION_REASONING_PROMPT({ extractedFeatures, matchedLibraryData, projectType, platforms });
  const raw       = await callAI(prompt, TOKEN_BUDGETS.estimate, "estimate-hours");
  const parsed    = safeParseJSON(raw, "estimate-hours");

  const lineItems = parsed.lineItems || [];
  log.info(`estimateHours() completed — ${lineItems.length} line items returned.`);
  return lineItems;
}

/** STEP 3 (optional): Generate a client-facing executive summary */
export async function generateProposalSummary({ title, totalHours, totalCost, currency, lineItemCount }) {
  log.info(`generateProposalSummary() — title="${title}" totalHours=${totalHours} lineItemCount=${lineItemCount}`);

  const prompt = PROPOSAL_SUMMARY_PROMPT({ title, totalHours, totalCost, currency, lineItemCount });
  const raw    = await callAI(prompt, TOKEN_BUDGETS.summary, "proposal-summary");

  log.info(`generateProposalSummary() completed.`);
  return raw.trim();
}

