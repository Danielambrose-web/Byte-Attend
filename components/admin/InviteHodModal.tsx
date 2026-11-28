"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, LoaderCircle, Mail, UserPlus, X } from "lucide-react";
import {
  AdminDepartment,
  HodInvitation,
  saveAdminDepartments,
  saveAdminHodInvitations,
  useAdminDepartments,
  useAdminHodInvitations,
} from "@/lib/admin-data";

interface InviteHodModalProps {
  open: boolean;
  onClose: () => void;
  defaultDepartmentId?: string;
}

export default function InviteHodModal({
  open,
  onClose,
  defaultDepartmentId,
}: InviteHodModalProps) {
  const departments = useAdminDepartments();
  const invitations = useAdminHodInvitations();

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [departmentId, setDepartmentId] = useState(
    defaultDepartmentId || departments[0]?.id || "dept-cs"
  );
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const activeDeptId =
    defaultDepartmentId && departments.some((d) => d.id === defaultDepartmentId)
      ? defaultDepartmentId
      : departmentId;

  const selectedDept =
    departments.find((d) => d.id === activeDeptId) ?? departments[0];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !selectedDept) return;

    setSubmitting(true);

    window.setTimeout(() => {
      const displayName = name.trim() || "Invited HOD (Pending)";
      const newInvite: HodInvitation = {
        id: `inv-${Date.now()}`,
        email: email.trim(),
        name: displayName,
        departmentId: selectedDept.id,
        departmentName: selectedDept.name,
        faculty: selectedDept.faculty,
        status: "pending",
        sentAt: "Nov 27, 2026",
      };

      const updatedDepts: AdminDepartment[] = departments.map((dept) =>
        dept.id === selectedDept.id
          ? {
              ...dept,
              hodName: name.trim() || dept.hodName,
              hodEmail: email.trim(),
              hodStatus: "invited",
            }
          : dept
      );

      saveAdminHodInvitations([newInvite, ...invitations]);
      saveAdminDepartments(updatedDepts);
      setSubmitting(false);
      setSent(true);
    }, 450);
  };

  const handleResetAndClose = () => {
    setEmail("");
    setName("");
    setSent(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close modal"
        onClick={handleResetAndClose}
        className="absolute inset-0 bg-[#172033]/40"
      />

      <div className="relative w-full max-w-md rounded-2xl border border-[#E5EAF1] bg-white p-6 shadow-[0_20px_50px_rgba(23,32,51,0.18)]">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2563EB]">
              <UserPlus className="size-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#172033]">Invite HOD</h2>
              <p className="text-xs text-[#667085]">
                Send an email invitation with Head of Department role
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={handleResetAndClose}
            className="flex size-8 items-center justify-center rounded-lg text-[#667085] transition hover:bg-[#F5F7FA]"
          >
            <X className="size-4" />
          </button>
        </div>

        {sent ? (
          <div className="mt-6 text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#EAF8F1] text-[#16885A]">
              <CheckCircle2 className="size-7" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#172033]">Invitation sent</h3>
            <p className="mt-1.5 text-sm leading-6 text-[#667085]">
              An HOD invitation has been queued for{" "}
              <span className="font-semibold text-[#172033]">{email}</span> ({selectedDept?.name}).
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 h-11 w-full rounded-lg bg-[#2563EB] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] transition hover:bg-[#1D4ED8]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                Official Email <span className="text-[#DC2626]">*</span>
              </span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#98A2B3]" />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="hod.name@university.edu"
                  className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white pl-10 pr-4 text-sm text-[#172033] outline-none placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                Full Name (optional)
              </span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Dr. Emeka Nwankwo"
                className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white px-3.5 text-sm text-[#172033] outline-none placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                Assign Department <span className="text-[#DC2626]">*</span>
              </span>
              <div className="relative">
                <select
                  value={activeDeptId}
                  onChange={(e) => setDepartmentId(e.target.value)}
                  className="h-11 w-full appearance-none rounded-lg border border-[#D8DEE8] bg-white px-3.5 pr-9 text-sm text-[#172033] outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                >
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name} ({dept.faculty})
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#667085]" />
              </div>
            </label>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="h-11 flex-1 rounded-lg border border-[#D8DEE8] bg-white text-sm font-semibold text-[#344054] transition hover:bg-[#F7F8FA]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#2563EB] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] transition hover:bg-[#1D4ED8] disabled:opacity-65"
              >
                {submitting ? (
                  <>
                    <LoaderCircle className="size-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send Invite"
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
