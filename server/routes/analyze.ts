import "dotenv/config";
import { Router } from "express";
import multer from "multer";
import { extractTextFromBuffer } from "../services/extractor";
import { analyzeContract } from "../services/groq";
import { calculateRiskScore } from "../services/scorer";
import { createClient } from "@supabase/supabase-js";
import type { AnalysisResult, Role } from "../../src/types";

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

const supabase = createClient(
  process.env.SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

router.post("/", upload.single("file"), async (req, res) => {
  try {
    const { text, role } = req.body as { text?: string; role?: Role };
    let contractText = text;

    if (req.file) {
      contractText = await extractTextFromBuffer(req.file.buffer, req.file.mimetype);
    }

    if (!contractText) {
      return res.status(400).json({ error: "No contract text provided" });
    }

    // Using Groq for contract analysis
    const analysis = await analyzeContract(contractText, role || "customer");

    const overallScore = calculateRiskScore(analysis.categories);
    
    const result: AnalysisResult = {
      id: "",
      ...analysis,
      overallScore,
      role: role || "customer",
      fileName: req.file?.originalname || "Pasted Text",
      createdAt: new Date().toISOString(),
    };

    // Save to Supabase if user is authenticated
    const authHeader = req.headers.authorization;
    if (authHeader) {
      const token = authHeader.split(" ")[1];
      const { data: { user } } = await supabase.auth.getUser(token);
      
      if (user) {
        const { data, error } = await supabase
          .from("analyses")
          .insert({
            user_id: user.id,
            file_name: result.fileName,
            contract_text: contractText,
            role: result.role,
            overall_score: result.overallScore,
            verdict: result.verdict,
            description: result.description,
            category_scores: result.categories,
            clauses: result.clauses,
          })
          .select()
          .single();

        if (error) console.error("Supabase Save Error:", error);
        if (data) result.id = data.id;
      }
    }

    res.json(result);
  } catch (error: any) {
    console.error("Analysis Route Error:", error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
