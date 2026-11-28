"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  MapPin,
  RefreshCw,
  Search,
  Square,
  Users,
} from "lucide-react";
import {
  CheckedInStudent,
  formatDuration,
  saveStoredSessions,
  useStoredSessions,
} from "@/lib/lecturer-data";

const EXTRA_SIMULATED_CHECKINS: CheckedInStudent[] = [
  { id: "sim-1", name: "Ekpo, Samuel", initials: "ES", matricNo: "CS/22/1108", checkedInAt: "10:24 AM", distanceMeters: 19 },
  { id: "sim-2", name: "Akpabio, Iniobong", initials: "AI", matricNo: "IS/22/1061", checkedInAt: "10:25 AM", distanceMeters: 26 },
  { id: "sim-3", name: "Oluwaseun, Grace", initials: "OG", matricNo: "CS/22/1077", checkedInAt: "10:26 AM", distanceMeters: 15 },
];

function LecturerSessionDetailContent() {
  const params = useParams<{ id: string }>();
  const sessions = useStoredSessions();
  const sessionId = typeof params?.id === "string" ? params.id : sessions[0].id;

  const [countdown, setCountdown] = useState(10);
  const [extraSeconds, setExtraSeconds] = useState(0);
  const [query, setQuery] = useState("");
  const [confirmClose, setConfirmClose] = useState(false);

  const session = sessions.find((s) => s.id === sessionId) ?? sessions[0];
  const isOpen = session?.status === "open";
  const elapsed = (session?.elapsedSeconds ?? 0) + extraSeconds;

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setInterval(() => {
      setExtraSeconds((prev) => prev + 1);
      setCountdown((prev) => {
        if (prev <= 1) {
          return 10;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isOpen]);

  const handleManualRefresh = () => {
    setCountdown(10);
    if (!isOpen) return;

    const nextExtra = EXTRA_SIMULATED_CHECKINS.find(
      (candidate) => !session.records.some((r) => r.id === candidate.id)
    );
    if (!nextExtra) return;

    const updated = sessions.map((s) =>
      s.id === session.id
        ? {
            ...s,
            checkedInCount: s.checkedInCount + 1,
            records: [nextExtra, ...s.records],
          }
        : s
    );
    saveStoredSessions(updated);
  };

  const handleCloseSession = () => {
    const updated = sessions.map((s) =>
      s.id === session.id ? { ...s, status: "closed" as const, elapsedSeconds: elapsed } : s
    );
    saveStoredSessions(updated);
    setExtraSeconds(0);
    setConfirmClose(false);
  };

  const handleExportCsv = () => {
    const header = "Name,Matric No,Checked In At,Distance (m)\n";
    const rows = session.records
      .map((r) => `"${r.name}","${r.matricNo}","${r.checkedInAt}",${r.distanceMeters}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${session.courseCode.toLowerCase()}-attendance-${session.id}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const filteredRecords = session.records.filter((record) =>
    `${record.name} ${record.matricNo}`.toLowerCase().includes(query.toLowerCase())
  );

  const percentage = session.enrolledCount
    ? Math.round((session.checkedInCount / session.enrolledCount) * 100)
    : 0;

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <Link
          href="/lecturer/sessions"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#667085] transition hover:text-[#172033]"
        >
          <ArrowLeft className="size-4" />
          Back to sessions
        </Link>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">
              {session.courseCode} · {session.dateLabel}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">
              {session.courseCode} – {session.courseTitle}
            </h1>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#667085]">
              <span>{session.classTitle}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5 text-[#98A2B3]" />
                {session.location} ({session.radiusMeters}m geofence)
              </span>
            </p>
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
            {isOpen && !confirmClose && (
              <button
                type="button"
                onClick={() => setConfirmClose(true)}
                className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(220,38,38,0.18)] transition hover:bg-[#B91C1C]"
              >
                <Square className="size-3.5 fill-current" />
                Close Session
              </button>
            )}
          </div>
        </div>

        {confirmClose && isOpen && (
          <div className="mb-5 flex flex-col gap-3 rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold text-[#991B1B]">Close this attendance session?</p>
              <p className="mt-0.5 text-xs text-[#B91C1C]">
                Students will no longer be able to check in once the session is closed.
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmClose(false)}
                className="h-9 rounded-lg border border-[#D8DEE8] bg-white px-3.5 text-xs font-semibold text-[#344054]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCloseSession}
                className="h-9 rounded-lg bg-[#DC2626] px-4 text-xs font-semibold text-white hover:bg-[#B91C1C]"
              >
                Confirm Close
              </button>
            </div>
          </div>
        )}

        <section
          className={`rounded-xl border p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:p-6 ${
            isOpen
              ? "border-[#CBEBD9] bg-[#EAF8F1]"
              : "border-[#E5EAF1] bg-white"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.06em] ${
                isOpen
                  ? "bg-[#16885A] text-white"
                  : "bg-[#F2F4F7] text-[#526176]"
              }`}
            >
              {isOpen && <span className="size-2 animate-pulse rounded-full bg-white" />}
              {isOpen ? "Live Session" : "Session Closed"}
            </span>

            <span className="font-mono text-sm font-bold text-[#172033]">
              {formatDuration(elapsed)}
            </span>
          </div>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div
                className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${
                  isOpen
                    ? "bg-white text-[#16885A] shadow-sm"
                    : "bg-[#EEF4FF] text-[#2563EB]"
                }`}
              >
                {isOpen ? <Users className="size-7" /> : <CheckCircle2 className="size-7" />}
              </div>
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="text-3xl font-bold tracking-tight text-[#172033]">
                    {session.checkedInCount}
                  </span>
                  <span className="text-sm font-semibold text-[#344054]">
                    students checked in
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-[#526176]">
                  of {session.enrolledCount} enrolled ({percentage}%)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-medium text-[#526176]">
              <span>
                Venue: {session.venueLat}, {session.venueLng}
              </span>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
          <div className="flex flex-col gap-3 border-b border-[#EDF0F5] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-bold text-[#172033]">
                Checked-In Students ({session.records.length})
              </h2>
              <p className="mt-0.5 text-xs text-[#667085]">
                Verified inside the {session.radiusMeters}m venue geofence
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {isOpen && (
                <button
                  type="button"
                  onClick={handleManualRefresh}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-[#F9FAFB] px-3 py-1.5 text-xs font-semibold text-[#526176] transition hover:bg-[#EEF4FF] hover:text-[#2563EB]"
                >
                  <RefreshCw className="size-3.5" />
                  Auto-refresh in {countdown}s
                </button>
              )}

              <div className="relative w-full sm:w-56">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#98A2B3]" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter students..."
                  className="h-9 w-full rounded-lg border border-[#D8DEE8] bg-white pl-8 pr-3 text-xs outline-none transition placeholder:text-[#ADB5C2] focus:border-[#2563EB]"
                />
              </div>
            </div>
          </div>

          {filteredRecords.length > 0 ? (
            <div>
              {filteredRecords.map((student, index) => (
                <div
                  key={student.id}
                  className={`flex items-center justify-between gap-4 px-5 py-3.5 ${
                    index !== filteredRecords.length - 1 ? "border-b border-[#EDF0F5]" : ""
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-xs font-bold text-[#2563EB]">
                      {student.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#172033]">{student.name}</p>
                      <p className="text-xs text-[#667085]">
                        {student.matricNo} · {student.distanceMeters}m from venue
                      </p>
                    </div>
                  </div>
                  <p className="shrink-0 text-sm font-medium text-[#526176]">
                    {student.checkedInAt}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-14 text-center">
              <Users className="mx-auto size-8 text-[#98A2B3]" />
              <p className="mt-3 text-sm font-semibold text-[#172033]">
                {session.records.length === 0
                  ? "Waiting for student check-ins"
                  : "No matching students found"}
              </p>
              <p className="mt-1 text-xs text-[#667085]">
                {session.records.length === 0
                  ? "Checked-in students will appear here automatically every 10 seconds."
                  : "Try adjusting your search filter."}
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default function LecturerSessionDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-[1120px] text-sm text-[#667085]">
            Loading session details...
          </div>
        </main>
      }
    >
      <LecturerSessionDetailContent />
    </Suspense>
  );
}
