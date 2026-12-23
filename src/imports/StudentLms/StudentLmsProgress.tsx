import { useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FlaskConical,
  GraduationCap,
  Layers,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";

type Topic = {
  _id: string;
  module: string;
  topic: string;
  status: "Not Started" | "In Progress" | "Covered";
  faculty?: string;
};

type Practical = {
  _id: string;
  module?: string;
  practicalName: string;
  status: "Pending" | "Completed" | "Needs Repeat";
  remarks?: string;
};

type ProgressSummary = {
  topicTotal: number;
  coveredTopics: number;
  topicPercent: number;
  practicalTotal: number;
  completedPracticals: number;
  practicalPercent: number;
};

type ViewTab = "all" | "syllabus" | "practicals";
type ModuleFilter = "all" | "completed" | "pending";

function AnimatedRing({
  percent,
  color,
  trackColor = "rgba(255,255,255,0.14)",
  textColor = "text-white",
  size = 86,
  label,
}: {
  percent: number;
  color: string;
  trackColor?: string;
  textColor?: string;
  size?: number;
  label?: string;
}) {
  const safe = Math.max(0, Math.min(100, Number(percent || 0)));
  const radius = size / 2 - 9;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safe / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
        <svg className="h-full w-full -rotate-90" viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={trackColor} strokeWidth="7.5" />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.95, ease: "easeOut" }}
          />
        </svg>
        <span className={`absolute text-sm font-black ${textColor}`}>{safe}%</span>
      </div>
      {label && <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-300">{label}</span>}
    </div>
  );
}

