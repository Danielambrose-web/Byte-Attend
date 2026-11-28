"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, ChevronRight, Radio, TrendingUp, UserCheck, Users } from "lucide-react";
import { HOD_COURSES, HOD_LECTURERS, HOD_PROFILE } from "@/lib/hod-data";

export default function HodDashboardPage() {
  const avg = Math.round(HOD_COURSES.reduce((sum, course) => sum + course.attendanceRate, 0) / HOD_COURSES.length);
  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="text-sm font-semibold text-[#2563EB]">Welcome back</p><h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">{HOD_PROFILE.name}</h1><p className="mt-1 text-sm text-[#667085]">Department of {HOD_PROFILE.department} · Semester overview</p></div>
          <Link href="/hod/reports" className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)]"><TrendingUp className="size-4" />View reports</Link>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Lecturers", value: "5", subtext: "4 active · 1 on leave", icon: Users, tone: "bg-[#EEF4FF] text-[#2563EB]" },
            { label: "Courses", value: "12", subtext: "This semester", icon: BookOpen, tone: "bg-[#F1EEFF] text-[#7C3AED]" },
            { label: "Students", value: "860", subtext: "Enrolled in department", icon: GraduationIcon, tone: "bg-[#FFF2E8] text-[#D97725]" },
            { label: "Avg attendance", value: `${avg}%`, subtext: "+3.2% from last month", icon: UserCheck, tone: "bg-[#EAF8F1] text-[#16885A]" },
          ].map((stat) => {
            const Icon = stat.icon;
            return <article key={stat.label} className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)]"><div className="flex items-center justify-between"><p className="text-sm font-medium text-[#667085]">{stat.label}</p><div className={`flex size-9 items-center justify-center rounded-lg ${stat.tone}`}><Icon className="size-[18px]" /></div></div><p className="mt-4 text-[28px] font-bold tracking-tight">{stat.value}</p><p className="mt-1 text-xs font-medium text-[#98A2B3]">{stat.subtext}</p></article>;
          })}
        </section>

        <section className="mt-7">
          <div className="mb-4 flex items-center justify-between"><div><h2 className="text-lg font-bold">Department courses</h2><p className="mt-1 text-sm text-[#667085]">Course attendance and assigned lecturers</p></div><Link href="/hod/courses" className="hidden items-center gap-1 text-sm font-semibold text-[#2563EB] sm:flex">View all <ArrowRight className="size-4" /></Link></div>
          <div className="grid gap-4 md:grid-cols-2">
            {HOD_COURSES.slice(0, 4).map((course) => (
              <article key={course.id} className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
                <div className="flex items-start justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">{course.code} · {course.level}</p><h3 className="mt-1.5 text-base font-bold">{course.title}</h3><p className="mt-1 text-xs text-[#667085]">{course.lecturer} · {course.students} students</p></div><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${course.attendanceRate >= 85 ? "bg-[#EAF8F1] text-[#16885A]" : "bg-[#FFF2E8] text-[#C56A1A]"}`}>{course.attendanceRate}%</span></div>
                <div className="mt-5 flex items-center justify-between border-t border-[#EDF0F5] pt-4"><span className="text-xs text-[#667085]">{course.sessions} sessions</span><Link href="/hod/courses" className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB]">View course <ChevronRight className="size-4" /></Link></div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-7 overflow-hidden rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
          <div className="flex items-center justify-between border-b border-[#EDF0F5] px-5 py-4"><div><h2 className="text-base font-bold">Lecturer overview</h2><p className="mt-0.5 text-xs text-[#667085]">Department teaching staff</p></div><Link href="/hod/lecturers" className="text-xs font-semibold text-[#2563EB]">View all</Link></div>
          {HOD_LECTURERS.slice(0, 4).map((lecturer, index) => (
            <div key={lecturer.id} className={`flex items-center justify-between gap-4 px-5 py-4 ${index !== 3 ? "border-b border-[#EDF0F5]" : ""}`}><div className="flex items-center gap-3"><div className="flex size-10 items-center justify-center rounded-full bg-[#EEF4FF] text-xs font-bold text-[#2563EB]">{lecturer.initials}</div><div><p className="text-sm font-semibold">{lecturer.name}</p><p className="text-xs text-[#667085]">{lecturer.courses} courses · {lecturer.students} students</p></div></div><div className="text-right"><p className="text-sm font-bold">{lecturer.attendanceRate}%</p><p className="text-[11px] text-[#98A2B3]">attendance</p></div></div>
          ))}
        </section>
      </div>
    </main>
  );
}

function GraduationIcon({ className }: { className?: string }) {
  return <UserCheck className={className} />;
}
