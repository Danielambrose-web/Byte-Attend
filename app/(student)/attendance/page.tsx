"use client";

import { useState } from "react";
import { ChevronDown, Download, Search } from "lucide-react";

const records = [
  { date: "Nov 27, 2026", code: "CSC 301", title: "Data Structures & Algorithms", status: "Present", time: "09:58 AM" },
  { date: "Nov 24, 2026", code: "CSC 322", title: "Computer Networks", status: "Present", time: "12:55 PM" },
  { date: "Nov 20, 2026", code: "CSC 315", title: "Database Systems", status: "Absent", time: "-" },
  { date: "Nov 18, 2026", code: "CSC 301", title: "Data Structures & Algorithms", status: "Present", time: "10:02 AM" },
  { date: "Nov 17, 2026", code: "CSC 322", title: "Computer Networks", status: "Present", time: "01:01 PM" },
  { date: "Nov 13, 2026", code: "CSC 315", title: "Database Systems", status: "Present", time: "03:02 PM" },
];

export default function StudentAttendancePage() {
  const [query, setQuery] = useState("");
  const [course, setCourse] = useState("All courses");

  const filtered = records.filter((record) => {
    const matchesQuery = `${record.code} ${record.title}`.toLowerCase().includes(query.toLowerCase());
    const matchesCourse = course === "All courses" || record.code === course;
    return matchesQuery && matchesCourse;
  });

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#2563EB]">Attendance record</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">My attendance</h1>
            <p className="mt-1 text-sm text-[#667085]">A complete history of your class attendance.</p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="flex h-11 items-center justify-center gap-2 rounded-lg border border-[#D8DEE8] bg-white px-4 text-sm font-semibold text-[#344054]"
          >
            <Download className="size-4" />
            Export
          </button>
        </div>

        <section className="mb-5 grid gap-3 rounded-xl border border-[#E5EAF1] bg-white p-4 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:grid-cols-[minmax(0,1fr)_180px]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#98A2B3]" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search courses..."
              className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white pl-10 pr-4 text-sm outline-none transition placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
            />
          </div>
          <div className="relative">
            <select
              value={course}
              onChange={(event) => setCourse(event.target.value)}
              className="h-11 w-full appearance-none rounded-lg border border-[#D8DEE8] bg-white px-4 pr-10 text-sm outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
            >
              <option>All courses</option>
              <option>CSC 301</option>
              <option>CSC 315</option>
              <option>CSC 322</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#667085]" />
          </div>
        </section>

        <section className="overflow-hidden rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
          <div className="hidden grid-cols-[130px_minmax(220px,1fr)_120px_100px] gap-4 border-b border-[#EDF0F5] bg-[#F9FAFB] px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#98A2B3] sm:grid">
            <span>Date</span>
            <span>Course</span>
            <span>Status</span>
            <span>Time</span>
          </div>

          {filtered.map((record, index) => (
            <article
              key={`${record.date}-${record.code}`}
              className={`grid gap-3 px-5 py-4 sm:grid-cols-[130px_minmax(220px,1fr)_120px_100px] sm:items-center sm:gap-4 ${
                index !== filtered.length - 1 ? "border-b border-[#EDF0F5]" : ""
              }`}
            >
              <p className="text-sm font-medium text-[#667085]">{record.date}</p>
              <div>
                <p className="text-xs font-bold text-[#2563EB]">{record.code}</p>
                <p className="mt-1 text-sm font-semibold">{record.title}</p>
              </div>
              <div>
                <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${
                  record.status === "Present"
                    ? "bg-[#EAF8F1] text-[#16885A]"
                    : "bg-[#FEECEC] text-[#C93636]"
                }`}>
                  {record.status}
                </span>
              </div>
              <p className="text-sm text-[#667085]">{record.time}</p>
            </article>
          ))}

          {filtered.length === 0 && (
            <div className="py-14 text-center">
              <p className="font-semibold">No records found</p>
              <p className="mt-1 text-sm text-[#667085]">Try a different search or course.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
