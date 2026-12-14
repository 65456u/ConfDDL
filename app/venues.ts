import type { Conference, ConferenceDeadline } from "@/data/conferences";

export type SortKey =
  | "default"
  | "area"
  | "acronym"
  | "deadline"
  | "countdown"
  | "location"
  | "acceptanceRate"
  | "submissions";
export type SortDirection = "asc" | "desc";

export interface SortState {
  key: SortKey;
  direction: SortDirection;
}

export type ViewMode = "combined" | "sectioned";

const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function pad(value: number): string {
  return value.toString().padStart(2, "0");
}

function getDeadlineDate(deadline: ConferenceDeadline): Date {
  return new Date(
    `${deadline.year}-${pad(deadline.month)}-${pad(deadline.day)}T${pad(deadline.hour)}:${pad(deadline.minute)}:00${deadline.offset}`,
  );
}

export function deadlineDateFor(conf: Conference): Date | null {
  if (!conf.deadline || conf.isRolling) return null;
  return getDeadlineDate(conf.deadline);
}

export function formatDeadlineLabel(deadline: ConferenceDeadline): string {
  const timezone =
    deadline.offset === "-12:00"
      ? "AoE"
      : deadline.offset === "+00:00"
        ? "UTC"
        : `UTC${deadline.offset}`;
  return `${MONTH_LABELS[deadline.month - 1]} ${deadline.day}, ${deadline.year}, ${pad(deadline.hour)}:${pad(deadline.minute)} (${timezone})`;
}

export function formatCountdown(target: Date, now: Date, estimated = false): string {
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) {
    return estimated ? "Estimate passed" : "Closed";
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / (24 * 60 * 60));
  const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) {
    return `${days}d ${hours}h ${minutes}m`;
  }
  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }

  return `${minutes}m ${seconds}s`;
}

export function formatAcceptanceRate(rate: number): string {
  return `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(rate)}%`;
}

export function submissionCountFor(conf: Conference): number | undefined {
  return conf.acceptanceRate?.submissionCount ?? conf.acceptanceRate?.submissions;
}

export function formatSubmissionCount(count: number): string {
  return new Intl.NumberFormat("en-US").format(count);
}

export function getLocationHref(location?: string, override?: string): string | undefined {
  if (override) return override;
  if (!location) return undefined;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location,
  )}`;
}

export function slugify(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
