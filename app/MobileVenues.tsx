import { memo, useState } from "react";
import type { Conference } from "@/data/conferences";
import { Timeline } from "./Timeline";
import {
  type SortState,
  type ViewMode,
  deadlineDateFor,
  formatAcceptanceRate,
  formatCountdown,
  formatDeadlineLabel,
  formatSubmissionCount,
  getLocationHref,
  submissionCountFor,
  slugify,
} from "./venues";

interface MobileVenuesProps {
  now: Date | null;
  sections: { area: string; venues: Conference[] }[];
  viewMode: ViewMode;
  onViewChange: (mode: ViewMode) => void;
  sort: SortState;
  onSortChange: (sort: SortState) => void;
}

const sortFields = [
  { key: "deadline", label: "Deadline", asc: "Soonest first", desc: "Latest first" },
  { key: "acronym", label: "Venue", asc: "A to Z", desc: "Z to A" },
  { key: "area", label: "Area", asc: "Default order", desc: "Reverse order" },
  { key: "location", label: "Location", asc: "A to Z", desc: "Z to A" },
  { key: "acceptanceRate", label: "Accept rate", asc: "Lowest first", desc: "Highest first" },
  { key: "submissions", label: "Submissions", asc: "Fewest first", desc: "Most first" },
] as const;

const sortOptions = sortFields.flatMap((field) =>
  (["asc", "desc"] as const).map((direction) => ({
    key: field.key,
    direction,
    description: field.label + " · " + field[direction],
  })),
);

const paths = {
  calendar: "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M7 15h3m4 0h3",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2",
  location: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  down: "m6 9 6 6 6-6",
  external: "M6 18 18 6M6 6h12v12",
  sort: "M6 20V4m-4 4 4-4 4 4M13 6h3m-3 6h6m-6 6h9",
  clear: "M6 6l12 12M18 6 6 18",
};

function Icon({ name, className = "size-4" }: { name: keyof typeof paths; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      className={`shrink-0 ${className}`}>
      <path d={paths[name]} />
    </svg>
  );
}

function VenueStats({ conf }: { conf: Conference }) {
  const rate = conf.acceptanceRate;
  if (!rate) return null;
  const count = submissionCountFor(conf);
  return (
    <a href={rate.sourceUrl} target="_blank" rel="noreferrer"
      className="mt-3 block rounded-xl bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-600">
      <span className="flex items-center gap-1 font-semibold text-emerald-800">
        {rate.edition} statistics <Icon name="external" />
      </span>
      <span className="block">
        {rate.approximate ? "~" : ""}{formatAcceptanceRate(rate.rate)} accepted · {rate.scope}
        {rate.calculated ? " (calculated)" : ""}
      </span>
      {count !== undefined && (
        <span className="block">
          {formatSubmissionCount(count)} submissions · {rate.submissionCountScope ?? rate.scope}
        </span>
      )}
    </a>
  );
}

