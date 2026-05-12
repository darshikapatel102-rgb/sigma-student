/**
 * Returns today's date as YYYY-MM-DD string
 */
export function todayString(): string {
  return new Date().toISOString().split("T")[0];
}

/**
 * Returns day of year (1–365) for use with getDailyTip
 */
export function dayOfYear(): bigint {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return BigInt(Math.floor(diff / oneDay));
}

/**
 * Format a date string (YYYY-MM-DD) to a human readable form
 */
export function formatDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

/**
 * Get the last N days as YYYY-MM-DD strings (inclusive today)
 */
export function lastNDays(n: number): string[] {
  const days: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().split("T")[0]);
  }
  return days;
}

/**
 * Returns ISO week end date (Sunday) for weekly insights
 */
export function weekEndDate(): string {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? 0 : 7);
  const end = new Date(now.setDate(diff));
  return end.toISOString().split("T")[0];
}

/**
 * Get abbreviated day name from YYYY-MM-DD
 */
export function dayName(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  return date.toLocaleDateString("en-IN", { weekday: "short" });
}
