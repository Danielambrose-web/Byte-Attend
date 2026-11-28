"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDownRight,
  BookOpen,
  Download,
  Plus,
  Search,
  Users,
} from "lucide-react";
import {
  COURSE_STUDENT_STATS,
  INITIAL_COURSES,
  getAttendanceBadgeClasses,
  useStoredSessions,
} from "@/lib/lecturer-data";

const HISTORICAL_COURSE_SESSIONS: Record<
  string,
  { id: string; date: string; title: string; present: number; absent: number }[]
> = {
  cs301: [
    { id: "sess-cs301-oct18", date: "Oct 18, 2026", title: "REST APIs & Server Actions", present: 34, absent: 4 },
    { id: "sess-cs301-oct11", date: "Oct 11, 2026", title: "React State & Hooks", present: 33, absent: 5 },
    { id: "sess-cs301-oct04", date: "Oct 04, 2026", title: "TypeScript Foundations", present: 32, absent: 6 },
    { id: "hist-cs301-sep27", date: "Sep 27, 2026", title: "Responsive UI Grid Systems", present: 35, absent: 3 },
    { id: "hist-cs301-sep20", date: "Sep 20, 2026", title: "HTML Semantics & Accessibility", present: 30, absent: 8 },
  ],
  cs201: [
    { id: "sess-cs201-sep20", date: "Sep 20, 2026", title: "SQL Joins & Indexing", present: 24, absent: 6 },
    { id: "hist-cs201-sep13", date: "Sep 13, 2026", title: "Relational Schema Design", present: 22, absent: 8 },
    { id: "hist-cs201-sep06", date: "Sep 06, 2026", title: "Entity-Relationship Modeling", present: 23, absent: 7 },
  ],
  is101: [
    { id: "sess-is101-sep27", date: "Sep 27, 2026", title: "Enterprise Systems Overview", present: 41, absent: 3 },
    { id: "hist-is101-sep18", date: "Sep 18, 2026", title: "Digital Infrastructure", present: 40, absent: 4 },
  ],
  cs401: [
    { id: "hist-cs401-oct10", date: "Oct 10, 2026", title: "Subnetting & CIDR", present: 28, absent: 4 },
    { id: "hist-cs401-oct03", date: "Oct 03, 2026", title: "OSI Layer Breakdown", present: 29, absent: 3 },
  ],
};

