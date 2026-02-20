import { useState } from "react";
import { useLocation } from "wouter";
import { GlassCard } from "@/components/glass-card";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { saveUserData } from "@/lib/storage";
import { CITIES, type City } from "@/lib/prayer-times";
import { BookOpen, ArrowRight } from "lucide-react";

const RAMADAN_START = "2026-02-19";

function getRamadanDay(dateStr: string): number {
  const start = new Date(RAMADAN_START);
  const selected = new Date(dateStr);
  start.setHours(0, 0, 0, 0);
  selected.setHours(0, 0, 0, 0);
  return Math.floor((selected.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
}

export default function FormPage() {
  const [, setLocation] = useLocation();
  const [name, setName] = useState("");
  const [city, setCity] = useState<City>("Dhaka");
  const [date, setDate] = useState("2026-02-19");
  const [error, setError] = useState("");

  const ramadanDay = getRamadanDay(date);
  const isValidRamadanDay = ramadanDay >= 1 && ramadanDay <= 30;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!isValidRamadanDay) {
      setError("Please select a date within Ramadan (Feb 19 - Mar 20, 2026).");
      return;
    }

    saveUserData({
      name: name.trim(),
      city,
      date,
    });

    fetch("/api/track-user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), district: city }),
    }).catch(() => {});

    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative bg-gradient-to-br from-purple-100 via-slate-100 to-indigo-50 dark:from-[hsl(271,60%,6%)] dark:via-[hsl(280,50%,10%)] dark:to-[hsl(260,40%,8%)]">

      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 dark:bg-primary/30 mb-2">
            <BookOpen className="w-8 h-8 text-primary dark:text-purple-300" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground" data-testid="text-app-title">
            Ramadan Tracker
          </h1>
          <p className="text-muted-foreground text-base" data-testid="text-app-subtitle">
            Track your Sehri & Iftar times and daily ibadah
          </p>
        </div>

        <GlassCard className="p-6">
          <form onSubmit={handleSubmit} className="space-y-5" data-testid="form-user-setup">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground/90 font-medium">
                Your Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                data-testid="input-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="city" className="text-foreground/90 font-medium">
                City
              </Label>
              <Select value={city} onValueChange={(val) => setCity(val as City)}>
                <SelectTrigger data-testid="select-city">
                  <SelectValue placeholder="Select your city" />
                </SelectTrigger>
                <SelectContent>
                  {CITIES.map((c) => (
                    <SelectItem key={c} value={c} data-testid={`option-city-${c.toLowerCase().replace(/['\s]/g, "-")}`}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="date" className="text-foreground/90 font-medium">
                Select Date
              </Label>
              <Input
                id="date"
                type="date"
                value={date}
                min="2026-02-19"
                max="2026-03-20"
                onChange={(e) => {
                  const val = e.target.value;
                  if (val && val >= "2026-02-19" && val <= "2026-03-20") {
                    setDate(val);
                  }
                }}
                data-testid="input-date"
              />
              {isValidRamadanDay && (
                <p className="text-xs text-primary dark:text-purple-300 font-medium" data-testid="text-ramadan-day-preview">
                  Ramadan Day {ramadanDay}
                </p>
              )}
            </div>

            {error && (
              <p className="text-sm text-destructive font-medium" data-testid="text-form-error">
                {error}
              </p>
            )}

            <Button
              type="submit"
              className="w-full gap-2"
              data-testid="button-continue"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        </GlassCard>

        <p
          className="text-center text-sm text-muted-foreground leading-relaxed px-4 mt-6"
          style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
          data-testid="text-quran-verse"
        >
          "শীঘ্রই তোমার রব তোমাকে এত দিবেন, যে তুমি খুশি হয়ে যাবে।"
          <br />
          <span className="text-xs">(সূরা আদ দুহা:৫)</span>
        </p>
      </div>
    </div>
  );
}
