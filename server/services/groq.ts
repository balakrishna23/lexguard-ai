import "dotenv/config";
import Groq from "groq-sdk";
import type { AnalysisResult } from "../../src/types";

type ContractAnalysisResponse = Pick<
  AnalysisResult,
  "verdict" | "description" | "categories" | "clauses"
>;

const CONFIGURED_MODEL = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
const FALLBACK_MODELS = [CONFIGURED_MODEL, "mixtral-8x7b-32768"].filter(
  (model, index, models) => models.indexOf(model) === index
);

export async function analyzeContract(
  contractText: string,
  role: string
): Promise<ContractAnalysisResponse> {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY is not configured");
  }

  const client = new Groq({ apiKey });

  const systemPrompt = `You are a senior legal engineer specializing in commercial contract risk analysis.
Return ONLY a valid JSON object. No markdown, no backticks, no explanation, no extra text.

Use this exact schema:

{
  "verdict": string,
  "description": string (2 sentences max),
  "categories": {
    "liability": number (0-100),
    "indemnification": number (0-100),
    "dataPrivacy": number (0-100),
    "termination": number (0-100)
  },
  "clauses": [
    {
      "id": string (short slug),
      "title": string (clause category name),
      "snippet": string (verbatim excerpt <=50 chars, or typical language),
      "riskLevel": "High" | "Medium" | "Low",
      "reasoning": string (2-3 sentences, why risky for the given role),
      "originalText": string (the full problematic clause),
      "suggestedRedline": string (safer rewritten version)
    }
  ]
}

Rules:
- Risk scored strictly from the ${role}'s perspective.
- High = significantly harmful to ${role}.
- Missing protections = high risk.
- Use weights: Liability 35%, Indemnification 30%, Data Privacy 20%, Termination 15%.
- Suggested redlines must be realistic and protective for ${role}.`;

  const userPrompt = `Role: ${role}\n\nContract Text:\n${contractText}`;

  let lastError: unknown;

  for (const model of FALLBACK_MODELS) {
    try {
      const response = await client.chat.completions.create({
        model,
        temperature: 0.1,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      });

      const rawContent = response.choices[0]?.message?.content?.trim() || "";
      if (!rawContent) {
        throw new Error(`Empty response from model ${model}`);
      }

      try {
        return JSON.parse(rawContent) as ContractAnalysisResponse;
      } catch (parseError) {
        console.error("Groq raw response that failed JSON.parse:", rawContent);
        throw new Error(
          `Invalid JSON from model ${model}: ${
            parseError instanceof Error ? parseError.message : "Unknown parse error"
          }`
        );
      }
    } catch (error) {
      console.error(
        `Groq model ${model} failed:`,
        error instanceof Error ? error.message : error
      );
      lastError = error;
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("All Groq models failed");
}