function StatusPill({ value }: { value: string }) {
  const v = value.toLowerCase();
  const cls =
    v === "covered" || v === "completed"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-200/80"
      : v === "in progress"
        ? "bg-amber-50 text-amber-700 ring-amber-200/80"
        : v === "needs repeat"
          ? "bg-rose-50 text-rose-700 ring-rose-200/80"
          : v === "pending"
            ? "bg-violet-50 text-violet-700 ring-violet-200/80"
            : "bg-slate-100 text-slate-600 ring-slate-200/80";

  return (
    <span className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${cls}`}>
      {value}
    </span>
  );
}

export function StudentLmsProgress({
  modules,
  practicals,
  summary,
  totalTopicsCount,
}: {
  modules: Record<string, Topic[]>;
  practicals: Practical[];
  summary: ProgressSummary;
  totalTopicsCount: number;
}) {
  const [viewTab, setViewTab] = useState<ViewTab>("all");
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>("all");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const moduleEntries = Object.entries(modules);
  const pendingTopics = Math.max(0, summary.topicTotal - summary.coveredTopics);
  const pendingPracticals = Math.max(0, summary.practicalTotal - summary.completedPracticals);
  const combinedMastery = Math.round((Number(summary.topicPercent || 0) + Number(summary.practicalPercent || 0)) / 2);

  const filteredModules = moduleEntries.filter(([, topics]) => {
    const covered = topics.filter((t) => t.status === "Covered").length;
    const pct = topics.length ? Math.round((covered / topics.length) * 100) : 0;
    if (moduleFilter === "completed") return pct === 100;
    if (moduleFilter === "pending") return pct < 100;
    return true;
  });

  const toggleModule = (mod: string) => {
    setExpanded((prev) => ({ ...prev, [mod]: !prev[mod] }));
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Top Dark Mesh Hero with Dual Mastery Rings */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-5 text-white shadow-xl shadow-indigo-950/15 sm:p-6"
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-44 w-44 rounded-full bg-emerald-400/15 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-indigo-200 ring-1 ring-white/15">
                <Sparkles className="h-3 w-3 text-amber-300" />
                Course Mastery
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1 text-[11px] font-bold text-emerald-200 ring-1 ring-emerald-300/30">
                <Award className="h-3 w-3" />
                {combinedMastery}% Overall
              </span>
            </div>

            <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
              {summary.coveredTopics}/{summary.topicTotal} Topics & {summary.completedPracticals}/{summary.practicalTotal} Skills
            </h2>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              {pendingTopics === 0 && pendingPracticals === 0
                ? "All syllabus modules and practical skills are completed."
                : `${pendingTopics} topics pending · ${pendingPracticals} practicals pending`}
            </p>
          </div>

          {/* Dual Animated Rings */}
          <div className="flex items-center gap-5 self-start rounded-2xl bg-white/10 px-5 py-3.5 ring-1 ring-white/15 backdrop-blur-md lg:self-auto">
            <AnimatedRing percent={summary.topicPercent} color="#34d399" label="Syllabus" />
            <div className="h-12 w-px bg-white/15" />
            <AnimatedRing percent={summary.practicalPercent} color="#fbbf24" label="Practicals" />
          </div>
        </div>
      </motion.section>

      {/* Segmented View Switcher + Quick Stat Pills */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { key: "all", label: "All Progress", icon: Layers },
              { key: "syllabus", label: `Syllabus (${moduleEntries.length})`, icon: BookOpen },
              { key: "practicals", label: `Practicals (${practicals.length})`, icon: FlaskConical },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = viewTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setViewTab(item.key)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-slate-900 text-white shadow-xs"
                    : "bg-slate-100/80 text-slate-600 hover:bg-slate-200/70"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {viewTab !== "practicals" && (
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { key: "all", label: "All" },
                { key: "completed", label: "100% Done" },
                { key: "pending", label: "In Progress" },
              ] as const
            ).map((chip) => {
              const active = moduleFilter === chip.key;
              return (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => setModuleFilter(chip.key)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                    active ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Practicals Bento Strip (shown in All & Practicals views) */}
      {viewTab !== "syllabus" && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-3 px-1">
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">Practical Skills</h3>
              <p className="text-xs text-slate-500">Hands-on clinical & lab competency</p>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-amber-50 px-3 py-1 text-[11px] font-extrabold text-amber-700 ring-1 ring-amber-200/70 sm:text-xs">
              {summary.completedPracticals}/{summary.practicalTotal} Completed
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {practicals.map((item, idx) => {
              const isDone = item.status === "Completed";
              const isRepeat = item.status === "Needs Repeat";
              const Icon = isDone ? CheckCircle2 : isRepeat ? RotateCcw : Clock3;
              const iconCls = isDone
                ? "bg-emerald-50 text-emerald-600 ring-emerald-200/70"
                : isRepeat
                  ? "bg-rose-50 text-rose-600 ring-rose-200/70"
                  : "bg-violet-50 text-violet-600 ring-violet-200/70";

              return (
                <motion.article
                  key={item._id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: Math.min(idx * 0.04, 0.2) }}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-indigo-200 hover:shadow-sm"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${iconCls}`}>
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="truncate text-xs font-extrabold text-slate-900 sm:text-sm">{item.practicalName}</h4>
                      <p className="mt-0.5 truncate text-[11px] text-slate-500">
                        {item.module || "Skill"}
                        {item.remarks ? ` · ${item.remarks}` : ""}
                      </p>
                    </div>
                  </div>
                  <StatusPill value={item.status} />
                </motion.article>
              );
            })}

            {!practicals.length && (
              <div className="col-span-full flex min-h-[110px] items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white text-xs text-slate-400">
                No practical records yet
              </div>
            )}
          </div>
        </section>
      )}

      {/* Syllabus Modules 2-Column Bento Grid */}
      {viewTab !== "practicals" && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-3 px-1">
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">Syllabus Modules</h3>
              <p className="text-xs text-slate-500">Tap any module to view topic-level updates</p>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-extrabold text-indigo-700 ring-1 ring-indigo-200/70 sm:text-xs">
              {filteredModules.length} Modules
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {filteredModules.map(([moduleName, topics], idx) => {
              const covered = topics.filter((t) => t.status === "Covered").length;
              const pct = topics.length ? Math.round((covered / topics.length) * 100) : 0;
              const isOpen = Boolean(expanded[moduleName]);

              return (
                <motion.article
                  key={moduleName}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.2) }}
                  className="flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs transition hover:border-indigo-200/80 hover:shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => toggleModule(moduleName)}
                    className="flex w-full items-start justify-between gap-3 p-4 text-left sm:p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                          <GraduationCap className="h-4 w-4" />
                        </span>
                        <h4 className="truncate text-sm font-extrabold text-slate-900">{moduleName}</h4>
                      </div>
                      <p className="mt-1.5 text-xs font-medium text-slate-500">
                        {covered}/{topics.length} topics covered
                      </p>
                      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <motion.div
                          className={`h-full rounded-full ${
                            pct === 100
                              ? "bg-gradient-to-r from-emerald-500 to-teal-400"
                              : "bg-gradient-to-r from-indigo-600 to-blue-500"
                          }`}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.85, ease: "easeOut" }}
                        />
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-black ${
                          pct === 100 ? "bg-emerald-50 text-emerald-700" : "bg-indigo-50 text-indigo-700"
                        }`}
                      >
                        {pct}%
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                          isOpen ? "rotate-0" : "-rotate-90"
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="divide-y divide-slate-100 border-t border-slate-100 bg-slate-50/40 px-4 sm:px-5">
                      {topics.map((topic) => (
                        <div key={topic._id} className="flex items-center justify-between gap-3 py-3">
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-slate-900">{topic.topic}</p>
                            <p className="mt-0.5 truncate text-[11px] text-slate-500">
                              {topic.faculty || "Faculty update pending"}
                            </p>
                          </div>
                          <StatusPill value={topic.status} />
                        </div>
                      ))}
                    </div>
                  )}
                </motion.article>
              );
            })}

            {!totalTopicsCount && (
              <div className="col-span-full flex min-h-[150px] items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white text-xs text-slate-400">
                No syllabus topics updated yet
              </div>
            )}

            {totalTopicsCount > 0 && !filteredModules.length && (
              <div className="col-span-full flex min-h-[130px] items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white text-xs text-slate-500">
                No modules match this filter
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
