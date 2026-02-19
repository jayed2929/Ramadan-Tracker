export interface UserData {
  name: string;
  district: string;
  country: string;
  date: string;
}

export interface TaskProgress {
  [day: number]: {
    quran: boolean;
    zikr: boolean;
    tahajjud: boolean;
    sadaqah: boolean;
  };
}

const USER_KEY = "ramadan-user";
const TASKS_KEY = "ramadan-tasks";
const TIMINGS_KEY = "ramadan-timings-cache";

export function saveUserData(data: UserData) {
  localStorage.setItem(USER_KEY, JSON.stringify(data));
}

export function getUserData(): UserData | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearUserData() {
  localStorage.removeItem(USER_KEY);
}

export function getTaskProgress(): TaskProgress {
  const raw = localStorage.getItem(TASKS_KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function saveTaskProgress(progress: TaskProgress) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(progress));
}

export function getCachedTimings(): Record<string, { sehri: string; iftar: string }> | null {
  const raw = localStorage.getItem(TIMINGS_KEY);
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    if (data.expiry && Date.now() > data.expiry) {
      localStorage.removeItem(TIMINGS_KEY);
      return null;
    }
    return data.timings;
  } catch {
    return null;
  }
}

export function setCachedTimings(timings: Record<string, { sehri: string; iftar: string }>) {
  const data = {
    timings,
    expiry: Date.now() + 24 * 60 * 60 * 1000,
  };
  localStorage.setItem(TIMINGS_KEY, JSON.stringify(data));
}
