"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Download,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  getAdminRateBadge,
  useAdminDepartments,
  useAdminSettings,
} from "@/lib/admin-data";

export default function AdminReportsPage() {
  const departments = useAdminDepartments();
  const settings = useAdminSettings();

  const activeDepts = departments.filter((d) => d.attendanceRate > 0);
  const overallAvg = activeDepts.length
    ? Math.round(
        activeDepts.reduce((acc, d) => acc + d.attendanceRate, 0) / activeDepts.length
      )
    : 0;
  const totalCourses = departments.reduce((acc, d) => acc + d.coursesCount, 0);
  const totalStudents = departments.reduce((acc, d) => acc + d.studentsCount, 0);
  const meetingThreshold = activeDepts.filter(
    (d) => d.attendanceRate >= settings.attendanceThresholdPercent
  ).length;

  const facultySummaries = Array.from(new Set(departments.map((d) => d.faculty))).map(
    (faculty) => {
      const members = departments.filter((d) => d.faculty === faculty && d.attendanceRate > 0);
      const avg = members.length
        ? Math.round(members.reduce((acc, m) => acc + m.attendanceRate, 0) / members.length)
        : 0;
      const students = departments
        .filter((d) => d.faculty === faculty)
        .reduce((acc, m) => acc + m.studentsCount, 0);
      return { faculty, avg, students, count: members.length };
    }
  );

  const sortedDepartments = [...departments].sort(
    (a, b) => b.attendanceRate - a.attendanceRate
  );

  const handleExportSystemReport = () => {
    const header = "Department,Faculty,HOD,Courses,Lecturers,Students,Attendance Rate\n";
    const rows = sortedDepartments
      .map(
        (d) =>
          `"${d.name}","${d.faculty}","${d.hodName ?? "Unassigned"}",${d.coursesCount},${d.lecturersCount},${d.studentsCount},${d.attendanceRate}%`
      )
      .join("\n");

    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "byteattend-system-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <Link
          href="/admin/dashboard"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#667085] transition hover:text-[#172033]"
        >
          <ArrowLeft className="size-4" />
          Back to system overview
        </Link>

        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#2563EB]">Institution analytics</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">
              System Reports
            </h1>
            <p className="mt-1 text-sm text-[#667085]">
              Institution-wide attendance benchmarks across faculties and departments.
            </p>
          </div>

          <button
            type="button"
            onClick={handleExportSystemReport}
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] transition hover:bg-[#1D4ED8]"
          >
            <Download className="size-4" />
            Export System Report
          </button>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Institution attendance",
              value: `${overallAvg}%`,
              icon: TrendingUp,
              tone: "bg-[#EAF8F1] text-[#16885A]",
            },
            {
              label: "Above threshold",
              value: `${meetingThreshold}/${activeDepts.length}`,
              icon: CheckCircle2,
              tone: "bg-[#EEF4FF] text-[#2563EB]",
            },
            {
              label: "Total courses",
              value: String(totalCourses),
              icon: Building2,
              tone: "bg-[#F1EEFF] text-[#7C3AED]",
            },
            {
              label: "Tracked students",
              value: totalStudents.toLocaleString(),
              icon: Users,
              tone: "bg-[#FFF2E8] text-[#D97725]",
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
                <p className="mt-4 text-[28px] font-bold tracking-tight text-[#172033]">
                  {stat.value}
                </p>
              </article>
            );
          })}
        </section>

        <section className="mt-7 rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:p-6">
          <h2 className="text-base font-bold text-[#172033]">Faculty Attendance Summary</h2>
          <p className="mt-1 text-xs text-[#667085]">
            Minimum policy threshold: {settings.attendanceThresholdPercent}%
          </p>

          <div className="mt-5 space-y-4">
            {facultySummaries.map((item) => (
              <div key={item.faculty}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#172033]">
                    Faculty of {item.faculty}{" "}
                    <span className="font-normal text-[#667085]">
                      ({item.students.toLocaleString()} students)
                    </span>
                  </span>
                  <span className="font-bold text-[#172033]">{item.avg}%</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[#EDF0F5]">
                  <div
                    className="h-full rounded-full bg-[#2563EB]"
                    style={{ width: `${item.avg}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-7 overflow-hidden rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
          <div className="border-b border-[#EDF0F5] px-5 py-4">
            <h2 className="text-base font-bold text-[#172033]">Department Performance</h2>
          </div>

          <div className="hidden grid-cols-[minmax(180px,1.2fr)_120px_minmax(150px,1fr)_90px_90px_100px] gap-4 border-b border-[#EDF0F5] bg-[#F9FAFB] px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#98A2B3] md:grid">
            <span>Department</span>
            <span>Faculty</span>
            <span>HOD</span>
            <span className="text-center">Courses</span>
            <span className="text-right">Students</span>
            <span className="text-right">Rate</span>
          </div>

          {sortedDepartments.map((dept, index) => (
            <div
              key={dept.id}
              className={`grid gap-2 px-5 py-4 md:grid-cols-[minmax(180px,1.2fr)_120px_minmax(150px,1fr)_90px_90px_100px] md:items-center md:gap-4 ${
                index !== sortedDepartments.length - 1 ? "border-b border-[#EDF0F5]" : ""
              }`}
            >
              <p className="text-sm font-bold text-[#172033]">{dept.name}</p>
              <p className="text-sm text-[#667085]">{dept.faculty}</p>
              <p className="text-sm text-[#344054]">{dept.hodName ?? "Pending assignment"}</p>
              <p className="text-sm font-semibold text-[#172033] md:text-center">
                {dept.coursesCount}
              </p>
              <p className="text-sm font-semibold text-[#172033] md:text-right">
                {dept.studentsCount.toLocaleString()}
              </p>
              <div className="md:text-right">
                <span
                  className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${
                    dept.attendanceRate > 0
                      ? getAdminRateBadge(dept.attendanceRate)
                      : "bg-[#F2F4F7] text-[#667085]"
                  }`}
                >
                  {dept.attendanceRate > 0 ? `${dept.attendanceRate}%` : "N/A"}
                </span>
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
