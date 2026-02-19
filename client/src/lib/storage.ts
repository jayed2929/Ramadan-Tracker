import type { City } from "./prayer-times";

export interface UserData {
  name: string;
  city: City;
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
