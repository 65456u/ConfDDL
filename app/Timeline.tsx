import { memo, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Conference } from "@/data/conferences";
import { timelines, type Milestone } from "@/data/timelines";

const calendar = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

function formatRange(start: string, end?: string) {
  return end
    ? calendar.formatRange(new Date(start), new Date(end)).replace(/\s+/g, " ")
    : calendar.format(new Date(start));
}

export const Timeline = memo(function Timeline({ conf }: { conf: Conference }) {
  const [open, setOpen] = useState(false);
  const title = conf.acronym + (conf.isRolling ? " review timeline" : " timeline");

  return (
    <>
      <button type="button" aria-haspopup="dialog" aria-label={title}
        onClick={() => setOpen(true)}
        className="max-wide:min-h-11 max-wide:px-0 max-wide:text-sm max-wide:border-0 max-wide:bg-white inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100">
        <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M7 3v4m10-4v4M3 10h18M7 15h3m4 0h3" />
        </svg>
        <span className="wide:hidden">Timeline</span>
        <span className="hidden wide:inline">View</span>
      </button>
      {/* Keep the modal visible if a resize hides the layout that opened it. */}
      {open && createPortal(
        <TimelineDialog conf={conf} title={title} onClose={() => setOpen(false)} />,
        document.body,
      )}
    </>
  );
});

function TimelineDialog({ conf, title, onClose }: {
  conf: Conference;
  title: string;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  const schedule = timelines[conf.id];
  const events: Milestone[] = [...(schedule?.events ?? [])];
  const d = conf.deadline;
  if (d) {
    const pad = (n: number) => String(n).padStart(2, "0");
    const zone = d.offset === "-12:00" ? "AoE" : d.offset === "+00:00" ? "UTC" : "UTC" + d.offset;
    events.push([
      [d.year, pad(d.month), pad(d.day)].join("-"),
      (schedule?.submission ?? "Paper submission") + " · " +
        pad(d.hour) + ":" + pad(d.minute) + " " + zone + (d.estimated ? " · Estimated" : ""),
    ]);
    events.sort(([a], [b]) => a.localeCompare(b));
  }
  const rows = conf.isRolling
    ? [["Submission", "Rolling"], ...(schedule?.review ?? [])]
    : events.map(([start, label, end]) => [label, formatRange(start, end)]);
  return (
    <dialog ref={dialog} onClose={onClose} aria-label={title}
      className="fixed inset-0 m-auto max-h-[85dvh] w-[min(92vw,32rem)] rounded-2xl bg-white text-left text-slate-900 shadow-2xl backdrop:bg-slate-950/45 overscroll-contain max-sm:top-auto max-sm:m-0 max-sm:w-full max-sm:max-w-none max-sm:rounded-b-none max-sm:pb-[env(safe-area-inset-bottom)]">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
            {conf.isRolling ? "Journal review" : "Conference timeline"}
          </p>
          <h2 className="text-2xl font-bold">{conf.acronym}</h2>
        </div>
        <button type="button" aria-label="Close timeline" onClick={() => dialog.current?.close()}
          className="size-10 max-wide:size-11 cursor-pointer rounded-full bg-slate-100 text-xl hover:bg-slate-200">×</button>
      </header>
      <div className="px-6 py-5 text-sm">
        <ol>
          {rows.map(([name, value]) => (
            <li key={name + value} className="relative ml-1 border-l-2 border-emerald-100 pb-4 pl-5 last:border-transparent last:pb-0">
              <span className="absolute top-1 -left-[6px] size-2.5 rounded-full bg-emerald-600 ring-4 ring-white" />
              <p className="font-semibold">{name}</p>
              <p className="text-slate-600 tabular-nums">{value}</p>
            </li>
          ))}
        </ol>
        {schedule?.pending && (
          <p className="mt-4 text-sm text-slate-600">{schedule.pending} · TBA</p>
        )}
        <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-600">
          {conf.isRolling
            ? schedule?.review ? "Review times vary by manuscript. These figures are guidance only."
              : "No verified review duration is listed for this journal."
            : events.length < 2 ? conf.note ?? "Additional dates pending."
              : "Dates follow the venue calendar. AoE means Anywhere on Earth (UTC−12)."}
        </p>
        <a className="mt-4 inline-flex min-h-11 items-center font-semibold text-emerald-700 hover:underline"
          href={schedule?.source ?? conf.submissionLink ?? conf.website} target="_blank" rel="noreferrer">
          {conf.isRolling ? "Journal website" : "Official venue information"}
        </a>
      </div>
    </dialog>
  );
}
