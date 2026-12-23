import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  FileText,
  LayoutDashboard,
  LogOut,
  NotebookPen,
  PanelLeft,
  Star,
  Stethoscope,
  UserRound,
  X,
} from "lucide-react";

type Tab = "dashboard" | "timetable" | "attendance" | "progress" | "notes" | "feedback" | "internship" | "logbook";

type NavItem = {
  id: Tab;
  label: string;
  icon: typeof LayoutDashboard;
  badge?: number;
  pulse?: boolean;
};

export function StudentLmsSidebar({
  tab,
  open,
  collapsed,
  studentName,
  batchName,
  attendancePercent,
  unreadNotesCount,
  pendingNps,
  internshipDutyStatus,
  onSelectTab,
  onToggleCollapse,
  onClose,
  onLogout,
}: {
  tab: Tab;
  open: boolean;
  collapsed: boolean;
  studentName: string;
  batchName?: string;
  attendancePercent: number;
  unreadNotesCount: number;
  pendingNps: boolean;
  internshipDutyStatus?: "login" | "logout" | "logbook" | null;
  onSelectTab: (next: Tab) => void;
  onToggleCollapse: () => void;
  onClose: () => void;
  onLogout: () => void;
}) {
  const initial = (studentName || "S").trim().charAt(0).toUpperCase();

  const groups: Array<{ title: string; items: NavItem[] }> = [
    {
      title: "Overview",
      items: [{ id: "dashboard", label: "Dashboard", icon: LayoutDashboard }],
    },
    {
      title: "Classroom",
      items: [
        { id: "timetable", label: "Timetable", icon: CalendarDays },
        { id: "attendance", label: "Attendance", icon: CheckCircle2 },
        { id: "progress", label: "Progress", icon: BookOpen },
        { id: "notes", label: "Notes", icon: NotebookPen, badge: unreadNotesCount },
        { id: "feedback", label: "Feedback", icon: Star, pulse: pendingNps },
      ],
    },
    {
      title: "Internship",
      items: [
        {
          id: "internship",
          label: "Internship",
          icon: Stethoscope,
          pulse: Boolean(internshipDutyStatus && internshipDutyStatus !== "logbook"),
        },
        {
          id: "logbook",
          label: "Logbook",
          icon: FileText,
          pulse: internshipDutyStatus === "logbook",
        },
      ],
    },
  ];

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-[700] flex w-[256px] flex-col transition-[width,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:translate-x-0 ${
        collapsed ? "lg:w-[76px]" : "lg:w-[256px]"
      } ${open ? "translate-x-0" : "-translate-x-full"}`}
    >
      <div className="flex h-full flex-col overflow-hidden border-r border-slate-200/90 bg-white">
        {/* Brand Header */}
        <div
          className={`flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3.5 ${
            collapsed ? "lg:justify-center lg:px-2" : ""
          }`}
        >
          <div className={`flex min-w-0 items-center gap-2.5 ${collapsed ? "lg:hidden" : ""}`}>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50">
              <img src="/imed-logo.svg" alt="iMED Academy" className="h-6 w-6 object-contain" />
            </div>
            <div className="min-w-0">
              <b className="block truncate text-sm font-extrabold tracking-tight text-slate-900">iMED Academy</b>
              <span className="inline-flex items-center rounded-md bg-indigo-50 px-1.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider text-indigo-600">
                Student LMS
              </span>
            </div>
          </div>

          {/* Desktop Collapse Toggle (PanelLeft icon) */}
          <button
            type="button"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={onToggleCollapse}
            className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 lg:flex"
          >
            <PanelLeft className="h-4 w-4" />
          </button>

          {/* Mobile Close Button */}
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition hover:bg-slate-200 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mini Batch & Attendance Progress Pill (always shown on mobile, collapses on lg when collapsed) */}
        <div
          className={`overflow-hidden px-3.5 pt-3.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            collapsed ? "lg:max-h-0 lg:pt-0 lg:opacity-0" : "max-h-24 opacity-100"
          }`}
        >
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="truncate font-bold text-slate-700">{batchName || "Student Batch"}</span>
              <span className="shrink-0 font-extrabold text-indigo-600">{attendancePercent}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                style={{ width: `${Math.max(0, Math.min(100, attendancePercent))}%` }}
              />
            </div>
          </div>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 space-y-2.5 overflow-y-auto px-2.5 py-3 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-200">
          {groups.map((group) => (
            <div key={group.title}>
              <p
                className={`mb-1 px-2.5 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 ${
                  collapsed ? "lg:hidden" : ""
                }`}
              >
                {group.title}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      title={collapsed ? item.label : undefined}
                      onClick={() => onSelectTab(item.id)}
                      className={`group relative flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-1.5 text-left transition ${
                        collapsed ? "lg:justify-center lg:px-0" : ""
                      } ${
                        active
                          ? "bg-indigo-50/90 text-indigo-700 ring-1 ring-indigo-200/80"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      <span className={`flex min-w-0 items-center gap-2.5 ${collapsed ? "lg:justify-center" : ""}`}>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition ${
                            active
                              ? "bg-indigo-600 text-white"
                              : "bg-slate-100 text-slate-500 group-hover:bg-slate-200/70 group-hover:text-slate-800"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className={`truncate text-[13px] ${active ? "font-bold" : "font-semibold"} ${collapsed ? "lg:hidden" : ""}`}>
                          {item.label}
                        </span>
                      </span>

                      {collapsed && ((item.badge && item.badge > 0) || item.pulse) && (
                        <span className="hidden lg:block absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white" />
                      )}
                      <span className={`flex shrink-0 items-center gap-1.5 ${collapsed ? "lg:hidden" : ""}`}>
                        {item.badge && item.badge > 0 ? (
                          <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-extrabold text-white">
                            {item.badge > 9 ? "9+" : item.badge}
                          </span>
                        ) : null}
                        {item.pulse && (
                          <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                          </span>
                        )}
                        {active && <ChevronRight className="h-3.5 w-3.5 text-indigo-500" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Student Profile Dock */}
        <div className="border-t border-slate-100 p-2.5">
          <div
            className={`flex items-center justify-between gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-2.5 ${
              collapsed ? "lg:flex-col lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0" : ""
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <div
                title={collapsed ? studentName : undefined}
                className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white"
              >
                <UserRound className="h-4 w-4" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
              </div>
              <div className={`min-w-0 ${collapsed ? "lg:hidden" : ""}`}>
                <b className="block truncate text-xs font-bold text-slate-900">{studentName}</b>
                <span className="block truncate text-[10.5px] font-medium text-slate-500">Student</span>
              </div>
            </div>

            <button
              type="button"
              title="Logout"
              onClick={onLogout}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
