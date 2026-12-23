import { useState } from "react";
import { BookOpen, CalendarDays, CheckCircle2, Clock, FlaskConical, Sparkles } from "lucide-react";
import { motion } from "motion/react";

type ClassSession = {
  _id: string;
  batchName: string;
  nature: "Theoretical" | "Practical";
  faculty?: string;
  date: string;
  startTime: string;
  endTime: string;
  attendanceMarked?: boolean;
};

type FilterMode = "all" | "upcoming" | "completed" | "Theoretical" | "Practical";

function formatShortDate(value?: string) {
  if (!value) return "-";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "-";
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(parsed);
}

function getDateParts(value?: string) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return { day: "-", month: "-", weekday: "-" };
  return {
    day: new Intl.DateTimeFormat("en-IN", { day: "2-digit" }).format(date),
    month: new Intl.DateTimeFormat("en-IN", { month: "short" }).format(date),
    weekday: new Intl.DateTimeFormat("en-IN", { weekday: "short" }).format(date),
  };
}

export function StudentLmsTimetable({ sessions }: { sessions: ClassSession[] }) {
  const [filter, setFilter] = useState<FilterMode>("all");

  const completed = sessions.filter((s) => s.attendanceMarked).length;
  const upcoming = sessions.length - completed;
  const theoretical = sessions.filter((s) => s.nature === "Theoretical").length;
  const practical = sessions.filter((s) => s.nature === "Practical").length;
  const nextSession = sessions.find((s) => !s.attendanceMarked) || sessions[0];

  const filteredSessions = sessions.filter((s) => {
    if (filter === "upcoming") return !s.attendanceMarked;
    if (filter === "completed") return Boolean(s.attendanceMarked);
    if (filter === "Theoretical" || filter === "Practical") return s.nature === filter;
    return true;
  });

  const groupedSessions = filteredSessions.reduce<Array<{ date: string; items: ClassSession[] }>>((groups, session) => {
    const existing = groups.find((g) => g.date === session.date);
    if (existing) existing.items.push(session);
    else groups.push({ date: session.date, items: [session] });
    return groups;
  }, []);

  const filterChips: Array<{ key: FilterMode; label: string; count: number }> = [
    { key: "all", label: "All Classes", count: sessions.length },
    { key: "upcoming", label: "Upcoming", count: upcoming },
    { key: "completed", label: "Completed", count: completed },
    { key: "Theoretical", label: "Theory", count: theoretical },
    { key: "Practical", label: "Practical", count: practical },
  ];

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Top Bento Row: Dark Mesh Next Class Spotlight + 3 Metric Tiles */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Next Class Hero Card */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-5 text-white shadow-xl shadow-indigo-950/15 sm:p-6 lg:col-span-7"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-12 left-1/4 h-36 w-36 rounded-full bg-emerald-400/15 blur-3xl" />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-indigo-200 ring-1 ring-white/15">
              <Sparkles className="h-3 w-3 text-amber-300" />
              Next Scheduled Class
            </span>
            {nextSession && (
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold ring-1 ring-inset ${
                  nextSession.nature === "Practical"
                    ? "bg-amber-400/15 text-amber-200 ring-amber-300/30"
                    : "bg-indigo-400/20 text-indigo-200 ring-indigo-300/30"
                }`}
              >
                {nextSession.nature}
              </span>
            )}
          </div>

          {nextSession ? (
            <div className="relative z-10 mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {nextSession.startTime} – {nextSession.endTime}
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-indigo-200">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {formatShortDate(nextSession.date)}
                  </span>
                  <span className="text-slate-500">•</span>
                  <span>{nextSession.batchName}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 self-start rounded-2xl bg-white/10 px-3.5 py-2 ring-1 ring-white/15 backdrop-blur-md sm:self-auto">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-xs font-extrabold text-white">
                  {(nextSession.faculty || "F").charAt(0).toUpperCase()}
                </div>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-300">Faculty</span>
                  <strong className="text-xs font-bold text-white">{nextSession.faculty || "-"}</strong>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative z-10 mt-4 text-sm text-slate-300">
              No upcoming classes scheduled yet.
            </div>
          )}
        </motion.section>

        {/* 3 Bento Stat Tiles */}
        <div className="grid grid-cols-3 gap-3 lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.05 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-4 w-4" />
            </span>
            <div className="mt-3">
              <div className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{completed}</div>
              <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Completed</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.09 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <BookOpen className="h-4 w-4" />
            </span>
            <div className="mt-3">
              <div className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{theoretical}</div>
              <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Theory</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.13 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <FlaskConical className="h-4 w-4" />
            </span>
            <div className="mt-3">
              <div className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{practical}</div>
              <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Practical</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Filter Chips + Schedule Feed */}
      <section className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">Class Schedule</h2>
            <p className="text-xs text-slate-500">Batch sessions and attendance status</p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {filterChips.map((chip) => {
              const active = filter === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => setFilter(chip.key)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? "bg-slate-900 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                  }`}
                >
                  <span>{chip.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      active ? "bg-white/20 text-white" : "bg-white text-slate-500"
                    }`}
                  >
                    {chip.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 space-y-5">
          {groupedSessions.map((group, groupIdx) => {
            const d = getDateParts(group.date);
            return (
              <motion.article
                key={group.date}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(groupIdx * 0.04, 0.2) }}
                className="grid grid-cols-1 gap-3 sm:grid-cols-[72px_minmax(0,1fr)] sm:gap-4"
              >
                {/* Date Badge */}
                <div className="flex items-center gap-2.5 rounded-2xl bg-indigo-50/90 px-3.5 py-2 text-indigo-700 ring-1 ring-indigo-100 sm:sticky sm:top-20 sm:h-[78px] sm:flex-col sm:justify-center sm:gap-0.5 sm:px-2 sm:py-2 sm:text-center sm:self-start">
                  <span className="text-lg font-black leading-none sm:text-xl">{d.day}</span>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider">{d.month}</span>
                  <span className="text-[10px] font-semibold text-indigo-500">{d.weekday}</span>
                </div>

                {/* Day's Classes */}
                <div className="space-y-2.5">
                  {group.items.map((session) => {
                    const isPractical = session.nature === "Practical";
                    const isDone = Boolean(session.attendanceMarked);
                    return (
                      <div
                        key={session._id}
                        className="group relative flex flex-col justify-between gap-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3.5 pl-4 transition hover:border-indigo-200 hover:bg-white hover:shadow-sm sm:flex-row sm:items-center sm:p-4 sm:pl-5"
                      >
                        <span
                          className={`absolute bottom-0 left-0 top-0 w-1 ${
                            isPractical ? "bg-amber-500" : "bg-indigo-600"
                          }`}
                        />

                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-extrabold text-slate-900">{session.nature} class</h3>
                            <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-500 ring-1 ring-slate-200/80">
                              {session.batchName}
                            </span>
                          </div>
                          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                            <Clock className={`h-3.5 w-3.5 ${isPractical ? "text-amber-500" : "text-indigo-600"}`} />
                            <span>
                              {session.startTime} – {session.endTime}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3 border-t border-slate-200/60 pt-2.5 sm:border-t-0 sm:pt-0">
                          <div className="flex items-center gap-2">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-extrabold text-indigo-700 ring-1 ring-slate-200">
                              {(session.faculty || "F").charAt(0).toUpperCase()}
                            </span>
                            <span className="text-xs font-semibold text-slate-600">{session.faculty || "-"}</span>
                          </div>

                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${
                              isDone
                                ? "bg-emerald-50 text-emerald-700 ring-emerald-200/80"
                                : "bg-slate-100 text-slate-700 ring-slate-200/80"
                            }`}
                          >
                            {isDone ? "Completed" : "Upcoming"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}

          {!filteredSessions.length && (
            <div className="flex min-h-[160px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-center">
              <CalendarDays className="h-6 w-6 text-slate-300" />
              <p className="text-xs font-semibold text-slate-500">
                {sessions.length ? "No classes match this filter" : "No classes created for your batch yet"}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
