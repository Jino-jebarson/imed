import { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Flame,
  GraduationCap,
  Hospital,
  IndianRupee,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";

type Tab = "dashboard" | "timetable" | "attendance" | "progress" | "notes" | "feedback" | "internship" | "logbook";

type Student = {
  _id: string;
  fullName: string;
  course?: string;
  batch?: string;
  totalFee?: number;
  paidAmount?: number;
  discountAmount?: number;
};

type ClassSession = {
  _id: string;
  batchName: string;
  nature: "Theoretical" | "Practical";
  faculty?: string;
  date: string;
  startTime: string;
  endTime: string;
};

type Attendance = {
  _id: string;
  date: string;
  nature?: string;
  status: "Present" | "Absent" | "Late" | "Leave";
};

type Topic = {
  _id: string;
  module: string;
  topic: string;
  status: "Not Started" | "In Progress" | "Covered";
};

type Practical = {
  _id: string;
  module?: string;
  practicalName: string;
  status: "Pending" | "Completed" | "Needs Repeat";
};

type Internship = {
  _id: string;
  facilityName: string;
  status: string;
};

type LogbookEntry = {
  _id: string;
  date: string;
};

export type DashboardLmsData = {
  student: Student;
  phase: string;
  summary: {
    attendanceHeld: number;
    attended: number;
    attendancePercent: number;
    topicTotal: number;
    coveredTopics: number;
    topicPercent: number;
    practicalTotal: number;
    completedPracticals: number;
    practicalPercent: number;
    nextClass?: ClassSession | null;
  };
  attendance: Attendance[];
  topics: Topic[];
  practicals: Practical[];
  internship?: Internship | null;
  logbookEntries: LogbookEntry[];
};

export type DashboardInternshipDuty = {
  status: "login" | "logout" | "logbook";
  title: string;
  message: string;
  cta: string;
};

function formatShortDate(value?: string) {
  if (!value) return "-";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "-";
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(parsed);
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function StatusBadge({ value }: { value: string }) {
  const normalized = value.toLowerCase();
  let classes = "bg-slate-100 text-slate-700 ring-slate-200/80";
  if (["present", "completed", "covered", "active", "verified"].includes(normalized)) {
    classes = "bg-emerald-50 text-emerald-700 ring-emerald-200/80";
  } else if (["absent", "needs repeat", "flagged"].includes(normalized)) {
    classes = "bg-rose-50 text-rose-700 ring-rose-200/80";
  } else if (["late", "in progress", "practical"].includes(normalized)) {
    classes = "bg-amber-50 text-amber-700 ring-amber-200/80";
  } else if (["pending", "excused", "leave"].includes(normalized)) {
    classes = "bg-violet-50 text-violet-700 ring-violet-200/80";
  } else if (["theoretical"].includes(normalized)) {
    classes = "bg-indigo-50 text-indigo-700 ring-indigo-200/80";
  }
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset whitespace-nowrap ${classes}`}>
      {value}
    </span>
  );
}

function RadialProgress({
  percent,
  strokeColor,
  trackColor = "#e2e8f0",
  textColor = "text-slate-900",
}: {
  percent: number;
  strokeColor: string;
  trackColor?: string;
  textColor?: string;
}) {
  const safe = Math.max(0, Math.min(100, Number(percent || 0)));
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safe / 100) * circumference;

  return (
    <div className="relative flex h-[72px] w-[72px] shrink-0 items-center justify-center">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 72 72" aria-hidden="true">
        <circle cx="36" cy="36" r={radius} fill="none" stroke={trackColor} strokeWidth="6.5" />
        <motion.circle
          cx="36"
          cy="36"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      </svg>
      <span className={`absolute text-xs font-extrabold ${textColor}`}>{safe}%</span>
    </div>
  );
}

export function StudentLmsDashboard({
  data,
  internshipDuty,
  onGoInternship,
  onNavigateTab,
}: {
  data: DashboardLmsData;
  internshipDuty: DashboardInternshipDuty | null;
  onGoInternship: () => void;
  onNavigateTab: (tab: Tab) => void;
}) {
  const [feesVisible, setFeesVisible] = useState(false);

  const firstName = (data.student.fullName || "Student").trim().split(/\s+/)[0];
  const nextClass = data.summary.nextClass;
  const finalFee = Math.max(0, Number(data.student.totalFee || 0) - Number(data.student.discountAmount || 0));
  const paidFee = Number(data.student.paidAmount || 0);
  const balanceFee = Math.max(0, finalFee - paidFee);
  const feePercent = finalFee ? Math.min(100, Math.round((paidFee / finalFee) * 100)) : 0;

  const recentAttendance = data.attendance.slice(0, 5);
  const activeTopics = data.topics.filter((topic) => topic.status !== "Covered").slice(0, 4);
  const pendingPracticals = data.practicals.filter((item) => item.status !== "Completed").slice(0, 4);
  const latestLogbook = data.logbookEntries[0];

  const overallReadiness = Math.round(
    (Number(data.summary.attendancePercent || 0) +
      Number(data.summary.topicPercent || 0) +
      Number(data.summary.practicalPercent || 0)) /
      3
  );

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* ROW 1: Asymmetric Hero Bento (Dark Mesh Hero + Live Next Class Ticket) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Dark Mesh-Gradient Hero Card */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-5 text-white shadow-xl shadow-indigo-950/15 sm:p-6 lg:col-span-8"
        >
          {/* Ambient Glow Orbs */}
          <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-indigo-500/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 left-1/3 h-44 w-44 rounded-full bg-emerald-400/15 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-indigo-200 ring-1 ring-white/15 backdrop-blur-md">
                  <Sparkles className="h-3 w-3 text-amber-300" />
                  {data.phase || "Classroom"}
                </span>
                <span className="truncate rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-300 ring-1 ring-white/10">
                  {data.student.course || "Program"} · {data.student.batch || "Batch unassigned"}
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {getGreeting()}, {firstName}
              </h2>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                Track your clinical readiness, daily attendance, and upcoming sessions in one place.
              </p>
            </div>

            {/* Readiness Ring Pill */}
            <div className="flex items-center gap-3 self-start rounded-2xl bg-white/10 px-3.5 py-2.5 ring-1 ring-white/15 backdrop-blur-md">
              <RadialProgress
                percent={overallReadiness}
                strokeColor="#34d399"
                trackColor="rgba(255,255,255,0.14)"
                textColor="text-white"
              />
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-300">Readiness</span>
                <strong className="text-sm font-extrabold text-white">Overall</strong>
              </div>
            </div>
          </div>

          {/* Embedded Clinical Duty Alert OR Quick Shortcuts */}
          <div className="relative z-10 mt-5">
            {internshipDuty ? (
              <div className="flex flex-col gap-3 rounded-2xl border border-amber-300/30 bg-amber-400/10 p-3.5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:px-4">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300">
                    <Stethoscope className="h-5 w-5" />
                    <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
                    </span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                      Required Today
                    </span>
                    <p className="truncate text-xs font-bold text-white sm:text-sm">{internshipDuty.title}</p>
                    <p className="truncate text-[11px] text-slate-300">{internshipDuty.message}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onGoInternship}
                  className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg transition hover:bg-indigo-50 active:scale-[0.98] sm:w-auto"
                >
                  {internshipDuty.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigateTab("timetable")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/20"
                >
                  <CalendarDays className="h-3.5 w-3.5 text-indigo-300" />
                  Timetable
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab("notes")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/20"
                >
                  <BookOpen className="h-3.5 w-3.5 text-emerald-300" />
                  Study Notes
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateTab("logbook")}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/20"
                >
                  <FileText className="h-3.5 w-3.5 text-amber-300" />
                  Logbook
                </button>
              </div>
            )}
          </div>
        </motion.section>

        {/* Next Class Ticket Card */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-4"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                <Clock className="h-3.5 w-3.5" />
                Next Session
              </span>
              <h3 className="mt-1 text-base font-extrabold text-slate-900">Upcoming Class</h3>
            </div>
            {nextClass ? <StatusBadge value={nextClass.nature} /> : null}
          </div>

          {nextClass ? (
            <div className="my-4 space-y-3 rounded-2xl bg-gradient-to-br from-indigo-50/90 via-slate-50 to-white p-4 ring-1 ring-indigo-100">
              <div className="text-2xl font-black tracking-tight text-slate-900">
                {nextClass.startTime} – {nextClass.endTime}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-indigo-600">
                <span>{formatShortDate(nextClass.date)}</span>
                <span className="text-slate-300">•</span>
                <span className="truncate font-medium text-slate-500">{nextClass.batchName}</span>
              </div>
              <div className="flex items-center gap-2.5 border-t border-indigo-100/80 pt-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-extrabold text-white">
                  {(nextClass.faculty || "F").charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">Faculty</span>
                  <strong className="block truncate text-xs font-bold text-slate-900">{nextClass.faculty || "-"}</strong>
                </div>
              </div>
            </div>
          ) : (
            <div className="my-4 flex min-h-[120px] items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 text-xs font-medium text-slate-400">
              No upcoming class scheduled
            </div>
          )}

          <button
            type="button"
            onClick={() => onNavigateTab("timetable")}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50/80 py-2.5 text-xs font-bold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
          >
            Open Full Timetable
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </motion.section>
      </div>

      {/* ROW 2: 3 Modern Bento Metric Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
        {/* Attendance Card with 5-day mini dot strip */}
        <motion.button
          type="button"
          onClick={() => onNavigateTab("attendance")}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.08 }}
          className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
        >
          <div className="flex w-full items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <span className="h-2 w-2 rounded-full bg-indigo-600" />
                Attendance
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-black tracking-tight text-slate-900">{data.summary.attendancePercent}%</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    data.summary.attendancePercent >= 75 ? "bg-indigo-50 text-indigo-700" : "bg-rose-50 text-rose-700"
                  }`}
                >
                  {data.summary.attendancePercent >= 75 ? "On Track" : "Needs Boost"}
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {data.summary.attended}/{data.summary.attendanceHeld} classes attended
              </p>
            </div>
            <RadialProgress percent={data.summary.attendancePercent} strokeColor="#4f46e5" />
          </div>

          {/* Mini recent attendance dot strip */}
          <div className="mt-4 flex w-full items-center justify-between border-t border-slate-100 pt-3">
            <span className="text-[11px] font-semibold text-slate-400">Recent streak</span>
            <div className="flex items-center gap-1.5">
              {recentAttendance.length ? (
                recentAttendance.map((row) => {
                  const dotColor =
                    row.status === "Present"
                      ? "bg-emerald-500"
                      : row.status === "Absent"
                        ? "bg-rose-500"
                        : row.status === "Late"
                          ? "bg-amber-500"
                          : "bg-violet-500";
                  return <span key={row._id} title={`${formatShortDate(row.date)}: ${row.status}`} className={`h-2.5 w-2.5 rounded-full ${dotColor}`} />;
                })
              ) : (
                <span className="text-[11px] text-slate-400">No data</span>
              )}
            </div>
          </div>
        </motion.button>

        {/* Syllabus Card */}
        <motion.button
          type="button"
          onClick={() => onNavigateTab("progress")}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.12 }}
          className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
        >
          <div className="flex w-full items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Syllabus
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-black tracking-tight text-slate-900">{data.summary.topicPercent}%</span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                  {data.summary.topicPercent >= 100 ? "Completed" : "Active"}
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {data.summary.coveredTopics}/{data.summary.topicTotal} topics covered
              </p>
            </div>
            <RadialProgress percent={data.summary.topicPercent} strokeColor="#10b981" />
          </div>

          <div className="mt-4 w-full border-t border-slate-100 pt-3">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, Math.max(0, data.summary.topicPercent))}%` }}
                transition={{ duration: 0.85, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.button>

        {/* Practicals Card */}
        <motion.button
          type="button"
          onClick={() => onNavigateTab("progress")}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.16 }}
          className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-amber-200 hover:shadow-md"
        >
          <div className="flex w-full items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                Practicals
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-black tracking-tight text-slate-900">{data.summary.practicalPercent}%</span>
                <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700">
                  {data.summary.practicalPercent >= 100 ? "Done" : "In Progress"}
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {data.summary.completedPracticals}/{data.summary.practicalTotal} skills completed
              </p>
            </div>
            <RadialProgress percent={data.summary.practicalPercent} strokeColor="#f59e0b" />
          </div>

          <div className="mt-4 w-full border-t border-slate-100 pt-3">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-400"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, Math.max(0, data.summary.practicalPercent))}%` }}
                transition={{ duration: 0.85, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.button>
      </div>

      {/* ROW 3: Fintech Fees Wallet + Activity & Clinical Feed */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Fees Wallet Card */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.2 }}
          className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/70 p-5 shadow-sm lg:col-span-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                Fee Summary
              </span>
              <h3 className="mt-1 text-base font-extrabold text-slate-900">Payment Progress</h3>
            </div>
            <button
              type="button"
              onClick={() => setFeesVisible((v) => !v)}
              aria-label={feesVisible ? "Hide fee details" : "Show fee details"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-indigo-600 shadow-xs transition hover:border-indigo-200 hover:bg-indigo-50"
            >
              {feesVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>

          <div className="mt-4 space-y-2.5">
            <div className="flex items-center justify-between rounded-2xl bg-white p-3.5 ring-1 ring-slate-200/70">
              <span className="text-xs font-semibold text-slate-500">Paid Amount</span>
              {feesVisible ? (
                <strong className="text-sm font-black text-emerald-700">
                  Rs {new Intl.NumberFormat("en-IN").format(paidFee)}
                </strong>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                  <IndianRupee className="h-3 w-3" />
                  •••••
                </span>
              )}
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-white p-3.5 ring-1 ring-slate-200/70">
              <span className="text-xs font-semibold text-slate-500">Balance Due</span>
              {feesVisible ? (
                <strong className="text-sm font-black text-slate-900">
                  Rs {new Intl.NumberFormat("en-IN").format(balanceFee)}
                </strong>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                  <IndianRupee className="h-3 w-3" />
                  •••••
                </span>
              )}
            </div>
          </div>

          <div className="mt-4">
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/70">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  feesVisible ? "bg-gradient-to-r from-indigo-600 to-emerald-500" : "w-1/4 bg-slate-300"
                }`}
                style={feesVisible ? { width: `${feePercent}%` } : undefined}
              />
            </div>
            <p className="mt-2 text-[11.5px] font-medium text-slate-500">
              {feesVisible
                ? `Final payable Rs ${new Intl.NumberFormat("en-IN").format(finalFee)} · ${feePercent}% paid`
                : "Tap the eye icon to reveal fee details"}
            </p>
          </div>
        </motion.section>

        {/* Recent Attendance Timeline */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.24 }}
          className="flex flex-col rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-4"
        >
          <div className="flex items-center justify-between gap-2 pb-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Recent Attendance</h3>
              <p className="text-xs text-slate-500">Latest classroom records</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab("attendance")}
              className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-600 transition hover:bg-indigo-100"
            >
              View all
            </button>
          </div>

          <div className="flex-1 space-y-2.5">
            {recentAttendance.slice(0, 4).length ? (
              recentAttendance.slice(0, 4).map((row) => (
                <div
                  key={row._id}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50/80 px-3.5 py-2.5 ring-1 ring-slate-100"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900">{formatShortDate(row.date)}</p>
                    <p className="truncate text-[11px] text-slate-500">{row.nature || "Classroom"}</p>
                  </div>
                  <StatusBadge value={row.status === "Leave" ? "Excused" : row.status} />
                </div>
              ))
            ) : (
              <div className="flex min-h-[160px] items-center justify-center rounded-2xl border border-dashed border-slate-200 text-xs text-slate-400">
                No attendance records yet
              </div>
            )}
          </div>
        </motion.section>

        {/* Clinical Action & Syllabus Focus */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.28 }}
          className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm lg:col-span-4"
        >
          <div>
            <div className="flex items-center justify-between gap-2 pb-3">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Action & Focus</h3>
                <p className="text-xs text-slate-500">Practicals, syllabus & internship</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab(data.internship ? "internship" : "progress")}
                className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 transition hover:bg-slate-200"
              >
                Manage
              </button>
            </div>

            <div className="space-y-2.5">
              {pendingPracticals.slice(0, 2).map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-amber-50/50 px-3.5 py-2.5 ring-1 ring-amber-200/50"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900">{item.practicalName}</p>
                      <p className="truncate text-[11px] text-slate-500">{item.module || "Practical"}</p>
                    </div>
                  </div>
                  <StatusBadge value={item.status} />
                </div>
              ))}

              {data.internship && (
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-emerald-50/60 px-3.5 py-2.5 ring-1 ring-emerald-200/60">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                      <Hospital className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900">{data.internship.facilityName}</p>
                      <p className="truncate text-[11px] text-slate-500">
                        {latestLogbook ? `Last logbook ${formatShortDate(latestLogbook.date)}` : "Logbook not started"}
                      </p>
                    </div>
                  </div>
                  <StatusBadge value={data.internship.status} />
                </div>
              )}

              {activeTopics.slice(0, 2).map((topic) => (
                <div
                  key={topic._id}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50/80 px-3.5 py-2.5 ring-1 ring-slate-100"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900">{topic.topic}</p>
                    <p className="truncate text-[11px] text-slate-500">{topic.module}</p>
                  </div>
                  <StatusBadge value={topic.status} />
                </div>
              ))}

              {!pendingPracticals.length && !data.internship && !activeTopics.length && (
                <div className="flex min-h-[150px] flex-col items-center justify-center gap-2 rounded-2xl bg-emerald-50/50 p-4 text-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Flame className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-bold text-emerald-800">All caught up! Everything is on track.</p>
                </div>
              )}
            </div>
          </div>

          {!activeTopics.length && data.topics.length > 0 && (
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>All {data.topics.length} syllabus topics covered</span>
            </div>
          )}
        </motion.section>
      </div>
    </div>
  );
}
