import type { Express } from "express";
import { createServer, type Server } from "http";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/track-user", async (req, res) => {
    const { name, district } = req.body;

    if (!name || !district) {
      return res.status(400).json({ message: "Missing name or district" });
    }

    try {
      const { error } = await supabase
        .from("users")
        .insert([{ Name: name, District: district }]);

      if (error) {
        console.error("Supabase insert error:", error);
        return res.status(500).json({ message: "Failed to save user data" });
      }

      res.json({ success: true });
    } catch (err) {
      console.error("Error tracking user:", err);
      res.status(500).json({ message: "Failed to save user data" });
    }
  });

  return httpServer;
}
