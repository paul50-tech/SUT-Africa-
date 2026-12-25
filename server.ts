import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.set("trust proxy", true);
  app.use(express.json());

  const resolveBaseUrl = (req: express.Request) => {
    const envUrl = process.env.APP_URL?.trim().replace(/\/$/, "");
    if (envUrl) return envUrl;
    const proto = req.protocol || "https";
    const host = req.get("host") || "localhost:3000";
    return `${proto}://${host}`;
  };

  // Search engine crawler directives
  app.get("/robots.txt", (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    res.type("text/plain").send(
      `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
  });

  // Dynamic XML Sitemap
  app.get("/sitemap.xml", (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    const today = new Date().toISOString().split("T")[0];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;
    res.type("application/xml").send(xml);
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "SUT Africa API" });
  });

  // Vite middleware for development & static serving for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🌍 SUT Africa Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
