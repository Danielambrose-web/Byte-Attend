"use client";

import { useState } from "react";
import { Download, TrendingDown, TrendingUp, Users } from "lucide-react";
import { HOD_REPORTS } from "@/lib/hod-data";

export default function HodReportsPage() {
  const [period, setPeriod] = useState("This semester");
  const average = Math.round(HOD_REPORTS.reduce((sum, row) => sum + row.rate, 0) / HOD_REPORTS.length);

  const exportCsv = () => {
    const rows = [["Course", "Title", "Lecturer", "Students", "Present", "Absent", "Attendance"]];
    HOD_REPORTS.forEach((row) => rows.push([row.course, row.title, row.lecturer, String(row.students), String(row.present), String(row.absent), `${row.rate}%`]));
    const blob = new Blob([rows.map((row) => row.join(",")).join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "department-attendance-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm font-semibold text-[#2563EB]">Department analytics</p><h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">Attendance Reports</h1><p className="mt-1 text-sm text-[#667085]">Review attendance performance across courses and lecturers.</p></div><div className="flex gap-3"><select value={period} onChange={(e) => setPeriod(e.target.value)} className="h-11 rounded-lg border border-[#D8DEE8] bg-white px-4 text-sm outline-none"><option>This semester</option><option>Last semester</option><option>This year</option></select><button type="button" onClick={exportCsv} className="flex h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-sm font-semibold text-white"><Download className="size-4" />Export</button></div></div>
        <section className="grid gap-4 sm:grid-cols-3">
          {[{ label: "Overall attendance", value: `${average}%`, detail: "+3.2% this month", icon: TrendingUp, tone: "bg-[#EAF8F1] text-[#16885A]" }, { label: "Total check-ins", value: "125", detail: "Across 4 sessions today", icon: Users, tone: "bg-[#EEF4FF] text-[#2563EB]" }, { label: "Low attendance", value: "1 course", detail: "Below 80% threshold", icon: TrendingDown, tone: "bg-[#FFF2E8] text-[#C56A1A]" }].map((stat) => { const Icon = stat.icon; return <article key={stat.label} className="rounded-xl border border-[#E5EAF1] bg-white p-5"><div className="flex items-center justify-between"><p className="text-sm font-medium text-[#667085]">{stat.label}</p><div className={`flex size-9 items-center justify-center rounded-lg ${stat.tone}`}><Icon className="size-[18px]" /></div></div><p className="mt-4 text-[28px] font-bold">{stat.value}</p><p className="mt-1 text-xs text-[#98A2B3]">{stat.detail}</p></article>; })}
        </section>
        <section className="mt-7 overflow-hidden rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
          <div className="border-b border-[#EDF0F5] px-5 py-4"><h2 className="text-base font-bold">Course attendance summary</h2><p className="mt-0.5 text-xs text-[#667085]">{period}</p></div>
          <div className="hidden grid-cols-[minmax(180px,1.2fr)_minmax(160px,1fr)_70px_70px_70px_90px] gap-4 bg-[#F9FAFB] px-5 py-3 text-xs font-bold uppercase text-[#98A2B3] md:grid"><span>Course</span><span>Lecturer</span><span className="text-right">Students</span><span className="text-right">Present</span><span className="text-right">Absent</span><span className="text-right">Rate</span></div>
          {HOD_REPORTS.map((row, index) => (
            <div key={row.course} className={`grid gap-2 px-5 py-4 sm:grid-cols-[minmax(180px,1.2fr)_minmax(160px,1fr)_70px_70px_70px_90px] sm:items-center sm:gap-4 ${index !== HOD_REPORTS.length - 1 ? "border-b border-[#EDF0F5]" : ""}`}><div><p className="text-sm font-bold">{row.course}</p><p className="text-xs text-[#667085]">{row.title}</p></div><p className="text-sm text-[#526176]">{row.lecturer}</p>{[{label:"Students",value:row.students},{label:"Present",value:row.present},{label:"Absent",value:row.absent}].map((metric)=><div key={metric.label} className="flex items-center justify-between sm:block sm:text-right"><span className="text-xs text-[#98A2B3] sm:hidden">{metric.label}</span><span className="text-sm font-semibold">{metric.value}</span></div>)}<div className="flex items-center justify-between sm:justify-end"><span className="text-xs text-[#98A2B3] sm:hidden">Rate</span><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${row.rate >= 85 ? "bg-[#EAF8F1] text-[#16885A]" : "bg-[#FFF2E8] text-[#C56A1A]"}`}>{row.rate}%</span></div></div>
          ))}
        </section>
      </div>
    </main>
  );
}