const VenueCard = memo(function VenueCard({
  conf, countdown, closed, showArea, showStats,
}: {
  conf: Conference;
  countdown: string;
  closed: boolean;
  showArea: boolean;
  showStats: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const location = conf.location && conf.location !== "TBD" ? conf.location : null;
  const link = "inline-flex min-h-11 items-center gap-1 font-semibold text-emerald-800";
  return (
    <li className="min-w-0 rounded-2xl border border-slate-200 bg-white px-4 pt-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-bold tracking-tight">{conf.acronym}</h3>
        {countdown && (
          <span className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-semibold tabular-nums ${
            closed
              ? "bg-slate-100 text-slate-600"
              : "bg-emerald-50 text-emerald-800"
          }`}>
            <Icon name="clock" />{countdown}
          </span>
        )}
      </div>
      {showArea && <p className="mt-0.5 text-[13px] text-slate-500">{conf.area}</p>}
      <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium">
        <Icon name="calendar" className="size-4 text-slate-500" />
        {conf.isRolling ? "Rolling submissions" : conf.deadline
          ? formatDeadlineLabel(conf.deadline) : "Deadline to be announced"}
        {conf.deadline?.estimated && <span className="text-xs font-semibold text-amber-800">Estimated</span>}
      </div>
      {location && (
        <div className="mt-1.5 flex items-center gap-2 text-sm text-slate-600">
          <Icon name="location" className="size-4 text-slate-500" />
          <a href={getLocationHref(location, conf.locationUrl)} target="_blank" rel="noreferrer"
            className="-my-2 py-2 hover:underline">{location}</a>
        </div>
      )}
      {showStats && <VenueStats conf={conf} />}
      <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 py-1">
        <Timeline conf={conf} />
        <button type="button" aria-expanded={expanded} aria-label={`${conf.acronym} details`}
          onClick={() => setExpanded(!expanded)}
          className="flex min-h-11 items-center gap-1 pl-4 text-sm font-medium text-slate-600">
          Details <Icon name="down" className={`size-4 ${expanded ? "rotate-180" : ""}`} />
        </button>
      </div>
      {expanded && (
        <div className="border-t border-slate-100 pt-3 pb-1 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">{conf.name}</p>
          {conf.note && <p className="mt-1.5">{conf.note}</p>}
          {!showStats && <VenueStats conf={conf} />}
          <div className="mt-1 flex flex-wrap gap-x-5">
            <a className={link} href={conf.website} target="_blank" rel="noreferrer">
              Website <Icon name="external" />
            </a>
            {conf.submissionLink && (
              <a className={link} href={conf.submissionLink} target="_blank" rel="noreferrer">
                Call for papers <Icon name="external" />
              </a>
            )}
          </div>
        </div>
      )}
    </li>
  );
});

export function MobileVenues({
  now, sections, viewMode, onViewChange, sort, onSortChange,
}: MobileVenuesProps) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const byArea = viewMode === "sectioned";
  const sortKey = sort.key === "default" || sort.key === "countdown" ? "deadline" : sort.key;
  const groups = term
    ? sections.map(({ area, venues }) => ({
        area,
        venues: venues.filter((c) =>
          [c.acronym, c.name, c.area, c.location].some((value) => value?.toLowerCase().includes(term)),
        ),
      })).filter(({ venues }) => venues.length)
    : sections;

  return (
    <div className="text-slate-900 wide:hidden">
      <header className="border-b border-slate-200 bg-white px-4 pt-5 pb-4">
        <h1 className="flex items-center gap-2.5 text-[clamp(1.25rem,6vw,1.625rem)] font-bold tracking-tight">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-700 text-white">
            <Icon name="calendar" className="size-6" />
          </span>
          Conference Deadlines
        </h1>
        <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 pl-3 focus-within:ring-2 focus-within:ring-emerald-600">
          <Icon name="search" className="size-5 text-slate-500" />
          <input type="search" aria-label="Search venues, areas or cities" enterKeyHint="search"
            className="h-11 min-w-0 flex-1 text-base outline-none placeholder:text-slate-500 [&::-webkit-search-cancel-button]:hidden"
            placeholder="Search venues, areas, cities" value={query}
            onChange={(event) => setQuery(event.target.value)} />
          {query && (
            <button type="button" aria-label="Clear search" className="grid size-11 place-items-center"
              onClick={() => setQuery("")}>
              <Icon name="clear" className="size-5 text-slate-500" />
            </button>
          )}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-1 rounded-xl bg-slate-100 p-1 text-sm font-semibold">
            {(["combined", "sectioned"] as const).map((mode) => (
              <button key={mode} type="button" onClick={() => onViewChange(mode)}
                aria-pressed={viewMode === mode}
                className="min-h-11 grow rounded-lg px-2 max-[23rem]:px-1 max-[23rem]:text-[13px] whitespace-nowrap text-slate-600 aria-pressed:bg-white aria-pressed:text-emerald-800 aria-pressed:shadow-sm">
                {mode === "combined" ? "All venues" : "By area"}
              </button>
            ))}
          </div>
          <label className="relative flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-sm font-semibold focus-within:ring-2 focus-within:ring-emerald-600 max-[23rem]:px-2 max-[23rem]:text-[13px]">
            <Icon name="sort" className={`size-4 ${sort.direction === "desc" ? "-scale-y-100" : ""}`} />
            {sortFields.find((field) => field.key === sortKey)?.label}
            <Icon name="down" className="size-4 max-[23rem]:hidden" />
            <select aria-label="Sort venues" className="absolute inset-0 size-full cursor-pointer text-base opacity-0"
              value={sortOptions.findIndex((item) => item.key === sortKey && item.direction === sort.direction)}
              onChange={(event) => {
                const { key, direction } = sortOptions[Number(event.target.value)];
                onSortChange({ key, direction });
              }}>
              {sortOptions.map(({ key, description }, index) =>
                byArea && key === "area" ? null : <option key={key + index} value={index}>{description}</option>,
              )}
            </select>
          </label>
        </div>
        {byArea && groups.length > 1 && (
          <select aria-label="Jump to area" value="" className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-base"
            onChange={(event) => document.getElementById(event.target.value)?.focus()}>
            <option value="" disabled>Jump to area</option>
            {groups.map(({ area }) => (
              <option key={area} value={`mobile-${slugify(area)}`}>{area}</option>
            ))}
          </select>
        )}
      </header>
      <div className="space-y-6 px-4 pt-4">
        {groups.map(({ area, venues }) => (
          <section key={area}>
            {area ? (
              <h2 id={`mobile-${slugify(area)}`} tabIndex={-1} className="mb-3 scroll-mt-4 text-lg font-semibold">
                {area}
              </h2>
            ) : <h2 className="sr-only">All venues</h2>}
            <ul className="grid items-start gap-3 md:grid-cols-2">
              {venues.map((conf) => {
                const date = deadlineDateFor(conf);
                return (
                  <VenueCard key={conf.id} conf={conf} showArea={!byArea}
                    closed={!!date && !!now && date <= now}
                    showStats={sort.key === "acceptanceRate" || sort.key === "submissions"}
                    countdown={conf.isRolling ? "Always open" : date && now
                      ? formatCountdown(date, now, conf.deadline?.estimated) : ""} />
                );
              })}
            </ul>
          </section>
        ))}
        {!groups.length && (
          <div role="status" className="py-10 text-center">
            <p className="font-semibold">No matching venues</p>
            <p className="mt-1 text-sm text-slate-600">Try a venue name, research area or city.</p>
          </div>
        )}
      </div>
    </div>
  );
}
