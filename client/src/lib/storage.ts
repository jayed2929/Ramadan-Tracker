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

export interface ZakatEntry {
  id: string;
  date: string;
  assets: number;
  liabilities: number;
  netWealth: number;
  nisab: number;
  zakatDue: number;
}

function getZakatKey(district: string): string {
  return `ramadan_zakat_${district}_2026`;
}

export function getZakatHistory(district: string): ZakatEntry[] {
  const raw = localStorage.getItem(getZakatKey(district));
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveZakatEntry(district: string, entry: ZakatEntry) {
  const history = getZakatHistory(district);
  history.unshift(entry);
  localStorage.setItem(getZakatKey(district), JSON.stringify(history));
}

export function deleteZakatEntry(district: string, id: string) {
  const history = getZakatHistory(district).filter((e) => e.id !== id);
  localStorage.setItem(getZakatKey(district), JSON.stringify(history));
}

export function clearZakatHistory(district: string) {
  localStorage.removeItem(getZakatKey(district));
}
