import { FormEvent, ReactNode, useState } from "react";
import {
  CheckCircle2,
  Clock3,
  FileCheck2,
  FileText,
  Lightbulb,
  MessageSquareText,
  NotebookPen,
  Plus,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";

export type LogbookEntryItem = {
  _id: string;
  date: string;
  departmentArea: string;
  activitiesPerformed: string;
  keyLearnings: string;
  challenges?: string;
  supervisorRemark?: string;
  verified?: boolean;
  verifiedBy?: string;
};

type LogbookTab = "entries" | "new";

function formatShortDate(value?: string) {
  if (!value) return "-";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "-";
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(parsed);
}

function getDayMonth(value?: string) {
  const d = value ? new Date(value) : null;
  if (!d || Number.isNaN(d.getTime())) return { day: "-", month: "-" };
  return {
    day: new Intl.DateTimeFormat("en-IN", { day: "2-digit" }).format(d),
    month: new Intl.DateTimeFormat("en-IN", { month: "short" }).format(d),
  };
}

export function StudentLmsLogbook({
  entries,
  hasInternship,
  isTodayLogbookRequired,
  todayDateKey,
  busy,
  onSubmit,
  lockedState,
  emptyWriteState,
}: {
  entries: LogbookEntryItem[];
  hasInternship: boolean;
  isTodayLogbookRequired: boolean;
  todayDateKey: string;
  busy: boolean;
  onSubmit: (form: HTMLFormElement) => Promise<boolean>;
  lockedState: ReactNode;
  emptyWriteState: ReactNode;
}) {
  const [logbookTab, setLogbookTab] = useState<LogbookTab>("entries");

  const verifiedCount = entries.filter((e) => e.verified).length;
  const pendingCount = entries.length - verifiedCount;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const ok = await onSubmit(form);
    if (ok) {
      form.reset();
      setLogbookTab("entries");
    }
  };

  return (
    <div className="min-w-0 w-full space-y-4 sm:space-y-5">
      {/* Top Bento Row: Dark Mesh Hero + 3 Stat Tiles */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-5 text-white shadow-xl shadow-indigo-950/15 sm:p-6 lg:col-span-7"
        >
          <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-12 left-1/3 h-40 w-40 rounded-full bg-emerald-400/15 blur-3xl" />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-indigo-200 ring-1 ring-white/15">
              <Sparkles className="h-3 w-3 text-amber-300" />
              Clinical Logbook
            </span>
            {isTodayLogbookRequired && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-[11px] font-bold text-amber-200 ring-1 ring-amber-300/30">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Today&apos;s Entry Required
              </span>
            )}
          </div>

          <div className="relative z-10 mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                {entries.length} {entries.length === 1 ? "Entry" : "Entries"} Logged
              </h2>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                Document your daily hospital activities, learnings, and faculty feedback.
              </p>
            </div>

            {logbookTab === "entries" && (
              <button
                type="button"
                onClick={() => setLogbookTab("new")}
                className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg transition hover:bg-indigo-50 active:scale-[0.98] sm:w-auto"
              >
                <Plus className="h-4 w-4" />
                New Entry
              </button>
            )}
          </div>
        </motion.section>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.05 }}
            className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm sm:rounded-3xl sm:p-4"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 sm:h-9 sm:w-9">
              <FileText className="h-4 w-4" />
            </span>
            <div className="mt-2.5 sm:mt-3">
              <div className="text-xl font-black tracking-tight text-slate-900 sm:text-3xl">{entries.length}</div>
              <div className="mt-0.5 truncate text-[10.5px] font-semibold text-slate-500 sm:text-[11px]">Submitted</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.09 }}
            className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm sm:rounded-3xl sm:p-4"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 sm:h-9 sm:w-9">
              <FileCheck2 className="h-4 w-4" />
            </span>
            <div className="mt-2.5 sm:mt-3">
              <div className="text-xl font-black tracking-tight text-slate-900 sm:text-3xl">{verifiedCount}</div>
              <div className="mt-0.5 truncate text-[10.5px] font-semibold text-slate-500 sm:text-[11px]">Verified</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.13 }}
            className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm sm:rounded-3xl sm:p-4"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-600 sm:h-9 sm:w-9">
              <Clock3 className="h-4 w-4" />
            </span>
            <div className="mt-2.5 sm:mt-3">
              <div className="text-xl font-black tracking-tight text-slate-900 sm:text-3xl">{pendingCount}</div>
              <div className="mt-0.5 truncate text-[10.5px] font-semibold text-slate-500 sm:text-[11px]">Pending</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Segmented Tab Switcher */}
      <div className="inline-flex w-full items-center gap-1 rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-xs sm:w-auto">
        <button
          type="button"
          onClick={() => setLogbookTab("entries")}
          className={`flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:flex-initial sm:gap-2 sm:px-4 ${
            logbookTab === "entries" ? "bg-slate-900 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <FileText className="h-3.5 w-3.5 shrink-0" />
          <span>My Entries</span>
        </button>
        <button
          type="button"
          onClick={() => setLogbookTab("new")}
          className={`flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition sm:flex-initial sm:gap-2 sm:px-4 ${
            logbookTab === "new" ? "bg-slate-900 text-white shadow-xs" : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <NotebookPen className="h-3.5 w-3.5 shrink-0" />
          <span>New Entry</span>
          {isTodayLogbookRequired && (
            <span
              className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9.5px] font-extrabold sm:px-2 sm:text-[10px] ${
                logbookTab === "new" ? "bg-white/20 text-white" : "bg-amber-100 text-amber-800"
              }`}
            >
              Required
            </span>
          )}
        </button>
      </div>

      {/* Compose Tab */}
      {logbookTab === "new" && (
        <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-base font-extrabold text-slate-900">New Logbook Entry</h3>
            <p className="text-xs text-slate-500">Record today&apos;s hospital learning</p>
          </div>

          {!hasInternship ? (
            <div className="pt-4">{lockedState}</div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-slate-700">Date</span>
                  <input
                    name="date"
                    type="date"
                    value={todayDateKey}
                    readOnly
                    required
                    className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-bold text-slate-700">Department / Area</span>
                  <input
                    name="departmentArea"
                    placeholder="ICU, front office, billing..."
                    required
                    className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-700">Activities performed</span>
                <textarea
                  name="activitiesPerformed"
                  placeholder="What work did you observe or perform today?"
                  required
                  rows={3}
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs font-medium text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-700">Key learnings</span>
                <textarea
                  name="keyLearnings"
                  placeholder="What did you understand better today?"
                  required
                  rows={3}
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs font-medium text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-bold text-slate-700">Challenges / Questions</span>
                <textarea
                  name="challenges"
                  placeholder="Any doubts, blockers, or questions for faculty?"
                  rows={2}
                  className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs font-medium text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15"
                />
              </label>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-md shadow-indigo-500/25 transition hover:from-indigo-700 hover:to-blue-700 active:scale-[0.98] disabled:opacity-60 sm:w-auto"
                >
                  <NotebookPen className="h-4 w-4" />
                  {busy ? "Saving..." : "Submit Logbook"}
                </button>
              </div>
            </form>
          )}
        </section>
      )}

      {/* Entries List Tab */}
      {logbookTab === "entries" && (
        <section className="space-y-3">
          {entries.map((entry, idx) => {
            const d = getDayMonth(entry.date);
            return (
              <motion.article
                key={entry._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: Math.min(idx * 0.04, 0.2) }}
                className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100">
                      <span className="text-base font-black leading-none">{d.day}</span>
                      <span className="mt-0.5 text-[9.5px] font-extrabold uppercase">{d.month}</span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-extrabold text-slate-900 sm:text-base">{entry.departmentArea}</h3>
                      <p className="text-xs text-slate-500">{formatShortDate(entry.date)}</p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 text-[11px] font-bold ring-1 ring-inset ${
                      entry.verified
                        ? "bg-emerald-50 text-emerald-700 ring-emerald-200/80"
                        : "bg-amber-50 text-amber-700 ring-amber-200/80"
                    }`}
                  >
                    {entry.verified ? "Verified" : "Pending Review"}
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50/70 p-3.5 ring-1 ring-slate-100">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">
                      <MessageSquareText className="h-3.5 w-3.5" />
                      Activities
                    </span>
                    <p className="mt-1.5 whitespace-pre-wrap text-xs leading-relaxed text-slate-700">
                      {entry.activitiesPerformed}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50/70 p-3.5 ring-1 ring-slate-100">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-600">
                      <Lightbulb className="h-3.5 w-3.5" />
                      Key Learnings
                    </span>
                    <p className="mt-1.5 whitespace-pre-wrap text-xs leading-relaxed text-slate-700">
                      {entry.keyLearnings}
                    </p>
                  </div>

                  {entry.challenges && (
                    <div className="rounded-2xl bg-amber-50/50 p-3.5 ring-1 ring-amber-200/60 md:col-span-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
                        <FileText className="h-3.5 w-3.5" />
                        Questions
                      </span>
                      <p className="mt-1.5 whitespace-pre-wrap text-xs leading-relaxed text-slate-700">
                        {entry.challenges}
                      </p>
                    </div>
                  )}

                  {(entry.supervisorRemark || entry.verifiedBy) && (
                    <div className="rounded-2xl bg-emerald-50/60 p-3.5 ring-1 ring-emerald-200/70 md:col-span-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Faculty Review
                      </span>
                      <p className="mt-1.5 text-xs leading-relaxed text-emerald-900">
                        {entry.supervisorRemark || "Reviewed"}
                        {entry.verifiedBy ? ` · ${entry.verifiedBy}` : ""}
                      </p>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}

          {!entries.length && (
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
              {emptyWriteState}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
