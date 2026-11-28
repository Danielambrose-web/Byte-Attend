import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, Clock3, TrendingUp } from "lucide-react";

const courses = [
  { code: "CSC 301", title: "Data Structures & Algorithms", lecturer: "Dr. Adewale", attendance: 92, present: 11, total: 12, color: "bg-[#2563EB]" },
  { code: "CSC 315", title: "Database Systems", lecturer: "Prof. K. Bello", attendance: 83, present: 10, total: 12, color: "bg-[#7C3AED]" },
  { code: "CSC 322", title: "Computer Networks", lecturer: "Dr. M. Yusuf", attendance: 75, present: 9, total: 12, color: "bg-[#E98532]" },
];

export default function StudentDashboard() {
  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-7">
          <p className="text-sm font-semibold text-[#2563EB]">Good morning</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">Olivia Anderson</h1>
          <p className="mt-1 text-sm text-[#667085]">Here is your attendance overview.</p>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Overall attendance", value: "84%", icon: TrendingUp, tone: "bg-[#EEF4FF] text-[#2563EB]" },
            { label: "Classes attended", value: "30", icon: CheckCircle2, tone: "bg-[#EAF8F1] text-[#16885A]" },
            { label: "Classes missed", value: "6", icon: Clock3, tone: "bg-[#FFF2E8] text-[#D97725]" },
            { label: "Active sessions", value: "2", icon: CalendarDays, tone: "bg-[#F1EEFF] text-[#7C3AED]" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <article key={stat.label} className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-[#667085]">{stat.label}</p>
                  <div className={`flex size-9 items-center justify-center rounded-lg ${stat.tone}`}>
                    <Icon className="size-[18px]" />
                  </div>
                </div>
                <p className="mt-4 text-[28px] font-bold tracking-tight">{stat.value}</p>
              </article>
            );
          })}
        </section>

        <section className="mt-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">Course attendance</h2>
              <p className="mt-1 text-sm text-[#667085]">Your progress this semester</p>
            </div>
            <Link href="/attendance" className="hidden items-center gap-1 text-sm font-semibold text-[#2563EB] sm:flex">
              View history <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {courses.map((course) => (
              <article key={course.code} className="overflow-hidden rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
                <div className="h-1.5 bg-[#EDF0F5]">
                  <div className={`h-full ${course.color}`} style={{ width: `${course.attendance}%` }} />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">{course.code}</p>
                      <h3 className="mt-2 text-base font-bold">{course.title}</h3>
                      <p className="mt-1 text-xs text-[#98A2B3]">{course.lecturer}</p>
                    </div>
                    <p className="text-xl font-bold">{course.attendance}%</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-[#EDF0F5] pt-4 text-sm">
                    <span className="text-[#667085]">Attended</span>
                    <span className="font-semibold">{course.present} of {course.total} classes</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-7 rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#16885A]">Happening now</p>
              <h2 className="mt-2 text-lg font-bold">Data Structures & Algorithms</h2>
              <p className="mt-1 text-sm text-[#667085]">Lecture Theatre 2 · Ends at 11:30 AM</p>
            </div>
            <Link href="/sessions/csc301-live" className="flex h-11 items-center justify-center rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)]">
              Check in now
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