function CourseStatisticsContent() {
  const params = useParams<{ id: string }>();
  const courseId = typeof params?.id === "string" ? params.id : "cs301";
  const course = INITIAL_COURSES.find((c) => c.id === courseId) ?? INITIAL_COURSES[0];

  const [tab, setTab] = useState<"sessions" | "students">("sessions");
  const [query, setQuery] = useState("");
  const sessions = useStoredSessions();

  const courseSessions = sessions.filter((s) => s.courseId === course.id);
  const historicalRows = HISTORICAL_COURSE_SESSIONS[course.id] ?? [];

  const mergedSessionRows = [
    ...courseSessions
      .filter((s) => !historicalRows.some((h) => h.id === s.id))
      .map((s) => ({
        id: s.id,
        date: s.dateLabel,
        title: s.classTitle,
        present: s.checkedInCount,
        absent: Math.max(0, s.enrolledCount - s.checkedInCount),
        isLinked: true,
        status: s.status,
      })),
    ...historicalRows.map((h) => ({
      ...h,
      isLinked: courseSessions.some((s) => s.id === h.id),
      status: "closed" as const,
    })),
  ];

  const studentStats = COURSE_STUDENT_STATS[course.id] ?? [];
  const filteredStudents = studentStats.filter((student) =>
    `${student.name} ${student.matricNo}`.toLowerCase().includes(query.toLowerCase())
  );

  const avgPresent = mergedSessionRows.length
    ? Math.round(
        mergedSessionRows.reduce((acc, row) => acc + row.present, 0) / mergedSessionRows.length
      )
    : 0;

  const ringRadius = 42;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - course.attendanceRate / 100);
  const ringStroke =
    course.attendanceRate >= 80
      ? "#16885A"
      : course.attendanceRate >= 65
        ? "#D97725"
        : "#DC2626";

  const handleExportCsv = () => {
    const header =
      tab === "sessions"
        ? "Date,Class Title,Present,Absent,Rate\n"
        : "Student Name,Matric No,Attended,Total Sessions,Rate\n";

    const lines =
      tab === "sessions"
        ? mergedSessionRows
            .map((row) => {
              const total = row.present + row.absent;
              const pct = total ? Math.round((row.present / total) * 100) : 0;
              return `"${row.date}","${row.title}",${row.present},${row.absent},${pct}%`;
            })
            .join("\n")
        : filteredStudents
            .map((st) => {
              const pct = st.totalSessions
                ? Math.round((st.attended / st.totalSessions) * 100)
                : 0;
              return `"${st.name}","${st.matricNo}",${st.attended},${st.totalSessions},${pct}%`;
            })
            .join("\n");

    const blob = new Blob([header + lines], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${course.code.toLowerCase()}-${tab}-statistics.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <Link
          href="/lecturer/dashboard"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#667085] transition hover:text-[#172033]"
        >
          <ArrowLeft className="size-4" />
          Back to dashboard
        </Link>

        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-4">
            <div
              className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${course.iconBg} ${course.iconColor}`}
            >
              <BookOpen className="size-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                Course statistics · {course.level}
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">
                {course.code} – {course.title}
              </h1>
              <p className="mt-1 flex items-center gap-3 text-sm text-[#667085]">
                <span>{course.department}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Users className="size-4 text-[#98A2B3]" />
                  {course.enrolledCount} enrolled students
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleExportCsv}
              className="flex h-11 items-center justify-center gap-2 rounded-lg border border-[#D8DEE8] bg-white px-4 text-sm font-semibold text-[#344054] transition hover:bg-[#F7F8FA]"
            >
              <Download className="size-4" />
              Export CSV
            </button>
            <Link
              href={`/lecturer/sessions/new?courseId=${course.id}`}
              className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] transition hover:bg-[#1D4ED8]"
            >
              <Plus className="size-4" />
              Start Session
            </Link>
          </div>
        </div>

        <section className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:p-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <div className="relative flex size-24 shrink-0 items-center justify-center">
                <svg className="size-24 -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r={ringRadius}
                    fill="none"
                    stroke="#EDF0F5"
                    strokeWidth="9"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={ringRadius}
                    fill="none"
                    stroke={ringStroke}
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                </svg>
                <span className="absolute text-xl font-bold text-[#172033]">
                  {course.attendanceRate}%
                </span>
              </div>

              <div>
                <h2 className="text-base font-bold text-[#172033]">Overall Attendance Rate</h2>
                <p className="mt-1 text-sm text-[#667085]">
                  Avg {avgPresent} of {course.enrolledCount} students across {course.sessionsCount} sessions
                </p>
                <div className="mt-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold bg-[#EAF8F1] text-[#16885A]">
                  {course.trendDelta >= 0 ? (
                    <ArrowUpRight className="size-3.5" />
                  ) : (
                    <ArrowDownRight className="size-3.5 text-[#DC2626]" />
                  )}
                  <span className={course.trendDelta >= 0 ? "text-[#16885A]" : "text-[#DC2626]"}>
                    {course.trendDelta >= 0 ? `+${course.trendDelta}%` : `${course.trendDelta}%`} from last period
                  </span>
                </div>
              </div>
            </div>

            <div className="inline-flex rounded-xl border border-[#E5EAF1] bg-[#F5F7FA] p-1">
              <button
                type="button"
                onClick={() => setTab("sessions")}
                className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${
                  tab === "sessions"
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "text-[#667085] hover:text-[#172033]"
                }`}
              >
                Sessions ({mergedSessionRows.length})
              </button>
              <button
                type="button"
                onClick={() => setTab("students")}
                className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${
                  tab === "students"
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "text-[#667085] hover:text-[#172033]"
                }`}
              >
                Students ({studentStats.length})
              </button>
            </div>
          </div>
        </section>

        {tab === "sessions" ? (
          <section className="mt-5 overflow-hidden rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
            <div className="hidden grid-cols-[140px_minmax(220px,1fr)_100px_100px_90px] gap-4 border-b border-[#EDF0F5] bg-[#F9FAFB] px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#98A2B3] sm:grid">
              <span>Date</span>
              <span>Class</span>
              <span>Present</span>
              <span>Absent</span>
              <span className="text-right">Rate</span>
            </div>

            {mergedSessionRows.map((row, index) => {
              const total = row.present + row.absent;
              const pct = total ? Math.round((row.present / total) * 100) : 0;
              return (
                <div
                  key={row.id}
                  className={`grid gap-3 px-5 py-4 sm:grid-cols-[140px_minmax(220px,1fr)_100px_100px_90px] sm:items-center sm:gap-4 ${
                    index !== mergedSessionRows.length - 1 ? "border-b border-[#EDF0F5]" : ""
                  }`}
                >
                  <p className="text-sm font-medium text-[#667085]">{row.date}</p>
                  <div className="flex items-center gap-2">
                    {row.isLinked ? (
                      <Link
                        href={`/lecturer/sessions/${row.id}`}
                        className="text-sm font-semibold text-[#172033] transition hover:text-[#2563EB]"
                      >
                        {row.title}
                      </Link>
                    ) : (
                      <p className="text-sm font-semibold text-[#172033]">{row.title}</p>
                    )}
                    {row.status === "open" && (
                      <span className="rounded-full bg-[#EAF8F1] px-2 py-0.5 text-[11px] font-bold text-[#16885A]">
                        Live
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-[#172033]">
                    <span className="mr-1.5 text-xs font-normal text-[#98A2B3] sm:hidden">Present:</span>
                    {row.present}
                  </p>
                  <p className="text-sm font-semibold text-[#DC2626]">
                    <span className="mr-1.5 text-xs font-normal text-[#98A2B3] sm:hidden">Absent:</span>
                    {row.absent}
                  </p>
                  <div className="sm:text-right">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${getAttendanceBadgeClasses(
                        pct
                      )}`}
                    >
                      {pct}%
                    </span>
                  </div>
                </div>
              );
            })}
          </section>
        ) : (
          <section className="mt-5 space-y-4">
            <div className="rounded-xl border border-[#E5EAF1] bg-white p-4 shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#98A2B3]" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by student name or matric number..."
                  className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white pl-10 pr-4 text-sm outline-none transition placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
              <div className="hidden grid-cols-[minmax(220px,1fr)_140px_110px_110px_90px] gap-4 border-b border-[#EDF0F5] bg-[#F9FAFB] px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#98A2B3] sm:grid">
                <span>Student</span>
                <span>Matric No</span>
                <span>Attended</span>
                <span>Missed</span>
                <span className="text-right">Rate</span>
              </div>

              {filteredStudents.map((student, index) => {
                const missed = Math.max(0, student.totalSessions - student.attended);
                const pct = student.totalSessions
                  ? Math.round((student.attended / student.totalSessions) * 100)
                  : 0;
                return (
                  <div
                    key={student.id}
                    className={`grid gap-3 px-5 py-4 sm:grid-cols-[minmax(220px,1fr)_140px_110px_110px_90px] sm:items-center sm:gap-4 ${
                      index !== filteredStudents.length - 1 ? "border-b border-[#EDF0F5]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-xs font-bold text-[#2563EB]">
                        {student.initials}
                      </div>
                      <p className="text-sm font-semibold text-[#172033]">{student.name}</p>
                    </div>
                    <p className="text-sm text-[#667085]">{student.matricNo}</p>
                    <p className="text-sm font-semibold text-[#172033]">
                      {student.attended}/{student.totalSessions}
                    </p>
                    <p className="text-sm font-semibold text-[#DC2626]">{missed}</p>
                    <div className="sm:text-right">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${getAttendanceBadgeClasses(
                          pct
                        )}`}
                      >
                        {pct}%
                      </span>
                    </div>
                  </div>
                );
              })}

              {filteredStudents.length === 0 && (
                <div className="py-12 text-center">
                  <p className="font-semibold">No students matched your search</p>
                  <p className="mt-1 text-sm text-[#667085]">Try another name or matric number.</p>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default function CourseStatisticsPage() {
  return (
    <Suspense
      fallback={
        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-[1120px] text-sm text-[#667085]">
            Loading course statistics...
          </div>
        </main>
      }
    >
      <CourseStatisticsContent />
    </Suspense>
  );
}
