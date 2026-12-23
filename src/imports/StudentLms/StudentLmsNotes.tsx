import { useState } from "react";
import { BookOpen, Download, ExternalLink, FileText, FolderKanban, Link2, NotebookPen, PlayCircle, Search, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export type NoteItem = {
  _id: string;
  title: string;
  module?: string;
  description?: string;
  file?: {
    originalName?: string;
    mimeType?: string;
    size?: number;
    uploadedAt?: string;
  };
  referenceUrl?: string;
  resourceType?: "File" | "Video" | "Reference";
  uploadedBy?: string;
  createdAt?: string;
};

type TypeFilter = "all" | "file" | "video" | "link";

export function StudentLmsNotes({
  notes,
  onDownload,
  formatSize,
}: {
  notes: NoteItem[];
  onDownload: (note: NoteItem) => void;
  formatSize: (size?: number) => string;
}) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");

  const modules = Array.from(new Set(notes.map((n) => n.module || "General")));
  const fileCount = notes.filter((n) => Boolean(n.file)).length;
  const videoCount = notes.filter((n) => n.resourceType === "Video").length;

  const filteredNotes = notes.filter((note) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      note.title.toLowerCase().includes(q) ||
      (note.module || "").toLowerCase().includes(q) ||
      (note.description || "").toLowerCase().includes(q) ||
      (note.uploadedBy || "").toLowerCase().includes(q);

    if (!matchesSearch) return false;
    if (typeFilter === "file") return Boolean(note.file);
    if (typeFilter === "video") return note.resourceType === "Video";
    if (typeFilter === "link") return Boolean(note.referenceUrl) && note.resourceType !== "Video";
    return true;
  });

  const filterChips: Array<{ key: TypeFilter; label: string; count: number }> = [
    { key: "all", label: "All", count: notes.length },
    { key: "file", label: "Files", count: fileCount },
    { key: "video", label: "Videos", count: videoCount },
    { key: "link", label: "Links", count: notes.filter((n) => Boolean(n.referenceUrl) && n.resourceType !== "Video").length },
  ];

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Top Bento Row: Dark Mesh Hero + 3 Resource Tiles */}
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
              Study Library
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1 text-[11px] font-bold text-emerald-200 ring-1 ring-emerald-300/30">
              <FolderKanban className="h-3 w-3" />
              {modules.length} Modules
            </span>
          </div>

          <div className="relative z-10 mt-4">
            <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
              {notes.length} {notes.length === 1 ? "Note" : "Notes"} Shared
            </h2>
            <p className="mt-1 text-xs text-slate-300 sm:text-sm">
              Download study files, guides, and video resources uploaded by your faculty.
            </p>
          </div>
        </motion.section>

        <div className="grid grid-cols-3 gap-3 lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.05 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <FileText className="h-4 w-4" />
            </span>
            <div className="mt-3">
              <div className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{fileCount}</div>
              <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Files</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.09 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <PlayCircle className="h-4 w-4" />
            </span>
            <div className="mt-3">
              <div className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{videoCount}</div>
              <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Videos</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.13 }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <BookOpen className="h-4 w-4" />
            </span>
            <div className="mt-3">
              <div className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{modules.length}</div>
              <div className="mt-0.5 text-[11px] font-semibold text-slate-500">Modules</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:px-4">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes, module, faculty..."
            className="h-9 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-9 pr-3 text-xs font-medium text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {filterChips.map((chip) => {
            const active = typeFilter === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => setTypeFilter(chip.key)}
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

      {/* Notes Bento Grid */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
        {filteredNotes.map((note, idx) => {
          const isVideo = note.resourceType === "Video";
          const isRef = note.resourceType === "Reference" || (!note.file && Boolean(note.referenceUrl) && !isVideo);
          const Icon = isVideo ? PlayCircle : isRef ? Link2 : FileText;
          const iconTone = isVideo
            ? "bg-rose-50 text-rose-600 ring-rose-200/70"
            : isRef
              ? "bg-emerald-50 text-emerald-600 ring-emerald-200/70"
              : "bg-indigo-50 text-indigo-600 ring-indigo-200/70";
          const typeLabel = note.resourceType || (note.referenceUrl ? "Reference" : "File");

          return (
            <motion.article
              key={note._id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: Math.min(idx * 0.04, 0.2) }}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md sm:p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1 ${iconTone}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate text-[10.5px] font-extrabold uppercase tracking-wider text-indigo-600">
                        {note.module || "General"}
                      </span>
                      <h3 className="mt-0.5 truncate text-sm font-extrabold text-slate-900 sm:text-base">{note.title}</h3>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10.5px] font-bold text-slate-600">
                    {typeLabel}
                  </span>
                </div>

                {note.description && (
                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-600">{note.description}</p>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl bg-slate-50/80 px-3 py-2 text-[11px] font-medium text-slate-500 ring-1 ring-slate-100">
                  <span className="truncate font-semibold text-slate-700">
                    {note.file?.originalName || note.referenceUrl || "Study resource"}
                  </span>
                  {note.file?.size ? <span>· {formatSize(note.file.size)}</span> : null}
                  {note.uploadedBy ? <span>· {note.uploadedBy}</span> : null}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 pt-1">
                {note.file && (
                  <button
                    type="button"
                    onClick={() => onDownload(note)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-600 active:scale-[0.98]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                )}
                {note.referenceUrl && (
                  <button
                    type="button"
                    onClick={() => window.open(note.referenceUrl, "_blank", "noopener,noreferrer")}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 active:scale-[0.98]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {isVideo ? "Open video" : "Open link"}
                  </button>
                )}
              </div>
            </motion.article>
          );
        })}

        {!notes.length && (
          <div className="col-span-full flex min-h-[220px] flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <NotebookPen className="h-6 w-6" />
            </span>
            <h3 className="mt-1 text-sm font-extrabold text-slate-900">No notes uploaded yet</h3>
            <p className="max-w-sm text-xs text-slate-500">
              Your faculty notes, PDFs, and class files will appear here once uploaded.
            </p>
          </div>
        )}

        {notes.length > 0 && !filteredNotes.length && (
          <div className="col-span-full flex min-h-[160px] flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-center">
            <Search className="h-6 w-6 text-slate-300" />
            <p className="text-xs font-semibold text-slate-500">No study notes match your search or filter</p>
          </div>
        )}
      </div>
    </div>
  );
}
