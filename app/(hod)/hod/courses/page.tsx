"use client";

import { useState } from "react";
import { BookOpen, ChevronDown, Search, Users } from "lucide-react";
import { HOD_COURSES } from "@/lib/hod-data";

const colorStyles = {
  blue: "bg-[#EEF4FF] text-[#2563EB]",
  purple: "bg-[#F1EEFF] text-[#7C3AED]",
  green: "bg-[#EAF8F1] text-[#16885A]",
  orange: "bg-[#FFF2E8] text-[#D97725]",
};

export default function HodCoursesPage() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("All");
  const visible = HOD_COURSES.filter((course) => {
    const matchesQuery = `${course.code} ${course.title} ${course.lecturer}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (level === "All" || course.level === level);
  });
  const levels = ["All", ...Array.from(new Set(HOD_COURSES.map((course) => course.level)))];
  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-7"><p className="text-sm font-semibold text-[#2563EB]">Academic courses</p><h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">Department Courses</h1><p className="mt-1 text-sm text-[#667085]">Review course assignments, enrollment, and attendance performance.</p></div>
        <section className="mb-5 grid gap-3 rounded-xl border border-[#E5EAF1] bg-white p-4 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:grid-cols-[minmax(0,1fr)_180px]"><div className="relative"><Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#98A2B3]" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search course or lecturer..." className="h-11 w-full rounded-lg border border-[#D8DEE8] pl-10 pr-4 text-sm outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10" /></div><div className="relative"><select value={level} onChange={(e) => setLevel(e.target.value)} className="h-11 w-full appearance-none rounded-lg border border-[#D8DEE8] px-4 pr-10 text-sm outline-none">{levels.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2" /></div></section>
        <section className="grid gap-4 md:grid-cols-2">
          {visible.map((course) => (
            <article key={course.id} className="overflow-hidden rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
              <div className="h-1.5 bg-[#EDF0F5]"><div className={course.attendanceRate >= 85 ? "h-full bg-[#16885A]" : "h-full bg-[#E98532]"} style={{ width: `${course.attendanceRate}%` }} /></div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-4"><div className="flex items-start gap-3.5"><div className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${colorStyles[course.color]}`}><BookOpen className="size-5" /></div><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">{course.code} · {course.level}</p><h2 className="mt-1 text-base font-bold">{course.title}</h2><p className="mt-1 text-xs text-[#667085]">{course.lecturer}</p></div></div><span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold ${course.attendanceRate >= 85 ? "bg-[#EAF8F1] text-[#16885A]" : "bg-[#FFF2E8] text-[#C56A1A]"}`}>{course.attendanceRate}%</span></div>
                <div className="mt-5 grid grid-cols-3 border-t border-[#EDF0F5] pt-4 text-center"><div><p className="text-lg font-bold">{course.students}</p><p className="text-[11px] text-[#98A2B3]">Students</p></div><div className="border-x border-[#EDF0F5]"><p className="text-lg font-bold">{course.sessions}</p><p className="text-[11px] text-[#98A2B3]">Sessions</p></div><div><p className="text-lg font-bold">{course.trend > 0 ? "+" : ""}{course.trend}%</p><p className="text-[11px] text-[#98A2B3]">Trend</p></div></div>
              </div>
            </article>
          ))}
        </section>
        {visible.length === 0 && <div className="rounded-xl border border-[#E5EAF1] bg-white py-16 text-center"><Users className="mx-auto size-8 text-[#98A2B3]" /><p className="mt-3 font-semibold">No courses found</p></div>}
      </div>
    </main>
  );
}
