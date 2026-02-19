import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { GlassCard } from "@/components/glass-card";
import { ThemeToggle } from "@/components/theme-toggle";
import { TasksGrid } from "@/components/tasks-grid";
import { getUserData, clearUserData, getCachedTimings, setCachedTimings } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Sunrise, Sunset, LogOut, MapPin, AlertCircle } from "lucide-react";

interface TimingData {
  sehri: string;
  iftar: string;
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function MainPage() {
  const [, setLocation] = useLocation();
  const userData = getUserData();
  const [timing, setTiming] = useState<TimingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userData) {
      setLocation("/");
      return;
    }

    const fetchTimings = async () => {
      setLoading(true);
      setError("");

      const todayKey = getTodayDateString();
      const cached = getCachedTimings();
      if (cached && cached[todayKey]) {
        setTiming(cached[todayKey]);
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(
          `/api/timings?city=${encodeURIComponent(userData.district)}&country=${encodeURIComponent(userData.country)}&date=${todayKey}`
        );

        if (!res.ok) {
          const errData = await res.json().catch(() => ({ message: "Failed to fetch prayer times" }));
          throw new Error(errData.message || "Failed to fetch prayer times");
        }

        const data = await res.json();
        const t: TimingData = {
          sehri: data.sehri,
          iftar: data.iftar,
        };

        setTiming(t);

        const existingCache = cached || {};
        existingCache[todayKey] = t;
        setCachedTimings(existingCache);
      } catch (err: any) {
        setError(err.message || "Could not load prayer times. Please check your district name.");
      } finally {
        setLoading(false);
      }
    };

    fetchTimings();
  }, []);

  if (!userData) return null;

  const handleLogout = () => {
    clearUserData();
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-slate-100 to-indigo-50 dark:from-[hsl(271,60%,6%)] dark:via-[hsl(280,50%,10%)] dark:to-[hsl(260,40%,8%)]">

      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/60 dark:bg-black/40 border-b border-white/20 dark:border-white/10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <h1 className="text-lg font-bold text-foreground truncate" data-testid="text-dashboard-title">
              Ramadan Tracker
            </h1>
          </div>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button
              size="icon"
              variant="ghost"
              onClick={handleLogout}
              data-testid="button-logout"
              className="text-foreground/70"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center gap-2 text-muted-foreground" data-testid="text-greeting">
          <MapPin className="w-4 h-4 shrink-0" />
          <span className="text-sm" data-testid="text-location">
            {userData.district}, {userData.country} &mdash; Assalamu Alaikum, <span className="font-medium text-foreground" data-testid="text-user-name">{userData.name}</span>
          </span>
        </div>

        <GlassCard className="p-6 sm:p-8" data-testid="card-prayer-times">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-4 font-medium" data-testid="text-current-date">
            {formatDate(getTodayDateString())}
          </p>

          {loading ? (
            <div className="grid grid-cols-2 gap-6" data-testid="skeleton-prayer-times">
              <div className="space-y-3">
                <Skeleton className="h-4 w-16 bg-white/10" />
                <Skeleton className="h-10 w-32 bg-white/10" />
              </div>
              <div className="space-y-3">
                <Skeleton className="h-4 w-16 bg-white/10" />
                <Skeleton className="h-10 w-32 bg-white/10" />
              </div>
            </div>
          ) : error ? (
            <div className="flex items-start gap-3 text-destructive" data-testid="text-timing-error">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">Could not load prayer times</p>
                <p className="text-sm text-muted-foreground mt-1">{error}</p>
              </div>
            </div>
          ) : timing ? (
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1" data-testid="section-sehri">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Sunrise className="w-5 h-5 text-amber-400" />
                  <span className="text-sm font-medium uppercase tracking-wide">Sehri</span>
                </div>
                <p className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight" data-testid="text-sehri-time">
                  {timing.sehri}
                </p>
              </div>
              <div className="space-y-1" data-testid="section-iftar">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Sunset className="w-5 h-5 text-orange-400" />
                  <span className="text-sm font-medium uppercase tracking-wide">Iftar</span>
                </div>
                <p className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight" data-testid="text-iftar-time">
                  {timing.iftar}
                </p>
              </div>
            </div>
          ) : null}
        </GlassCard>

        <TasksGrid startDate={userData.date} />
      </main>
    </div>
  );
}
