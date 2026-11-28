"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  GraduationCap,
  LoaderCircle,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";

const departments = [
  { id: "computer-science", name: "Computer Science" },
  { id: "software-engineering", name: "Software Engineering" },
  { id: "information-technology", name: "Information Technology" },
  { id: "cybersecurity", name: "Cybersecurity" },
];

export default function OnboardingPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    otherNames: "",
    phone: "",
    matricNo: "",
    faculty: "",
    departmentId: "",
    level: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [complete, setComplete] = useState(false);

  const update = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setComplete(true);
    }, 900);
  };

  return (
    <main className="min-h-screen bg-[#F5F7FA] px-4 py-5 font-sans text-[#172033] sm:px-6 sm:py-8 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-[1180px]">
        <header className="mb-5 flex items-center justify-between sm:mb-7">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-sm">
              <GraduationCap className="size-5" strokeWidth={2.2} />
            </div>
            <span className="text-[20px] font-bold tracking-tight text-[#172033]">
              ByteAttend
            </span>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3 py-2 text-sm font-medium text-[#526176] sm:flex">
            <Mail className="size-4" />
            student@university.edu
          </div>
        </header>

        <section className="overflow-hidden rounded-2xl border border-[#E5EAF1] bg-white shadow-[0_12px_34px_rgba(23,32,51,0.08)]">
          <div className="grid lg:grid-cols-[310px_minmax(0,1fr)]">
            <aside className="relative overflow-hidden bg-[#173F9A] px-6 py-8 text-white sm:px-8 lg:min-h-[680px] lg:px-8 lg:py-10">
              <div className="absolute -right-24 -top-24 size-64 rounded-full border-[42px] border-white/5" />
              <div className="relative">
                <div className="mb-10 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold">
                  <span className="size-2 rounded-full bg-[#67D9A7]" />
                  Student setup
                </div>
                <h1 className="max-w-[240px] text-3xl font-bold leading-tight tracking-tight">
                  Complete your profile
                </h1>
                <p className="mt-3 max-w-[250px] text-sm leading-6 text-[#C9D8F6]">
                  Tell us about yourself so we can organize your attendance records.
                </p>

                <div className="mt-10 space-y-5">
                  {[
                    ["1", "Personal details", "Your name and contact"],
                    ["2", "Academic details", "Faculty and department"],
                    ["3", "Finish setup", "Review and continue"],
                  ].map(([number, title, detail], index) => (
                    <div key={number} className="flex items-start gap-3">
                      <div
                        className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          index === 0
                            ? "bg-white text-[#173F9A]"
                            : "border border-white/25 text-[#DDE7FA]"
                        }`}
                      >
                        {index === 0 ? <Check className="size-4" /> : number}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{title}</p>
                        <p className="mt-0.5 text-xs text-[#AFC1E7]">{detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            <div className="px-5 py-7 sm:px-8 sm:py-9 lg:px-12 lg:py-10">
              {complete ? (
                <div className="flex min-h-[560px] flex-col items-center justify-center text-center">
                  <div className="flex size-16 items-center justify-center rounded-full bg-[#EAF8F1] text-[#16885A]">
                    <Check className="size-8" strokeWidth={2.5} />
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-[#172033]">You&apos;re all set!</h2>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#667085]">
                    Your student profile has been created successfully.
                  </p>
                  <button
                    type="button"
                    onClick={() => setComplete(false)}
                    className="mt-7 h-12 rounded-lg bg-[#2563EB] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.20)] transition hover:bg-[#1D4ED8]"
                  >
                    Continue to dashboard
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="mb-7">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                      Personal information
                    </p>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#172033]">
                      About you
                    </h2>
                    <p className="mt-1 text-sm text-[#667085]">
                      Fields marked with an asterisk are required.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm font-semibold text-[#344054]">
                        First name <span className="text-[#DC2626]">*</span>
                      </span>
                      <div className="relative">
                        <UserRound className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#98A2B3]" />
                        <input
                          required
                          value={form.firstName}
                          onChange={(event) => update("firstName", event.target.value)}
                          placeholder="Olivia"
                          className="h-12 w-full rounded-lg border border-[#D8DEE8] bg-white pl-10 pr-4 text-sm text-[#172033] outline-none transition placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                        />
                      </div>
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm font-semibold text-[#344054]">
                        Last name <span className="text-[#DC2626]">*</span>
                      </span>
                      <input
                        required
                        value={form.lastName}
                        onChange={(event) => update("lastName", event.target.value)}
                        placeholder="Johnson"
                        className="h-12 w-full rounded-lg border border-[#D8DEE8] bg-white px-4 text-sm text-[#172033] outline-none transition placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                      />
                    </label>

                    <label className="block sm:col-span-2">
                      <span className="mb-2 block text-sm font-semibold text-[#344054]">
                        Other names
                      </span>
                      <input
                        value={form.otherNames}
                        onChange={(event) => update("otherNames", event.target.value)}
                        placeholder="Middle name"
                        className="h-12 w-full rounded-lg border border-[#D8DEE8] bg-white px-4 text-sm text-[#172033] outline-none transition placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm font-semibold text-[#344054]">
                        Phone number <span className="text-[#DC2626]">*</span>
                      </span>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#98A2B3]" />
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(event) => update("phone", event.target.value)}
                          placeholder="+234 800 000 0000"
                          className="h-12 w-full rounded-lg border border-[#D8DEE8] bg-white pl-10 pr-4 text-sm text-[#172033] outline-none transition placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                        />
                      </div>
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm font-semibold text-[#344054]">
                        Matriculation number <span className="text-[#DC2626]">*</span>
                      </span>
                      <input
                        required
                        value={form.matricNo}
                        onChange={(event) => update("matricNo", event.target.value)}
                        placeholder="CSC/2024/001"
                        className="h-12 w-full rounded-lg border border-[#D8DEE8] bg-white px-4 text-sm text-[#172033] outline-none transition placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                      />
                    </label>
                  </div>

                  <div className="my-7 h-px bg-[#EDF0F5]" />

                  <div className="mb-5">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
                      Academic information
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 block text-sm font-semibold text-[#344054]">
                        Faculty <span className="text-[#DC2626]">*</span>
                      </span>
                      <input
                        required
                        value={form.faculty}
                        onChange={(event) => update("faculty", event.target.value)}
                        placeholder="Faculty of Computing"
                        className="h-12 w-full rounded-lg border border-[#D8DEE8] bg-white px-4 text-sm text-[#172033] outline-none transition placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm font-semibold text-[#344054]">
                        Department <span className="text-[#DC2626]">*</span>
                      </span>
                      <div className="relative">
                        <select
                          required
                          value={form.departmentId}
                          onChange={(event) => update("departmentId", event.target.value)}
                          className="h-12 w-full appearance-none rounded-lg border border-[#D8DEE8] bg-white px-4 pr-10 text-sm text-[#172033] outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                        >
                          <option value="" disabled>
                            Select department
                          </option>
                          {departments.map((department) => (
                            <option key={department.id} value={department.id}>
                              {department.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#667085]" />
                      </div>
                    </label>

                    <label className="block sm:col-span-2">
                      <span className="mb-2 block text-sm font-semibold text-[#344054]">
                        Current level <span className="text-[#DC2626]">*</span>
                      </span>
                      <div className="relative">
                        <select
                          required
                          value={form.level}
                          onChange={(event) => update("level", event.target.value)}
                          className="h-12 w-full appearance-none rounded-lg border border-[#D8DEE8] bg-white px-4 pr-10 text-sm text-[#172033] outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                        >
                          <option value="" disabled>
                            Select level
                          </option>
                          {["100", "200", "300", "400", "500"].map((level) => (
                            <option key={level} value={level}>
                              {level} Level
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#667085]" />
                      </div>
                    </label>
                  </div>

                  <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#EDF0F5] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-5 text-[#98A2B3]">
                      Your information is secure and private.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.20)] transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {submitting ? (
                        <>
                          <LoaderCircle className="size-4 animate-spin" />
                          Saving profile...
                        </>
                      ) : (
                        "Complete setup"
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
