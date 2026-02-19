import type { Express } from "express";
import { createServer, type Server } from "http";

function to12Hour(time24: string): string {
  const cleaned = time24.replace(/\s*\(.*\)/, "").trim();
  const [hourStr, minuteStr] = cleaned.split(":");
  let hour = parseInt(hourStr, 10);
  const minute = minuteStr;
  const ampm = hour >= 12 ? "PM" : "AM";
  if (hour === 0) hour = 12;
  else if (hour > 12) hour -= 12;
  return `${hour}:${minute} ${ampm}`;
}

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
      const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city as string)}&country=${encodeURIComponent(country as string)}&method=1&school=1&date=${encodeURIComponent(date as string)}`;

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
        sehri: to12Hour(timings.Fajr),
        iftar: to12Hour(timings.Maghrib),
      });
    } catch (err) {
      console.error("Error fetching prayer times:", err);
      res.status(500).json({ message: "Failed to fetch prayer times. Please try again later." });
    }
  });

  return httpServer;
}
