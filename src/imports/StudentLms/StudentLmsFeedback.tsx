import { Award, CheckCircle2, Clock3, MessageSquareHeart, MinusCircle, Sparkles, Star } from "lucide-react";
import { motion } from "motion/react";

type NpsTouchpoint = "mid_course" | "post_classroom" | "post_internship";

type NpsResponse = {
  _id?: string;
  touchpoint: NpsTouchpoint;
  label?: string;
  npsScore: number;
  openFeedback?: string;
  submittedAt?: string;
};

type NpsEligibilityItem = {
  touchpoint: NpsTouchpoint;
  label: string;
  submitted: boolean;
  waived?: boolean;
  waiverReason?: string;
  required: boolean;
  reason?: string;
};

function formatShortDate(value?: string) {
  if (!value) return "-";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "-";
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(parsed);
}

function AnimatedRing({ percent }: { percent: number }) {
  const safe = Math.max(0, Math.min(100, Number(percent || 0)));
  const size = 86;
  const radius = size / 2 - 9;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safe / 100) * circumference;

  return (
    <div className="relative flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg className="h-full w-full -rotate-90" viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="7.5" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#34d399"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      </svg>
      <span className="absolute text-sm font-black text-white">{safe}%</span>
    </div>
  );
}

export function StudentLmsFeedback({
  responses,
  items,
}: {
  responses: NpsResponse[];
  items: NpsEligibilityItem[];
}) {
  const doneCount = items.filter((i) => i.submitted).length;
  const waivedCount = items.filter((i) => !i.submitted && i.waived).length;
  const awaitingCount = items.filter((i) => !i.submitted && !i.waived).length;
  const completionPct = items.length ? Math.round(((doneCount + waivedCount) / items.length) * 100) : 0;

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Top Bento Row */}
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
              Feedback & NPS
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1 text-[11px] font-bold text-emerald-200 ring-1 ring-emerald-300/30">
              <Award className="h-3 w-3" />
              {doneCount} Submitted
            </span>
          </div>

          <div className="relative z-10 mt-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">Your Voice Matters</h2>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                Track your submitted course ratings and upcoming survey checkpoints.
              </p>
            </div>
            <AnimatedRing percent={completionPct} />
          </div>
        </motion.section>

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
              <div className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{doneCount}</div>
              <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Done</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.09 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
              <MinusCircle className="h-4 w-4" />
            </span>
            <div className="mt-3">
              <div className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{waivedCount}</div>
              <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Waived</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.13 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Clock3 className="h-4 w-4" />
            </span>
            <div className="mt-3">
              <div className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{awaitingCount}</div>
              <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Awaiting</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content Bento Grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
        {/* Submitted History */}
        <section className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5 lg:col-span-7">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="min-w-0">
              <h3 className="text-base font-extrabold text-slate-900">My Feedback</h3>
              <p className="text-xs text-slate-500">Your submitted feedback history</p>
            </div>
            <span className="shrink-0 whitespace-nowrap rounded-full bg-indigo-50 px-3 py-1 text-xs font-extrabold text-indigo-700">
              {responses.length} {responses.length === 1 ? "Entry" : "Entries"}
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {responses.map((row, idx) => {
              const title = row.label || items.find((i) => i.touchpoint === row.touchpoint)?.label || row.touchpoint;
              const scoreTone =
                row.npsScore >= 9
                  ? "bg-emerald-50 text-emerald-700 ring-emerald-200/80"
                  : row.npsScore >= 7
                    ? "bg-amber-50 text-amber-700 ring-amber-200/80"
                    : "bg-rose-50 text-rose-700 ring-rose-200/80";

              return (
                <motion.article
                  key={row._id || row.touchpoint}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: Math.min(idx * 0.04, 0.2) }}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 transition hover:border-indigo-200 hover:bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                        <Star className="h-4.5 w-4.5 fill-current" />
                      </span>
                      <div className="min-w-0">
                        <h4 className="truncate text-sm font-extrabold text-slate-900">{title}</h4>
                        <p className="mt-0.5 text-xs text-slate-500">Submitted {formatShortDate(row.submittedAt)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-extrabold ring-1 ring-inset ${scoreTone}`}>
                        {row.npsScore}/10
                      </span>
                      <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 ring-1 ring-inset ring-emerald-200/80">
                        Submitted
                      </span>
                    </div>
                  </div>

                  {row.openFeedback && (
                    <p className="mt-3 rounded-xl bg-white p-3 text-xs italic text-slate-600 ring-1 ring-slate-200/60">
                      "{row.openFeedback}"
                    </p>
                  )}
                </motion.article>
              );
            })}

            {!responses.length && (
              <div className="flex min-h-[160px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 p-6 text-center">
                <MessageSquareHeart className="h-6 w-6 text-slate-300" />
                <p className="text-xs font-semibold text-slate-500">No feedback submitted yet</p>
              </div>
            )}
          </div>
        </section>

        {/* Checkpoints Timeline */}
        <section className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5 lg:col-span-5">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-base font-extrabold text-slate-900">Feedback Status</h3>
            <p className="text-xs text-slate-500">Survey checkpoints across your program</p>
          </div>

          <div className="mt-4 space-y-3">
            {items.map((item, idx) => {
              const statusLabel = item.submitted ? "Done" : item.waived ? "Waived" : item.required ? "Required" : "Awaiting";
              const pillCls = item.submitted
                ? "bg-emerald-50 text-emerald-700 ring-emerald-200/80"
                : item.waived
                  ? "bg-slate-100 text-slate-600 ring-slate-200/80"
                  : item.required
                    ? "bg-amber-50 text-amber-700 ring-amber-200/80"
                    : "bg-indigo-50 text-indigo-700 ring-indigo-200/80";

              return (
                <motion.div
                  key={item.touchpoint}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: Math.min(idx * 0.04, 0.2) }}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/40 p-3.5"
                >
                  <div className="min-w-0">
                    <h4 className="truncate text-xs font-extrabold text-slate-900 sm:text-sm">{item.label}</h4>
                    <p className="mt-0.5 truncate text-[11.5px] text-slate-500">
                      {item.submitted ? "Completed" : item.waived ? item.waiverReason || "Waived by admin" : item.reason}
                    </p>
                  </div>
                  <span className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${pillCls}`}>
                    {statusLabel}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
