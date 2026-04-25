import express from "express";
import cors from "cors";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const [{ default: analyzeRoutes }, { default: reportsRoutes }] = await Promise.all([
    import("./server/routes/analyze"),
    import("./server/routes/reports"),
  ]);

  app.use(cors());
  app.use(express.json());

  // API Routes
  app.use("/api/analyze", analyzeRoutes);
  app.use("/api/reports", reportsRoutes);

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`LexGuard server running on http://localhost:${PORT}`);
  });
}

startServer();
