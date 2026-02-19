import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/timings", async (req, res) => {
    const { city, country, date } = req.query;

    if (!city || !country || !date) {
      return res.status(400).json({ message: "Missing city, country, or date parameter" });
    }

    try {
      const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city as string)}&country=${encodeURIComponent(country as string)}&method=2&date=${encodeURIComponent(date as string)}`;

      const response = await fetch(url);

      if (!response.ok) {
        return res.status(502).json({ message: "Invalid district or city name. Please check and try again." });
      }

      const data = await response.json();

      if (data.code !== 200 || !data.data?.timings) {
        return res.status(502).json({ message: "Invalid district or city name. Please check and try again." });
      }

      const timings = data.data.timings;

      res.json({
        sehri: timings.Fajr,
        iftar: timings.Maghrib,
        fajr: timings.Fajr,
        sunrise: timings.Sunrise,
        dhuhr: timings.Dhuhr,
        asr: timings.Asr,
        maghrib: timings.Maghrib,
        isha: timings.Isha,
      });
    } catch (err) {
      console.error("Error fetching prayer times:", err);
      res.status(500).json({ message: "Failed to fetch prayer times. Please try again later." });
    }
  });

  return httpServer;
}
