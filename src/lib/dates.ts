import type { AuthorEvent } from "@/types";

/** Dates are plain calendar days, so they are always formatted in UTC. */
export function formatDate(
  isoDate: string,
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  },
): string {
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(
    new Date(`${isoDate}T00:00:00Z`),
  );
}

export function eventMonthName(event: AuthorEvent): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2000, event.month - 1, 1)));
}

/** "January 29", or "January 29, 2027" once the year is confirmed. */
export function formatEventDate(event: AuthorEvent): string {
  const date = `${eventMonthName(event)} ${event.day}`;
  return event.year === null ? date : `${date}, ${event.year}`;
}

/** YYYY-MM-DD, or null while the year is unconfirmed. */
export function eventIsoDate(event: AuthorEvent): string | null {
  if (event.year === null) return null;
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${event.year}-${pad(event.month)}-${pad(event.day)}`;
}
