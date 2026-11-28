"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import {
  BookOpen,
  Building2,
  ChevronDown,
  GraduationCap,
  Mail,
  Plus,
  Search,
  UserCheck,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import InviteHodModal from "@/components/admin/InviteHodModal";
import {
  AdminDepartment,
  getAdminRateBadge,
  saveAdminDepartments,
  useAdminDepartments,
} from "@/lib/admin-data";

function DepartmentsContent() {
  const departments = useAdminDepartments();
  const searchParams = useSearchParams();
  const initialSelected = searchParams.get("selected");

  const [query, setQuery] = useState("");
  const [facultyFilter, setFacultyFilter] = useState("All");
  const [selectedId, setSelectedId] = useState<string>(
    initialSelected || departments[0]?.id || "dept-cs"
  );
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteDeptId, setInviteDeptId] = useState<string | undefined>(undefined);
  const [addDeptOpen, setAddDeptOpen] = useState(false);
  const [newDeptName, setNewDeptName] = useState("");
  const [newDeptFaculty, setNewDeptFaculty] = useState("Computing");

  const faculties = ["All", ...Array.from(new Set(departments.map((d) => d.faculty)))];

  const filtered = departments.filter((dept) => {
    const matchesQuery = `${dept.name} ${dept.faculty} ${dept.hodName ?? ""}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchesFaculty = facultyFilter === "All" || dept.faculty === facultyFilter;
    return matchesQuery && matchesFaculty;
  });

  const selectedDept =
    departments.find((d) => d.id === selectedId) ?? filtered[0] ?? departments[0];

  const handleOpenInviteForDept = (deptId?: string) => {
    setInviteDeptId(deptId);
    setInviteOpen(true);
  };

  const handleCreateDepartment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newDeptName.trim()) return;

    const newDept: AdminDepartment = {
      id: `dept-${Date.now()}`,
      name: newDeptName.trim(),
      faculty: newDeptFaculty.trim() || "Computing",
      hodName: null,
      hodEmail: null,
      hodStatus: "unassigned",
      coursesCount: 0,
      lecturersCount: 0,
      studentsCount: 0,
      attendanceRate: 0,
    };

    saveAdminDepartments([newDept, ...departments]);
    setSelectedId(newDept.id);
    setNewDeptName("");
    setAddDeptOpen(false);
  };

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[#2563EB]">Academic structure</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">
              Departments & HODs
            </h1>
            <p className="mt-1 text-sm text-[#667085]">
              Create departments and invite or reassign Heads of Department.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setAddDeptOpen(true)}
              className="flex h-11 items-center justify-center gap-2 rounded-lg border border-[#D8DEE8] bg-white px-4 text-sm font-semibold text-[#344054] transition hover:bg-[#F7F8FA]"
            >
              <Plus className="size-4" />
              Add Department
            </button>
            <button
              type="button"
              onClick={() => handleOpenInviteForDept(selectedDept?.id)}
              className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] transition hover:bg-[#1D4ED8]"
            >
              <UserPlus className="size-4" />
              Invite HOD
            </button>
          </div>
        </div>

        <section className="mb-5 grid gap-3 rounded-xl border border-[#E5EAF1] bg-white p-4 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:grid-cols-[minmax(0,1fr)_200px]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#98A2B3]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search department, faculty, or HOD..."
              className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white pl-10 pr-4 text-sm outline-none transition placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
            />
          </div>

          <div className="relative">
            <select
              value={facultyFilter}
              onChange={(e) => setFacultyFilter(e.target.value)}
              className="h-11 w-full appearance-none rounded-lg border border-[#D8DEE8] bg-white px-4 pr-10 text-sm outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
            >
              {faculties.map((faculty) => (
                <option key={faculty} value={faculty}>
                  {faculty === "All" ? "All faculties" : `${faculty} Faculty`}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#667085]" />
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="overflow-hidden rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
            {filtered.length > 0 ? (
              filtered.map((dept, index) => {
                const isSelected = selectedDept?.id === dept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setSelectedId(dept.id)}
                    className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition ${
                      isSelected ? "bg-[#EEF4FF]/65" : "hover:bg-[#F9FAFB]"
                    } ${index !== filtered.length - 1 ? "border-b border-[#EDF0F5]" : ""}`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                          isSelected
                            ? "bg-[#2563EB] text-white"
                            : "bg-[#EEF4FF] text-[#2563EB]"
                        }`}
                      >
                        <Building2 className="size-[18px]" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#172033]">{dept.name}</p>
                        <p className="mt-0.5 text-xs text-[#667085]">
                          {dept.faculty} ·{" "}
                          {dept.hodName
                            ? dept.hodName
                            : dept.hodStatus === "invited"
                              ? `Invited (${dept.hodEmail})`
                              : "No HOD assigned"}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                          dept.attendanceRate > 0
                            ? getAdminRateBadge(dept.attendanceRate)
                            : "bg-[#F2F4F7] text-[#667085]"
                        }`}
                      >
                        {dept.attendanceRate > 0 ? `${dept.attendanceRate}%` : "New"}
                      </span>
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="py-14 text-center">
                <Building2 className="mx-auto size-8 text-[#98A2B3]" />
                <p className="mt-3 font-semibold text-[#172033]">No departments found</p>
                <p className="mt-1 text-sm text-[#667085]">
                  Try another search query or faculty filter.
                </p>
              </div>
            )}
          </section>

          {selectedDept && (
            <aside className="h-fit rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2563EB]">
                  <Building2 className="size-5" />
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                    selectedDept.hodStatus === "active"
                      ? "bg-[#EAF8F1] text-[#16885A]"
                      : selectedDept.hodStatus === "invited"
                        ? "bg-[#FFF2E8] text-[#C56A1A]"
                        : "bg-[#FEECEC] text-[#C93636]"
                  }`}
                >
                  {selectedDept.hodStatus === "active"
                    ? "HOD Active"
                    : selectedDept.hodStatus === "invited"
                      ? "Invite Pending"
                      : "Needs HOD"}
                </span>
              </div>

              <h2 className="mt-4 text-lg font-bold text-[#172033]">{selectedDept.name}</h2>
              <p className="text-sm text-[#667085]">{selectedDept.faculty} Faculty</p>

              <div className="mt-5 rounded-xl border border-[#E5EAF1] bg-[#F9FAFB] p-4">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#98A2B3]">
                  Head of Department
                </p>
                <p className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-[#172033]">
                  <UserCheck className="size-4 text-[#2563EB]" />
                  {selectedDept.hodName ?? "Unassigned"}
                </p>
                {selectedDept.hodEmail && (
                  <p className="mt-1 flex items-center gap-2 text-xs text-[#667085]">
                    <Mail className="size-3.5 text-[#98A2B3]" />
                    {selectedDept.hodEmail}
                  </p>
                )}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                {[
                  { label: "Courses", value: selectedDept.coursesCount, icon: BookOpen },
                  { label: "Lecturers", value: selectedDept.lecturersCount, icon: Users },
                  { label: "Students", value: selectedDept.studentsCount, icon: GraduationCap },
                ].map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div
                      key={metric.label}
                      className="rounded-lg border border-[#EDF0F5] bg-white p-3"
                    >
                      <Icon className="mx-auto size-4 text-[#2563EB]" />
                      <p className="mt-1.5 text-base font-bold text-[#172033]">
                        {metric.value}
                      </p>
                      <p className="text-[11px] font-medium text-[#98A2B3]">{metric.label}</p>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handleOpenInviteForDept(selectedDept.id)}
                className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] transition hover:bg-[#1D4ED8]"
              >
                <UserPlus className="size-4" />
                {selectedDept.hodStatus === "active" ? "Reassign / Invite HOD" : "Invite HOD"}
              </button>
            </aside>
          )}
        </div>
      </div>

      {addDeptOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close modal"
            onClick={() => setAddDeptOpen(false)}
            className="absolute inset-0 bg-[#172033]/40"
          />
          <div className="relative w-full max-w-md rounded-2xl border border-[#E5EAF1] bg-white p-6 shadow-[0_20px_50px_rgba(23,32,51,0.18)]">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#172033]">Add Department</h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setAddDeptOpen(false)}
                className="flex size-8 items-center justify-center rounded-lg text-[#667085] hover:bg-[#F5F7FA]"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleCreateDepartment} className="mt-5 space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Department Name <span className="text-[#DC2626]">*</span>
                </span>
                <input
                  required
                  value={newDeptName}
                  onChange={(e) => setNewDeptName(e.target.value)}
                  placeholder="e.g. Artificial Intelligence"
                  className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white px-3.5 text-sm text-[#172033] outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Faculty <span className="text-[#DC2626]">*</span>
                </span>
                <input
                  required
                  value={newDeptFaculty}
                  onChange={(e) => setNewDeptFaculty(e.target.value)}
                  placeholder="e.g. Computing"
                  className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white px-3.5 text-sm text-[#172033] outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </label>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAddDeptOpen(false)}
                  className="h-11 flex-1 rounded-lg border border-[#D8DEE8] text-sm font-semibold text-[#344054]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-11 flex-1 rounded-lg bg-[#2563EB] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)]"
                >
                  Create Department
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <InviteHodModal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        defaultDepartmentId={inviteDeptId}
      />
    </main>
  );
}

export default function AdminDepartmentsPage() {
  return (
    <Suspense
      fallback={
        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-[1120px] text-sm text-[#667085]">
            Loading departments...
          </div>
        </main>
      }
    >
      <DepartmentsContent />
    </Suspense>
  );
}
