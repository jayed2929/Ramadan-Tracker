import { useState, useEffect } from "react";
import { GlassCard } from "@/components/glass-card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { getTaskProgress, saveTaskProgress, type TaskProgress } from "@/lib/storage";
import { BookOpen, Heart, Moon, HandCoins } from "lucide-react";

const TASKS = [
  { key: "quran" as const, label: "Quran", icon: BookOpen },
  { key: "zikr" as const, label: "Zikr", icon: Heart },
  { key: "tahajjud" as const, label: "Tahajjud", icon: Moon },
  { key: "sadaqah" as const, label: "Sadaqah", icon: HandCoins },
];

interface TasksGridProps {
  startDate: string;
}

function getDayNumber(startDate: string): number {
  const start = new Date(startDate);
  const today = new Date();
  start.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  const diff = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diff + 1;
}

export function TasksGrid({ startDate }: TasksGridProps) {
  const [progress, setProgress] = useState<TaskProgress>({});
  const currentDay = getDayNumber(startDate);

  useEffect(() => {
    setProgress(getTaskProgress());
  }, []);

  const toggleTask = (day: number, task: keyof TaskProgress[number]) => {
    const updated = { ...progress };
    if (!updated[day]) {
      updated[day] = { quran: false, zikr: false, tahajjud: false, sadaqah: false };
    }
    updated[day] = { ...updated[day], [task]: !updated[day][task] };
    setProgress(updated);
    saveTaskProgress(updated);
  };

  const totalTasks = 30 * 4;
  let completedTasks = 0;
  for (let d = 1; d <= 30; d++) {
    if (progress[d]) {
      TASKS.forEach((t) => {
        if (progress[d][t.key]) completedTasks++;
      });
    }
  }
  const percentage = Math.round((completedTasks / totalTasks) * 100);

  const getDateForDay = (day: number) => {
    const start = new Date(startDate);
    start.setDate(start.getDate() + day - 1);
    return start.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  return (
    <div className="space-y-6">
      <GlassCard className="p-5">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-lg font-semibold text-foreground" data-testid="text-progress-title">
              Overall Progress
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5" data-testid="text-progress-count">
              {completedTasks} of {totalTasks} tasks completed
            </p>
          </div>
          <span className="text-2xl font-bold text-primary dark:text-purple-300" data-testid="text-progress-percent">
            {percentage}%
          </span>
        </div>
        <div className="mt-4">
          <Progress value={percentage} className="h-3 bg-white/10 dark:bg-white/5" data-testid="progress-bar" />
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
          const isToday = currentDay >= 1 && currentDay <= 30 && day === currentDay;
          const isPast = currentDay >= 1 && day < currentDay;
          const dayProgress = progress[day] || { quran: false, zikr: false, tahajjud: false, sadaqah: false };
          const dayComplete = TASKS.every((t) => dayProgress[t.key]);

          return (
            <GlassCard
              key={day}
              className={`p-4 transition-all duration-200 ${
                isToday
                  ? "ring-2 ring-primary dark:ring-purple-400 bg-primary/10 dark:bg-purple-500/10"
                  : dayComplete
                  ? "bg-green-500/5 dark:bg-green-500/10"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3" data-testid={`header-day-${day}`}>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm font-bold ${
                      isToday
                        ? "text-primary dark:text-purple-300"
                        : "text-foreground/80"
                    }`}
                    data-testid={`text-day-number-${day}`}
                  >
                    Day {day}
                  </span>
                  {isToday && (
                    <span
                      className="text-[10px] uppercase tracking-wider font-semibold bg-primary/20 dark:bg-purple-500/30 text-primary dark:text-purple-200 px-2 py-0.5 rounded-full"
                      data-testid="badge-today"
                    >
                      Today
                    </span>
                  )}
                </div>
                <span className="text-xs text-muted-foreground" data-testid={`text-day-date-${day}`}>
                  {getDateForDay(day)}
                </span>
              </div>

              <div className="space-y-2">
                {TASKS.map((task) => {
                  const Icon = task.icon;
                  const checked = dayProgress[task.key];
                  return (
                    <label
                      key={task.key}
                      className={`flex items-center gap-2.5 cursor-pointer py-0.5 ${
                        isPast && !checked ? "opacity-50" : ""
                      }`}
                      data-testid={`label-task-${day}-${task.key}`}
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={() => toggleTask(day, task.key)}
                        data-testid={`checkbox-${day}-${task.key}`}
                      />
                      <Icon className={`w-3.5 h-3.5 ${checked ? "text-primary dark:text-purple-300" : "text-muted-foreground"}`} />
                      <span
                        className={`text-sm ${
                          checked
                            ? "text-foreground line-through opacity-60"
                            : "text-foreground/80"
                        }`}
                        data-testid={`text-task-${day}-${task.key}`}
                      >
                        {task.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
