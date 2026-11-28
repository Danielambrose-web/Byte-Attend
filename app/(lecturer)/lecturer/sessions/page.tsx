"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Plus,
  Radio,
  Search,
  Users,
} from "lucide-react";
import { useStoredSessions } from "@/lib/lecturer-data";

export default function LecturerSessionsPage() {
  const sessions = useStoredSessions();
  const [tab, setTab] = useState<"active" | "past">("active");
  const [query, setQuery] = useState("");

  const activeSessions = sessions.filter((s) => s.status === "open");
  const pastSessions = sessions.filter((s) => s.status === "closed");

  const visibleSessions = (tab === "active" ? activeSessions : pastSessions).filter((session) =>
    `${session.courseCode} ${session.courseTitle} ${session.classTitle} ${session.location}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#2563EB]">Attendance control</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">Sessions</h1>
            <p className="mt-1 text-sm text-[#667085]">
              Monitor live attendance sessions and review past check-in records.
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

        <section className="mb-5 flex flex-col gap-3 rounded-xl border border-[#E5EAF1] bg-white p-4 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex rounded-xl border border-[#E5EAF1] bg-[#F5F7FA] p-1">
            <button
              type="button"
              onClick={() => setTab("active")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                tab === "active"
                  ? "bg-[#2563EB] text-white shadow-sm"
                  : "text-[#667085] hover:text-[#172033]"
              }`}
            >
              Active ({activeSessions.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("past")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                tab === "past"
                  ? "bg-[#2563EB] text-white shadow-sm"
                  : "text-[#667085] hover:text-[#172033]"
              }`}
            >
              Past ({pastSessions.length})
            </button>
          </div>

          <div className="relative sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#98A2B3]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sessions..."
              className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white pl-10 pr-4 text-sm outline-none transition placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
            />
          </div>
        </section>

        {visibleSessions.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {visibleSessions.map((session) => {
              const rate = session.enrolledCount
                ? Math.round((session.checkedInCount / session.enrolledCount) * 100)
                : 0;
              const isOpen = session.status === "open";

              return (
                <article
                  key={session.id}
                  className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)] transition hover:border-[#CFD8E6] sm:p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex size-11 items-center justify-center rounded-xl ${
                        isOpen ? "bg-[#EAF8F1] text-[#16885A]" : "bg-[#EEF4FF] text-[#2563EB]"
                      }`}
                    >
                      {isOpen ? (
                        <Radio className="size-5" />
                      ) : (
                        <CalendarDays className="size-5" />
                      )}
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${
                        isOpen
                          ? "bg-[#EAF8F1] text-[#16885A]"
                          : "bg-[#F2F4F7] text-[#526176]"
                      }`}
                    >
                      {isOpen && <span className="size-1.5 rounded-full bg-[#16885A]" />}
                      {isOpen ? "Open" : "Closed"}
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">
                    {session.courseCode}
                  </p>
                  <h2 className="mt-1.5 text-lg font-bold text-[#172033]">
                    {session.courseTitle}
                  </h2>
                  <p className="mt-0.5 text-sm text-[#667085]">{session.classTitle}</p>

                  <div className="mt-4 space-y-2 text-sm text-[#667085]">
                    <p className="flex items-center gap-2">
                      <Clock3 className="size-4 text-[#98A2B3]" />
                      {session.dateLabel} · {session.timeLabel}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="size-4 text-[#98A2B3]" />
                      {session.location} ({session.radiusMeters}m radius)
                    </p>
                    <p className="flex items-center gap-2">
                      <Users className="size-4 text-[#98A2B3]" />
                      <span className="font-semibold text-[#172033]">
                        {session.checkedInCount}/{session.enrolledCount}
                      </span>{" "}
                      checked in ({rate}%)
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#EDF0F5] pt-4">
                    <div className="h-2 w-32 overflow-hidden rounded-full bg-[#EDF0F5]">
                      <div
                        className={`h-full rounded-full ${
                          isOpen ? "bg-[#16885A]" : "bg-[#2563EB]"
                        }`}
                        style={{ width: `${Math.min(100, rate)}%` }}
                      />
                    </div>
                    <Link
                      href={`/lecturer/sessions/${session.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition hover:text-[#1D4ED8]"
                    >
                      {isOpen ? "Live view" : "View records"}
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-[#E5EAF1] bg-white py-16 text-center shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
            <CalendarDays className="mx-auto size-9 text-[#98A2B3]" />
            <p className="mt-3 font-semibold text-[#172033]">
              {tab === "active" ? "No active sessions" : "No past sessions"}
            </p>
            <p className="mt-1 text-sm text-[#667085]">
              {tab === "active"
                ? "Start a new session when you are ready for students to check in."
                : "Closed sessions will appear here after attendance ends."}
            </p>
            {tab === "active" && (
              <Link
                href="/lecturer/sessions/new"
                className="mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)]"
              >
                <Plus className="size-4" />
                Start Session
              </Link>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
