"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Clock3,
  Plus,
  Radio,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  INITIAL_COURSES,
  INITIAL_SESSIONS,
  LECTURER_PROFILE,
  LecturerSession,
  getAttendanceBadgeClasses,
  loadStoredSessions,
} from "@/lib/lecturer-data";

export default function LecturerDashboardPage() {
  const [sessions, setSessions] = useState<LecturerSession[]>(INITIAL_SESSIONS);

  useEffect(() => {
    setSessions(loadStoredSessions());
  }, []);

  const openSessionsCount = sessions.filter((s) => s.status === "open").length;
  const totalSessionsCount = INITIAL_COURSES.reduce((acc, c) => acc + c.sessionsCount, 0);
  const avgAttendance = Math.round(
    INITIAL_COURSES.reduce((acc, c) => acc + c.attendanceRate, 0) / INITIAL_COURSES.length
  );

  const recentSessions = sessions.slice(0, 4);

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#2563EB]">Welcome back</p>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">
                {LECTURER_PROFILE.name}
              </h1>
              <span className="rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-bold text-[#2563EB]">
                {LECTURER_PROFILE.role}
              </span>
            </div>
            <p className="mt-1 text-sm text-[#667085]">
              Manage your classes, open live check-ins, and review course attendance.
            </p>
          </div>

          <Link
            href="/lecturer/sessions/new"
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] transition hover:bg-[#1D4ED8]"
          >
            <Plus className="size-4" />
            Start Session
          </Link>
        </div>

        <section className="grid gap-4 sm:grid-cols-3">
          {[
            {
              label: "Assigned courses",
              value: String(INITIAL_COURSES.length),
              subtext: "This semester",
              icon: BookOpen,
              tone: "bg-[#EEF4FF] text-[#2563EB]",
            },
            {
              label: "Total sessions",
              value: String(totalSessionsCount),
              subtext: `${openSessionsCount} active right now`,
              icon: CalendarDays,
              tone: "bg-[#F1EEFF] text-[#7C3AED]",
            },
            {
              label: "Avg attendance",
              value: `${avgAttendance}%`,
              subtext: "Across all courses",
              icon: TrendingUp,
              tone: "bg-[#EAF8F1] text-[#16885A]",
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <article
                key={stat.label}
                className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-[#667085]">{stat.label}</p>
                  <div className={`flex size-9 items-center justify-center rounded-lg ${stat.tone}`}>
                    <Icon className="size-[18px]" />
                  </div>
                </div>
                <p className="mt-4 text-[28px] font-bold tracking-tight">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-[#98A2B3]">{stat.subtext}</p>
              </article>
            );
          })}
        </section>

        <section className="mt-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">Your courses</h2>
              <p className="mt-1 text-sm text-[#667085]">
                Select a course to view attendance statistics and student records.
              </p>
            </div>
            <Link
              href="/lecturer/schedule"
              className="hidden items-center gap-1 text-sm font-semibold text-[#2563EB] transition hover:text-[#1D4ED8] sm:flex"
            >
              Class schedule <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {INITIAL_COURSES.map((course) => (
              <article
                key={course.id}
                className="overflow-hidden rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)] transition hover:border-[#CFD8E6]"
              >
                <div className="h-1.5 bg-[#EDF0F5]">
                  <div
                    className={`h-full ${course.accentColor}`}
                    style={{ width: `${course.attendanceRate}%` }}
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${course.iconBg} ${course.iconColor}`}
                      >
                        <BookOpen className="size-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                          {course.code} · {course.level}
                        </p>
                        <h3 className="mt-1 text-base font-bold">{course.title}</h3>
                        <p className="mt-1 flex items-center gap-3 text-xs text-[#98A2B3]">
                          <span className="inline-flex items-center gap-1">
                            <Users className="size-3.5" />
                            {course.enrolledCount} enrolled
                          </span>
                          <span>{course.sessionsCount} sessions</span>
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${getAttendanceBadgeClasses(
                        course.attendanceRate
                      )}`}
                    >
                      {course.attendanceRate}%
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#EDF0F5] pt-4">
                    <Link
                      href={`/lecturer/sessions/new?courseId=${course.id}`}
                      className="text-xs font-semibold text-[#667085] transition hover:text-[#2563EB]"
                    >
                      + Start session
                    </Link>
                    <Link
                      href={`/lecturer/courses/${course.id}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] transition hover:text-[#1D4ED8]"
                    >
                      View statistics
                      <ChevronRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">Recent sessions</h2>
              <p className="mt-1 text-sm text-[#667085]">
                Live check-ins and recently completed classes
              </p>
            </div>
            <Link
              href="/lecturer/sessions"
              className="flex items-center gap-1 text-sm font-semibold text-[#2563EB] transition hover:text-[#1D4ED8]"
            >
              View all <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
            {recentSessions.map((session, index) => {
              const rate = session.enrolledCount
                ? Math.round((session.checkedInCount / session.enrolledCount) * 100)
                : 0;
              return (
                <Link
                  key={session.id}
                  href={`/lecturer/sessions/${session.id}`}
                  className={`flex flex-col gap-3 px-5 py-4 transition hover:bg-[#F9FAFB] sm:flex-row sm:items-center sm:justify-between ${
                    index !== recentSessions.length - 1 ? "border-b border-[#EDF0F5]" : ""
                  }`}
                >
                  <div className="flex items-start gap-3.5 sm:items-center">
                    <div
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                        session.status === "open"
                          ? "bg-[#EAF8F1] text-[#16885A]"
                          : "bg-[#F2F4F7] text-[#667085]"
                      }`}
                    >
                      {session.status === "open" ? (
                        <Radio className="size-[18px]" />
                      ) : (
                        <Clock3 className="size-[18px]" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#172033]">
                        {session.courseCode} – {session.courseTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-[#667085]">
                        {session.classTitle} · {session.dateLabel} · {session.timeLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${
                        session.status === "open"
                          ? "bg-[#EAF8F1] text-[#16885A]"
                          : "bg-[#F2F4F7] text-[#526176]"
                      }`}
                    >
                      {session.status === "open" && (
                        <span className="size-1.5 rounded-full bg-[#16885A]" />
                      )}
                      {session.status === "open" ? "Open" : "Closed"}
                    </span>

                    <div className="text-right">
                      <p className="text-sm font-bold text-[#172033]">
                        {session.checkedInCount}/{session.enrolledCount}
                      </p>
                      <p className="text-[11px] font-medium text-[#98A2B3]">{rate}% present</p>
                    </div>

                    <ChevronRight className="size-4 text-[#98A2B3]" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
