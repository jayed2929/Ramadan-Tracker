import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { GlassCard } from "@/components/glass-card";
import { ThemeToggle } from "@/components/theme-toggle";
import { getUserData, clearUserData, getTaskProgress, saveTaskProgress, getCachedTimings, setCachedTimings, type TaskProgress } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { Sunrise, Sunset, ArrowLeft, MapPin, AlertCircle, BookOpen, Heart, Moon, HandCoins, CalendarDays } from "lucide-react";

const RAMADAN_START = "2026-02-19";

const TASKS = [
  { key: "quran" as const, label: "Read Quran", icon: BookOpen },
  { key: "zikr" as const, label: "Zikr", icon: Heart },
  { key: "tahajjud" as const, label: "Tahajjud", icon: Moon },
  { key: "sadaqah" as const, label: "Sadaqah", icon: HandCoins },
];

interface TimingData {
  sehri: string;
  iftar: string;
}

function getRamadanDay(dateStr: string): number {
  const start = new Date(RAMADAN_START);
  const selected = new Date(dateStr);
  start.setHours(0, 0, 0, 0);
  selected.setHours(0, 0, 0, 0);
  return Math.floor((selected.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
}

function formatDateDisplay(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function MainPage() {
  const [, setLocation] = useLocation();
  const userData = getUserData();
  const [timing, setTiming] = useState<TimingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState<TaskProgress>({});

  const selectedDate = userData?.date || "2026-02-19";
  const ramadanDay = getRamadanDay(selectedDate);

  useEffect(() => {
    if (!userData) {
      setLocation("/");
      return;
    }
    const day = getRamadanDay(userData.date);
    if (day < 1 || day > 30) {
      setLocation("/");
      return;
    }
    setProgress(getTaskProgress());
  }, []);

  useEffect(() => {
    if (!userData) return;

    const fetchTimings = async () => {
      setLoading(true);
      setError("");

      const cached = getCachedTimings();
      if (cached && cached[selectedDate]) {
        setTiming(cached[selectedDate]);
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(
          `/api/timings?city=${encodeURIComponent(userData.district)}&country=${encodeURIComponent(userData.country)}&date=${selectedDate}`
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
        existingCache[selectedDate] = t;
        setCachedTimings(existingCache);
      } catch (err: any) {
        setError(err.message || "Could not load prayer times. Please check your district name.");
      } finally {
        setLoading(false);
      }
    };

    fetchTimings();
  }, [selectedDate]);

  if (!userData) return null;

  const handleBack = () => {
    setLocation("/");
  };

  const dayProgress = progress[ramadanDay] || { quran: false, zikr: false, tahajjud: false, sadaqah: false };
  const completedCount = TASKS.filter((t) => dayProgress[t.key]).length;

  const toggleTask = (task: keyof TaskProgress[number]) => {
    const updated = { ...progress };
    if (!updated[ramadanDay]) {
      updated[ramadanDay] = { quran: false, zikr: false, tahajjud: false, sadaqah: false };
    }
    updated[ramadanDay] = { ...updated[ramadanDay], [task]: !updated[ramadanDay][task] };
    setProgress(updated);
    saveTaskProgress(updated);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-slate-100 to-indigo-50 dark:from-[hsl(271,60%,6%)] dark:via-[hsl(280,50%,10%)] dark:to-[hsl(260,40%,8%)]">

      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/60 dark:bg-black/40 border-b border-white/20 dark:border-white/10">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <Button
              size="icon"
              variant="ghost"
              onClick={handleBack}
              data-testid="button-back"
              className="text-foreground/70"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <h1 className="text-lg font-bold text-foreground truncate" data-testid="text-dashboard-title">
              Ramadan Tracker
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 py-6 space-y-5">
        <div className="flex items-center gap-2 text-muted-foreground" data-testid="text-greeting">
          <MapPin className="w-4 h-4 shrink-0" />
          <span className="text-sm" data-testid="text-location">
            {userData.district}, {userData.country} &mdash; Assalamu Alaikum, <span className="font-medium text-foreground" data-testid="text-user-name">{userData.name}</span>
          </span>
        </div>

        <GlassCard className="p-6 sm:p-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <CalendarDays className="w-5 h-5 text-primary dark:text-purple-300" />
            <span className="text-2xl font-bold text-primary dark:text-purple-300" data-testid="text-ramadan-day">
              Ramadan Day {ramadanDay}
            </span>
          </div>
          <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium" data-testid="text-selected-date">
            {formatDateDisplay(selectedDate)}
          </p>
        </GlassCard>

        <GlassCard className="p-6 sm:p-8">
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

        <GlassCard className="p-6">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-lg font-semibold text-foreground" data-testid="text-tasks-title">
              Today's Tasks
            </h2>
            <span className="text-sm text-muted-foreground" data-testid="text-tasks-count">
              {completedCount} / {TASKS.length}
            </span>
          </div>

          <div className="space-y-4">
            {TASKS.map((task) => {
              const Icon = task.icon;
              const checked = dayProgress[task.key];
              return (
                <label
                  key={task.key}
                  className="flex items-center gap-3 cursor-pointer py-1"
                  data-testid={`label-task-${task.key}`}
                >
                  <Checkbox
                    checked={checked}
                    onCheckedChange={() => toggleTask(task.key)}
                    data-testid={`checkbox-${task.key}`}
                  />
                  <Icon className={`w-4 h-4 ${checked ? "text-primary dark:text-purple-300" : "text-muted-foreground"}`} />
                  <span
                    className={`text-base ${
                      checked
                        ? "text-foreground line-through opacity-60"
                        : "text-foreground/90"
                    }`}
                    data-testid={`text-task-${task.key}`}
                  >
                    {task.label}
                  </span>
                </label>
              );
            })}
          </div>

          {completedCount === TASKS.length && (
            <div className="mt-5 text-center">
              <p className="text-sm font-medium text-primary dark:text-purple-300" data-testid="text-all-complete">
                All tasks completed for this day!
              </p>
            </div>
          )}
        </GlassCard>
      </main>
    </div>
  );
}
