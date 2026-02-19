export const CITIES = ["Chattogram", "Dhaka", "Cox's Bazar", "Comilla", "Barishal", "Rangpur"] as const;
export type City = typeof CITIES[number];

interface DayTiming {
  sehri: Record<City, string>;
  iftar: Record<City, string>;
}

function to12H(time24: string): string {
  const [hStr, mStr] = time24.split(":");
  let h = parseInt(hStr, 10);
  const ampm = h >= 12 ? "PM" : "AM";
  if (h === 0) h = 12;
  else if (h > 12) h -= 12;
  return `${h}:${mStr} ${ampm}`;
}

const rawData: Record<number, { sehri: Record<City, string>; iftar: Record<City, string> }> = {
  1: {
    sehri: { "Chattogram": "05:07", "Dhaka": "05:12", "Cox's Bazar": "05:08", "Comilla": "05:09", "Barishal": "05:13", "Rangpur": "05:16" },
    iftar: { "Chattogram": "17:52", "Dhaka": "17:57", "Cox's Bazar": "17:52", "Comilla": "17:53", "Barishal": "17:57", "Rangpur": "18:02" },
  },
  2: {
    sehri: { "Chattogram": "05:06", "Dhaka": "05:11", "Cox's Bazar": "05:07", "Comilla": "05:08", "Barishal": "05:12", "Rangpur": "05:15" },
    iftar: { "Chattogram": "17:53", "Dhaka": "17:58", "Cox's Bazar": "17:53", "Comilla": "17:54", "Barishal": "17:58", "Rangpur": "18:03" },
  },
  3: {
    sehri: { "Chattogram": "05:06", "Dhaka": "05:11", "Cox's Bazar": "05:07", "Comilla": "05:08", "Barishal": "05:12", "Rangpur": "05:15" },
    iftar: { "Chattogram": "17:53", "Dhaka": "17:58", "Cox's Bazar": "17:53", "Comilla": "17:54", "Barishal": "17:58", "Rangpur": "18:03" },
  },
  4: {
    sehri: { "Chattogram": "05:05", "Dhaka": "05:10", "Cox's Bazar": "05:06", "Comilla": "05:07", "Barishal": "05:11", "Rangpur": "05:14" },
    iftar: { "Chattogram": "17:54", "Dhaka": "17:59", "Cox's Bazar": "17:54", "Comilla": "17:55", "Barishal": "17:59", "Rangpur": "18:04" },
  },
  5: {
    sehri: { "Chattogram": "05:04", "Dhaka": "05:09", "Cox's Bazar": "05:05", "Comilla": "05:06", "Barishal": "05:10", "Rangpur": "05:13" },
    iftar: { "Chattogram": "17:54", "Dhaka": "17:59", "Cox's Bazar": "17:54", "Comilla": "17:55", "Barishal": "17:59", "Rangpur": "18:04" },
  },
  6: {
    sehri: { "Chattogram": "05:03", "Dhaka": "05:08", "Cox's Bazar": "05:04", "Comilla": "05:05", "Barishal": "05:09", "Rangpur": "05:12" },
    iftar: { "Chattogram": "17:55", "Dhaka": "18:00", "Cox's Bazar": "17:55", "Comilla": "17:56", "Barishal": "18:00", "Rangpur": "18:05" },
  },
  7: {
    sehri: { "Chattogram": "05:02", "Dhaka": "05:07", "Cox's Bazar": "05:03", "Comilla": "05:04", "Barishal": "05:08", "Rangpur": "05:11" },
    iftar: { "Chattogram": "17:55", "Dhaka": "18:00", "Cox's Bazar": "17:55", "Comilla": "17:56", "Barishal": "18:00", "Rangpur": "18:05" },
  },
  8: {
    sehri: { "Chattogram": "05:02", "Dhaka": "05:07", "Cox's Bazar": "05:03", "Comilla": "05:04", "Barishal": "05:08", "Rangpur": "05:11" },
    iftar: { "Chattogram": "17:56", "Dhaka": "18:01", "Cox's Bazar": "17:56", "Comilla": "17:57", "Barishal": "18:01", "Rangpur": "18:06" },
  },
  9: {
    sehri: { "Chattogram": "05:01", "Dhaka": "05:06", "Cox's Bazar": "05:02", "Comilla": "05:03", "Barishal": "05:07", "Rangpur": "05:10" },
    iftar: { "Chattogram": "17:56", "Dhaka": "18:01", "Cox's Bazar": "17:56", "Comilla": "17:57", "Barishal": "18:01", "Rangpur": "18:06" },
  },
  10: {
    sehri: { "Chattogram": "05:00", "Dhaka": "05:05", "Cox's Bazar": "05:01", "Comilla": "05:02", "Barishal": "05:06", "Rangpur": "05:09" },
    iftar: { "Chattogram": "17:57", "Dhaka": "18:02", "Cox's Bazar": "17:57", "Comilla": "17:58", "Barishal": "18:02", "Rangpur": "18:07" },
  },
  11: {
    sehri: { "Chattogram": "04:59", "Dhaka": "05:04", "Cox's Bazar": "05:00", "Comilla": "05:01", "Barishal": "05:05", "Rangpur": "05:08" },
    iftar: { "Chattogram": "17:57", "Dhaka": "18:02", "Cox's Bazar": "17:57", "Comilla": "17:58", "Barishal": "18:02", "Rangpur": "18:07" },
  },
  12: {
    sehri: { "Chattogram": "04:59", "Dhaka": "05:04", "Cox's Bazar": "05:00", "Comilla": "05:01", "Barishal": "05:05", "Rangpur": "05:08" },
    iftar: { "Chattogram": "17:58", "Dhaka": "18:03", "Cox's Bazar": "17:58", "Comilla": "17:59", "Barishal": "18:03", "Rangpur": "18:08" },
  },
  13: {
    sehri: { "Chattogram": "04:58", "Dhaka": "05:03", "Cox's Bazar": "04:59", "Comilla": "05:00", "Barishal": "05:04", "Rangpur": "05:07" },
    iftar: { "Chattogram": "17:58", "Dhaka": "18:03", "Cox's Bazar": "17:58", "Comilla": "17:59", "Barishal": "18:03", "Rangpur": "18:08" },
  },
  14: {
    sehri: { "Chattogram": "04:57", "Dhaka": "05:02", "Cox's Bazar": "04:58", "Comilla": "04:59", "Barishal": "05:03", "Rangpur": "05:06" },
    iftar: { "Chattogram": "17:59", "Dhaka": "18:04", "Cox's Bazar": "17:59", "Comilla": "18:00", "Barishal": "18:04", "Rangpur": "18:09" },
  },
  15: {
    sehri: { "Chattogram": "04:56", "Dhaka": "05:01", "Cox's Bazar": "04:57", "Comilla": "04:58", "Barishal": "05:02", "Rangpur": "05:05" },
    iftar: { "Chattogram": "17:59", "Dhaka": "18:04", "Cox's Bazar": "17:59", "Comilla": "18:00", "Barishal": "18:04", "Rangpur": "18:09" },
  },
  16: {
    sehri: { "Chattogram": "04:55", "Dhaka": "05:00", "Cox's Bazar": "04:56", "Comilla": "04:57", "Barishal": "05:01", "Rangpur": "05:04" },
    iftar: { "Chattogram": "17:59", "Dhaka": "18:04", "Cox's Bazar": "17:59", "Comilla": "18:00", "Barishal": "18:04", "Rangpur": "18:09" },
  },
  17: {
    sehri: { "Chattogram": "04:54", "Dhaka": "04:59", "Cox's Bazar": "04:55", "Comilla": "04:56", "Barishal": "05:00", "Rangpur": "05:03" },
    iftar: { "Chattogram": "18:00", "Dhaka": "18:05", "Cox's Bazar": "18:00", "Comilla": "18:01", "Barishal": "18:05", "Rangpur": "18:10" },
  },
  18: {
    sehri: { "Chattogram": "04:53", "Dhaka": "04:58", "Cox's Bazar": "04:54", "Comilla": "04:55", "Barishal": "04:59", "Rangpur": "05:02" },
    iftar: { "Chattogram": "18:00", "Dhaka": "18:05", "Cox's Bazar": "18:00", "Comilla": "18:01", "Barishal": "18:05", "Rangpur": "18:10" },
  },
  19: {
    sehri: { "Chattogram": "04:52", "Dhaka": "04:57", "Cox's Bazar": "04:53", "Comilla": "04:54", "Barishal": "04:58", "Rangpur": "05:01" },
    iftar: { "Chattogram": "18:01", "Dhaka": "18:06", "Cox's Bazar": "18:01", "Comilla": "18:02", "Barishal": "18:06", "Rangpur": "18:11" },
  },
  20: {
    sehri: { "Chattogram": "04:51", "Dhaka": "04:56", "Cox's Bazar": "04:52", "Comilla": "04:53", "Barishal": "04:57", "Rangpur": "05:00" },
    iftar: { "Chattogram": "18:01", "Dhaka": "18:06", "Cox's Bazar": "18:01", "Comilla": "18:02", "Barishal": "18:06", "Rangpur": "18:11" },
  },
  21: {
    sehri: { "Chattogram": "04:51", "Dhaka": "04:56", "Cox's Bazar": "04:52", "Comilla": "04:53", "Barishal": "04:57", "Rangpur": "05:00" },
    iftar: { "Chattogram": "18:02", "Dhaka": "18:07", "Cox's Bazar": "18:02", "Comilla": "18:03", "Barishal": "18:07", "Rangpur": "18:12" },
  },
  22: {
    sehri: { "Chattogram": "04:50", "Dhaka": "04:55", "Cox's Bazar": "04:51", "Comilla": "04:52", "Barishal": "04:56", "Rangpur": "04:59" },
    iftar: { "Chattogram": "18:02", "Dhaka": "18:07", "Cox's Bazar": "18:02", "Comilla": "18:03", "Barishal": "18:07", "Rangpur": "18:12" },
  },
  23: {
    sehri: { "Chattogram": "04:49", "Dhaka": "04:54", "Cox's Bazar": "04:50", "Comilla": "04:51", "Barishal": "04:55", "Rangpur": "04:58" },
    iftar: { "Chattogram": "18:03", "Dhaka": "18:08", "Cox's Bazar": "18:03", "Comilla": "18:04", "Barishal": "18:08", "Rangpur": "18:13" },
  },
  24: {
    sehri: { "Chattogram": "04:48", "Dhaka": "04:53", "Cox's Bazar": "04:49", "Comilla": "04:50", "Barishal": "04:54", "Rangpur": "04:57" },
    iftar: { "Chattogram": "18:03", "Dhaka": "18:08", "Cox's Bazar": "18:03", "Comilla": "18:04", "Barishal": "18:08", "Rangpur": "18:13" },
  },
  25: {
    sehri: { "Chattogram": "04:47", "Dhaka": "04:52", "Cox's Bazar": "04:48", "Comilla": "04:49", "Barishal": "04:53", "Rangpur": "04:56" },
    iftar: { "Chattogram": "18:03", "Dhaka": "18:08", "Cox's Bazar": "18:03", "Comilla": "18:04", "Barishal": "18:08", "Rangpur": "18:13" },
  },
  26: {
    sehri: { "Chattogram": "04:46", "Dhaka": "04:51", "Cox's Bazar": "04:47", "Comilla": "04:48", "Barishal": "04:52", "Rangpur": "04:55" },
    iftar: { "Chattogram": "18:04", "Dhaka": "18:09", "Cox's Bazar": "18:04", "Comilla": "18:05", "Barishal": "18:09", "Rangpur": "18:14" },
  },
  27: {
    sehri: { "Chattogram": "04:45", "Dhaka": "04:50", "Cox's Bazar": "04:46", "Comilla": "04:47", "Barishal": "04:51", "Rangpur": "04:54" },
    iftar: { "Chattogram": "18:04", "Dhaka": "18:09", "Cox's Bazar": "18:04", "Comilla": "18:05", "Barishal": "18:09", "Rangpur": "18:14" },
  },
  28: {
    sehri: { "Chattogram": "04:44", "Dhaka": "04:49", "Cox's Bazar": "04:45", "Comilla": "04:46", "Barishal": "04:50", "Rangpur": "04:53" },
    iftar: { "Chattogram": "18:05", "Dhaka": "18:10", "Cox's Bazar": "18:05", "Comilla": "18:06", "Barishal": "18:10", "Rangpur": "18:15" },
  },
  29: {
    sehri: { "Chattogram": "04:43", "Dhaka": "04:48", "Cox's Bazar": "04:44", "Comilla": "04:45", "Barishal": "04:49", "Rangpur": "04:52" },
    iftar: { "Chattogram": "18:05", "Dhaka": "18:10", "Cox's Bazar": "18:05", "Comilla": "18:06", "Barishal": "18:10", "Rangpur": "18:15" },
  },
  30: {
    sehri: { "Chattogram": "04:42", "Dhaka": "04:47", "Cox's Bazar": "04:43", "Comilla": "04:44", "Barishal": "04:48", "Rangpur": "04:51" },
    iftar: { "Chattogram": "18:05", "Dhaka": "18:10", "Cox's Bazar": "18:05", "Comilla": "18:06", "Barishal": "18:10", "Rangpur": "18:15" },
  },
};

export function getPrayerTimes(ramadanDay: number, city: City): { sehri: string; iftar: string } | null {
  const day = rawData[ramadanDay];
  if (!day) return null;
  return {
    sehri: to12H(day.sehri[city]),
    iftar: to12H(day.iftar[city]),
  };
}
