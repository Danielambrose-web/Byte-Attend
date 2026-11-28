"use client";

import { useState } from "react";
import { ChevronDown, Plus, Search, UserCheck, Users, X } from "lucide-react";
import { HOD_LECTURERS } from "@/lib/hod-data";

export default function HodLecturersPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const visible = HOD_LECTURERS.filter((lecturer) => {
    const matchesQuery = `${lecturer.name} ${lecturer.email} ${lecturer.role}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (status === "All" || lecturer.status === status);
  });
  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm font-semibold text-[#2563EB]">Teaching staff</p><h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">Lecturers</h1><p className="mt-1 text-sm text-[#667085]">Manage lecturers and monitor their teaching assignments.</p></div><button type="button" onClick={() => setModalOpen(true)} className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white"><Plus className="size-4" />Invite lecturer</button></div>
        <section className="mb-5 grid gap-3 rounded-xl border border-[#E5EAF1] bg-white p-4 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:grid-cols-[minmax(0,1fr)_180px]"><div className="relative"><Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#98A2B3]" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search lecturers..." className="h-11 w-full rounded-lg border border-[#D8DEE8] pl-10 pr-4 text-sm outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10" /></div><div className="relative"><select value={status} onChange={(e) => setStatus(e.target.value)} className="h-11 w-full appearance-none rounded-lg border border-[#D8DEE8] px-4 pr-10 text-sm outline-none"><option>All</option><option>Active</option><option>On leave</option></select><ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2" /></div></section>
        <section className="overflow-hidden rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
          {visible.map((lecturer, index) => (
            <div key={lecturer.id} className={`flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between ${index !== visible.length - 1 ? "border-b border-[#EDF0F5]" : ""}`}>
              <div className="flex items-center gap-3"><div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-sm font-bold text-[#2563EB]">{lecturer.initials}</div><div><div className="flex flex-wrap items-center gap-2"><p className="text-sm font-bold">{lecturer.name}</p><span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${lecturer.status === "Active" ? "bg-[#EAF8F1] text-[#16885A]" : "bg-[#FFF2E8] text-[#C56A1A]"}`}>{lecturer.status}</span></div><p className="mt-0.5 text-xs text-[#667085]">{lecturer.role} · {lecturer.email}</p></div></div>
              <div className="flex items-center justify-between gap-6 sm:justify-end"><div className="text-right"><p className="text-sm font-bold">{lecturer.courses}</p><p className="text-[11px] text-[#98A2B3]">courses</p></div><div className="text-right"><p className="text-sm font-bold">{lecturer.students}</p><p className="text-[11px] text-[#98A2B3]">students</p></div><div className="text-right"><p className="text-sm font-bold">{lecturer.attendanceRate}%</p><p className="text-[11px] text-[#98A2B3]">attendance</p></div></div>
            </div>
          ))}
        </section>
      </div>
      {modalOpen && <div className="fixed inset-0 z-50 flex items-center justify-center p-4"><button type="button" aria-label="Close modal" onClick={() => setModalOpen(false)} className="absolute inset-0 bg-[#172033]/40" /><div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-[0_20px_50px_rgba(23,32,51,0.18)]"><div className="flex items-center justify-between"><h2 className="text-lg font-bold">Invite Lecturer</h2><button type="button" aria-label="Close" onClick={() => setModalOpen(false)} className="flex size-8 items-center justify-center rounded-lg text-[#667085]"><X className="size-4" /></button></div><form onSubmit={(e) => { e.preventDefault(); setModalOpen(false); }} className="mt-5 space-y-4"><label className="block"><span className="mb-1.5 block text-sm font-semibold">Full name</span><input required placeholder="Lecturer name" className="h-11 w-full rounded-lg border border-[#D8DEE8] px-3.5 text-sm" /></label><label className="block"><span className="mb-1.5 block text-sm font-semibold">Email address</span><input required type="email" placeholder="lecturer@university.edu" className="h-11 w-full rounded-lg border border-[#D8DEE8] px-3.5 text-sm" /></label><button type="submit" className="h-11 w-full rounded-lg bg-[#2563EB] text-sm font-semibold text-white">Send invitation</button></form></div></div>}
    </main>
  );
}
