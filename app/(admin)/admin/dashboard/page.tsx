"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Building2,
  ChevronRight,
  Clock3,
  GraduationCap,
  Mail,
  RotateCw,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";
import InviteHodModal from "@/components/admin/InviteHodModal";
import {
  saveAdminHodInvitations,
  useAdminDepartments,
  useAdminHodInvitations,
} from "@/lib/admin-data";

export default function SuperAdminDashboardPage() {
  const departments = useAdminDepartments();
  const invitations = useAdminHodInvitations();
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [resentId, setResentId] = useState<string | null>(null);

  const totalLecturers = departments.reduce((acc, d) => acc + d.lecturersCount, 0);
  const totalStudents = departments.reduce((acc, d) => acc + d.studentsCount, 0);
  const activeHodCount = invitations.filter((inv) => inv.status === "active").length;
  const pendingHodCount = invitations.filter((inv) => inv.status === "pending").length;

  const topDepartments = departments.slice(0, 5);

  const handleResendInvite = (id: string) => {
    setResentId(id);
    window.setTimeout(() => setResentId(null), 2500);
  };

  const handleRevokeInvite = (id: string) => {
    const updated = invitations.filter((inv) => inv.id !== id);
    saveAdminHodInvitations(updated);
  };

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <section className="mb-7 rounded-2xl border border-[#DCE7FA] bg-gradient-to-r from-[#EEF4FF] via-white to-[#F5F8FF] p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]">
                Super Admin Portal
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#172033] sm:text-[28px]">
                System Overview
              </h1>
              <p className="mt-1 text-sm text-[#526176]">
                Welcome back, Super Admin! Manage departments, HOD invitations, and institution-wide analytics.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setInviteModalOpen(true)}
                className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] transition hover:bg-[#1D4ED8]"
              >
                <UserPlus className="size-4" />
                Invite HOD
              </button>
              <Link
                href="/admin/reports"
                className="flex h-11 items-center justify-center gap-2 rounded-lg border border-[#D8DEE8] bg-white px-4 text-sm font-semibold text-[#344054] transition hover:bg-[#F7F8FA]"
              >
                <BarChart3 className="size-4 text-[#2563EB]" />
                View System Reports
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Departments",
              value: String(departments.length),
              subtext: "Across 3 faculties",
              icon: Building2,
              tone: "bg-[#EEF4FF] text-[#2563EB]",
            },
            {
              label: "HODs",
              value: String(activeHodCount + pendingHodCount),
              subtext: `${pendingHodCount} pending invite${pendingHodCount === 1 ? "" : "s"}`,
              icon: Users,
              tone: "bg-[#EAF8F1] text-[#16885A]",
            },
            {
              label: "Lecturers",
              value: String(totalLecturers),
              subtext: "Active teaching staff",
              icon: UserCheck,
              tone: "bg-[#F1EEFF] text-[#7C3AED]",
            },
            {
              label: "Students",
              value: totalStudents.toLocaleString(),
              subtext: "Enrolled institution-wide",
              icon: GraduationCap,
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
                <p className="mt-1 text-xs font-medium text-[#98A2B3]">{stat.subtext}</p>
              </article>
            );
          })}
        </section>

        <section className="mt-7 overflow-hidden rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
          <div className="flex flex-col gap-3 border-b border-[#EDF0F5] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex size-9 items-center justify-center rounded-lg bg-[#EEF4FF] text-[#2563EB]">
                <Building2 className="size-[18px]" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#172033]">Departments</h2>
                <p className="text-xs text-[#667085]">
                  Showing {topDepartments.length} of {departments.length} departments
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setInviteModalOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#D8DEE8] bg-white px-3 text-xs font-semibold text-[#2563EB] transition hover:bg-[#EEF4FF]"
              >
                <UserPlus className="size-3.5" />
                Invite HOD
              </button>
              <Link
                href="/admin/departments"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] transition hover:text-[#1D4ED8]"
              >
                View all <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>

          <div className="hidden grid-cols-[minmax(180px,1.2fr)_110px_minmax(170px,1fr)_90px_90px_32px] gap-4 border-b border-[#EDF0F5] bg-[#F9FAFB] px-5 py-3 text-xs font-bold uppercase tracking-[0.08em] text-[#98A2B3] md:grid">
            <span>Department</span>
            <span>Faculty</span>
            <span>HOD</span>
            <span className="text-center">Courses</span>
            <span className="text-right">Students</span>
            <span />
          </div>

          {topDepartments.map((dept, index) => (
            <Link
              key={dept.id}
              href={`/admin/departments?selected=${dept.id}`}
              className={`grid gap-2.5 px-5 py-4 transition hover:bg-[#F9FAFB] md:grid-cols-[minmax(180px,1.2fr)_110px_minmax(170px,1fr)_90px_90px_32px] md:items-center md:gap-4 ${
                index !== topDepartments.length - 1 ? "border-b border-[#EDF0F5]" : ""
              }`}
            >
              <div>
                <p className="text-sm font-bold text-[#172033]">{dept.name}</p>
                <p className="text-xs text-[#667085] md:hidden">{dept.faculty} Faculty</p>
              </div>

              <p className="hidden text-sm text-[#526176] md:block">{dept.faculty}</p>

              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-[#344054]">
                  {dept.hodName ?? "Pending assignment"}
                </p>
                {dept.hodStatus === "invited" && (
                  <span className="rounded-full bg-[#FFF2E8] px-2 py-0.5 text-[10px] font-bold text-[#C56A1A]">
                    Invited
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between md:justify-center">
                <span className="text-xs text-[#98A2B3] md:hidden">Courses</span>
                <span className="inline-flex min-w-8 items-center justify-center rounded-full bg-[#EEF4FF] px-2.5 py-0.5 text-xs font-bold text-[#2563EB]">
                  {dept.coursesCount}
                </span>
              </div>

              <div className="flex items-center justify-between md:justify-end">
                <span className="text-xs text-[#98A2B3] md:hidden">Students</span>
                <p className="text-sm font-semibold text-[#172033]">
                  {dept.studentsCount.toLocaleString()}
                </p>
              </div>

              <div className="hidden justify-end md:flex">
                <ChevronRight className="size-4 text-[#98A2B3]" />
              </div>
            </Link>
          ))}
        </section>

        <section className="mt-7 overflow-hidden rounded-xl border border-[#E5EAF1] bg-white shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
          <div className="flex flex-col gap-3 border-b border-[#EDF0F5] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-bold text-[#172033]">
                HOD Directory & Invitations ({invitations.length})
              </h2>
              <p className="mt-0.5 text-xs text-[#667085]">
                Track active Heads of Department and pending Clerk invitations
              </p>
            </div>
            <button
              type="button"
              onClick={() => setInviteModalOpen(true)}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              <UserPlus className="size-3.5" />
              New HOD Invite
            </button>
          </div>

          <div>
            {invitations.map((invite, index) => (
              <div
                key={invite.id}
                className={`flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between ${
                  index !== invitations.length - 1 ? "border-b border-[#EDF0F5]" : ""
                }`}
              >
                <div className="flex items-start gap-3 sm:items-center">
                  <div
                    className={`flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      invite.status === "active"
                        ? "bg-[#EAF8F1] text-[#16885A]"
                        : "bg-[#FFF2E8] text-[#C56A1A]"
                    }`}
                  >
                    {invite.status === "active" ? (
                      <UserCheck className="size-4" />
                    ) : (
                      <Clock3 className="size-4" />
                    )}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-[#172033]">{invite.name}</p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          invite.status === "active"
                            ? "bg-[#EAF8F1] text-[#16885A]"
                            : "bg-[#FFF2E8] text-[#C56A1A]"
                        }`}
                      >
                        {invite.status === "active" ? "Active" : "Pending"}
                      </span>
                    </div>
                    <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[#667085]">
                      <span className="inline-flex items-center gap-1">
                        <Mail className="size-3 text-[#98A2B3]" />
                        {invite.email}
                      </span>
                      <span>·</span>
                      <span>{invite.departmentName}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 sm:justify-end">
                  <span className="text-xs text-[#98A2B3]">Sent {invite.sentAt}</span>
                  {invite.status === "pending" && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleResendInvite(invite.id)}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#D8DEE8] px-2.5 text-xs font-semibold text-[#344054] transition hover:bg-[#F7F8FA]"
                      >
                        <RotateCw className="size-3" />
                        {resentId === invite.id ? "Resent!" : "Resend"}
                      </button>
                      <button
                        type="button"
                        aria-label={`Revoke invitation for ${invite.email}`}
                        onClick={() => handleRevokeInvite(invite.id)}
                        className="flex size-8 items-center justify-center rounded-lg border border-[#E5EAF1] text-[#98A2B3] transition hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <InviteHodModal
        open={inviteModalOpen}
        onClose={() => setInviteModalOpen(false)}
      />
    </main>
  );
}
