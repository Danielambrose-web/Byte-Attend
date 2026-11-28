"use client";

import Link from "next/link";
import { useState } from "react";
import { CalendarDays, CheckCircle2, Clock3, MapPin } from "lucide-react";

const sessions = [
  {
    id: "csc301-live",
    code: "CSC 301",
    title: "Data Structures & Algorithms",
    location: "Lecture Theatre 2",
    time: "10:00 AM",
    ends: "11:30 AM",
    status: "Live",
  },
  {
    id: "csc322-live",
    code: "CSC 322",
    title: "Computer Networks",
    location: "Lab Complex 4",
    time: "1:00 PM",
    ends: "2:30 PM",
    status: "Starting soon",
  },
];

export default function StudentSessionsPage() {
  const [checkedIn, setCheckedIn] = useState<string[]>([]);

  const checkIn = (id: string) => {
    setCheckedIn((current) => (current.includes(id) ? current : [...current, id]));
  };

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-7">
          <p className="text-sm font-semibold text-[#2563EB]">Live attendance</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">Active sessions</h1>
          <p className="mt-1 text-sm text-[#667085]">Check in to classes that are currently open.</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {sessions.map((session) => {
            const isCheckedIn = checkedIn.includes(session.id);
            return (
              <article key={session.id} className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2563EB]">
                    <CalendarDays className="size-5" />
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                    session.status === "Live"
                      ? "bg-[#EAF8F1] text-[#16885A]"
                      : "bg-[#FFF2E8] text-[#C56A1A]"
                  }`}>
                    {session.status}
                  </span>
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">{session.code}</p>
                <h2 className="mt-2 text-lg font-bold">{session.title}</h2>

                <div className="mt-5 space-y-2 text-sm text-[#667085]">
                  <p className="flex items-center gap-2">
                    <MapPin className="size-4 text-[#98A2B3]" />
                    {session.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock3 className="size-4 text-[#98A2B3]" />
                    {session.time} - {session.ends}
                  </p>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={`/sessions/${session.id}`}
                    className="flex h-11 items-center justify-center rounded-lg border border-[#D8DEE8] px-4 text-sm font-semibold text-[#344054] transition hover:bg-[#F7F8FA]"
                  >
                    View details
                  </Link>
                  <button
                    type="button"
                    onClick={() => checkIn(session.id)}
                    disabled={isCheckedIn}
                    className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] disabled:bg-[#16885A] disabled:shadow-none"
                  >
                    {isCheckedIn ? (
                      <>
                        <CheckCircle2 className="size-4" />
                        Checked in
                      </>
                    ) : (
                      "Check in"
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {sessions.length === 0 && (
          <div className="rounded-xl border border-[#E5EAF1] bg-white py-16 text-center">
            <CalendarDays className="mx-auto size-8 text-[#98A2B3]" />
            <p className="mt-3 font-semibold">No active sessions</p>
            <p className="mt-1 text-sm text-[#667085]">New sessions will appear here.</p>
          </div>
        )}
      </div>
    </main>
  );
}
