import "dotenv/config";
import { Router } from "express";
import { createClient } from "@supabase/supabase-js";

const router = Router();
const supabase = createClient(
  process.env.SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

// Middleware to verify Supabase Auth
const verifyAuth = async (req: any, res: any, next: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: "Unauthorized" });

  const token = authHeader.split(" ")[1];
  const { data: { user }, error } = await supabase.auth.getUser(token);

  if (error || !user) return res.status(401).json({ error: "Unauthorized" });
  req.user = user;
  next();
};

router.get("/", verifyAuth, async (req: any, res) => {
  const { data, error } = await supabase
    .from("analyses")
    .select("id, file_name, overall_score, verdict, created_at")
    .eq("user_id", req.user.id)
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

router.get("/:id", verifyAuth, async (req: any, res) => {
  const { data, error } = await supabase
    .from("analyses")
    .select("*")
    .eq("id", req.params.id)
    .eq("user_id", req.user.id)
    .single();

  if (error) return res.status(404).json({ error: "Report not found" });
  res.json(data);
});

export default router;
