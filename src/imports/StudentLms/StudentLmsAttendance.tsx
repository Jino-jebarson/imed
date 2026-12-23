import { useState } from "react";
import { CalendarCheck2, CheckCircle2, Clock3, ShieldAlert, Sparkles, XCircle } from "lucide-react";
import { motion } from "motion/react";

type AttendanceRow = {
  _id: string;
  date: string;
  nature?: string;
  status: "Present" | "Absent" | "Late" | "Leave";
  note?: string;
};

type FilterMode = "all" | "Present" | "Absent" | "Late" | "Leave";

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

function AnimatedHeroRing({ percent, color }: { percent: number; color: string }) {
  const safe = Math.max(0, Math.min(100, Number(percent || 0)));
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safe / 100) * circumference;

  return (
    <div className="relative flex h-[104px] w-[104px] shrink-0 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 104 104" aria-hidden="true">
        <circle cx="52" cy="52" r={radius} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="9" />
        <motion.circle
          cx="52"
          cy="52"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.95, ease: "easeOut" }}
        />
      </svg>
      <span className="absolute text-lg font-black text-white">{safe}%</span>
    </div>
  );
}

export function StudentLmsAttendance({ rows, percent }: { rows: AttendanceRow[]; percent: number }) {
  const [filter, setFilter] = useState<FilterMode>("all");

  const presentCount = rows.filter((r) => r.status === "Present").length;
  const absentCount = rows.filter((r) => r.status === "Absent").length;
  const lateCount = rows.filter((r) => r.status === "Late").length;
  const leaveCount = rows.filter((r) => r.status === "Leave").length;

  const standing = percent >= 85 ? "Good standing" : percent >= 75 ? "Needs attention" : "Below required";
  const ringColor = percent >= 85 ? "#34d399" : percent >= 75 ? "#fbbf24" : "#fb7185";
  const standingTone =
    percent >= 85
      ? "bg-emerald-400/15 text-emerald-200 ring-emerald-300/30"
      : percent >= 75
        ? "bg-amber-400/15 text-amber-200 ring-amber-300/30"
        : "bg-rose-400/15 text-rose-200 ring-rose-300/30";

  const filteredRows = rows.filter((r) => (filter === "all" ? true : r.status === filter));

  const filterChips: Array<{ key: FilterMode; label: string; count: number }> = [
    { key: "all", label: "All", count: rows.length },
    { key: "Present", label: "Present", count: presentCount },
    { key: "Absent", label: "Absent", count: absentCount },
    { key: "Late", label: "Late", count: lateCount },
    { key: "Leave", label: "Excused", count: leaveCount },
  ];

  const statTiles = [
    {
      label: "Present",
      count: presentCount,
      icon: CheckCircle2,
      iconClass: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Absent",
      count: absentCount,
      icon: XCircle,
      iconClass: "bg-rose-50 text-rose-600",
    },
    {
      label: "Late",
      count: lateCount,
      icon: Clock3,
      iconClass: "bg-amber-50 text-amber-600",
    },
    {
      label: "Excused",
      count: leaveCount,
      icon: ShieldAlert,
      iconClass: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <div className="min-w-0 w-full space-y-4 sm:space-y-5">
      {/* Top Bento Row: Dark Mesh Hero + 2x2 Stat Grid */}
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
              Attendance Overview
            </span>
            <span className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold ring-1 ring-inset ${standingTone}`}>
              {standing}
            </span>
          </div>

          <div className="relative z-10 mt-5 flex items-center justify-between gap-4">
            <div>
              <div className="text-4xl font-black tracking-tight text-white sm:text-5xl">{percent}%</div>
              <p className="mt-1.5 text-xs font-medium text-slate-300 sm:text-sm">
                {rows.length ? `${presentCount} of ${rows.length} classes attended` : "No classroom records yet"}
              </p>
            </div>
            <AnimatedHeroRing percent={percent} color={ringColor} />
          </div>
        </motion.section>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:col-span-5">
          {statTiles.map((tile, idx) => {
            const Icon = tile.icon;
            return (
              <motion.div
                key={tile.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.05 + idx * 0.04 }}
                className="flex min-w-0 items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-sm sm:rounded-3xl sm:p-4"
              >
                <div className="min-w-0">
                  <div className="text-xl font-black tracking-tight text-slate-900 sm:text-3xl">{tile.count}</div>
                  <div className="mt-0.5 truncate text-[11px] font-semibold text-slate-500 sm:text-xs">{tile.label}</div>
                </div>
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10 sm:rounded-2xl ${tile.iconClass}`}>
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Records List with Filter Chips */}
      <section className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">Class Records</h2>
            <p className="text-xs text-slate-500">Latest attendance marked by faculty</p>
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
                    active ? "bg-slate-900 text-white shadow-xs" : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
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

        <div className="mt-4 space-y-2.5">
          {filteredRows.map((row, idx) => {
            const d = getDateParts(row.date);
            const label = row.status === "Leave" ? "Excused" : row.status;
            const accent =
              row.status === "Present"
                ? { bar: "bg-emerald-500", dateBg: "bg-emerald-50 text-emerald-700 ring-emerald-100", pill: "bg-emerald-50 text-emerald-700 ring-emerald-200/80" }
                : row.status === "Absent"
                  ? { bar: "bg-rose-500", dateBg: "bg-rose-50 text-rose-700 ring-rose-100", pill: "bg-rose-50 text-rose-700 ring-rose-200/80" }
                  : row.status === "Late"
                    ? { bar: "bg-amber-500", dateBg: "bg-amber-50 text-amber-700 ring-amber-100", pill: "bg-amber-50 text-amber-700 ring-amber-200/80" }
                    : { bar: "bg-violet-500", dateBg: "bg-violet-50 text-violet-700 ring-violet-100", pill: "bg-violet-50 text-violet-700 ring-violet-200/80" };

            return (
              <motion.article
                key={row._id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: Math.min(idx * 0.025, 0.2) }}
                className="relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3 pl-4 transition hover:border-indigo-200 hover:bg-white hover:shadow-xs sm:p-3.5 sm:pl-5"
              >
                <span className={`absolute bottom-0 left-0 top-0 w-1 ${accent.bar}`} />

                <div className="flex min-w-0 items-center gap-3.5">
                  <div className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl ring-1 ${accent.dateBg}`}>
                    <span className="text-sm font-black leading-none">{d.day}</span>
                    <span className="mt-0.5 text-[9.5px] font-extrabold uppercase tracking-wider">{d.month}</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-xs font-extrabold text-slate-900 sm:text-sm">{formatShortDate(row.date)}</h3>
                    <p className="mt-0.5 truncate text-[11.5px] text-slate-500">
                      {row.nature || "Classroom"}
                      {row.note ? ` · ${row.note}` : ""}
                    </p>
                  </div>
                </div>

                <span className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${accent.pill}`}>
                  {label}
                </span>
              </motion.article>
            );
          })}

          {!filteredRows.length && (
            <div className="flex min-h-[150px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-center">
              <CalendarCheck2 className="h-6 w-6 text-slate-300" />
              <p className="text-xs font-semibold text-slate-500">
                {rows.length ? "No attendance records match this filter" : "No attendance records yet"}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
