"use client";

import { useState } from "react";
import { CheckCircle2, MapPin, Save, ShieldCheck } from "lucide-react";
import {
  AdminSystemSettings,
  saveAdminSettings,
  useAdminSettings,
} from "@/lib/admin-data";

export default function AdminSettingsPage() {
  const storedSettings = useAdminSettings();
  const [draft, setDraft] = useState<AdminSystemSettings | null>(null);
  const [savedBanner, setSavedBanner] = useState(false);

  const form = draft ?? storedSettings;

  const updateForm = (updater: (prev: AdminSystemSettings) => AdminSystemSettings) => {
    setDraft((prev) => updater(prev ?? storedSettings));
  };

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    saveAdminSettings(form);
    setDraft(null);
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 3000);
  };

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[900px]">
        <div className="mb-7">
          <p className="text-sm font-semibold text-[#2563EB]">Deployment configuration</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">
            Institution Settings
          </h1>
          <p className="mt-1 text-sm text-[#667085]">
            Configure global institution identity, default geofence bounds, and attendance thresholds.
          </p>
        </div>

        {savedBanner && (
          <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-[#CBEBD9] bg-[#EAF8F1] px-4 py-3 text-sm font-semibold text-[#16885A]">
            <CheckCircle2 className="size-4 shrink-0" />
            Institution settings saved successfully.
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          <section className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2563EB]">
                <ShieldCheck className="size-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#172033]">Institution Profile</h2>
                <p className="text-xs text-[#667085]">Single-institution deployment settings</p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Institution Name
                </span>
                <input
                  required
                  value={form.institutionName}
                  onChange={(e) =>
                    updateForm((prev) => ({ ...prev, institutionName: e.target.value }))
                  }
                  className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white px-3.5 text-sm text-[#172033] outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Official Email Domain
                </span>
                <input
                  required
                  value={form.institutionDomain}
                  onChange={(e) =>
                    updateForm((prev) => ({ ...prev, institutionDomain: e.target.value }))
                  }
                  className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white px-3.5 text-sm text-[#172033] outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </label>
            </div>
          </section>

          <section className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:p-6">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-[#EAF8F1] text-[#16885A]">
                <MapPin className="size-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-[#172033]">
                  Geofence & Attendance Policy
                </h2>
                <p className="text-xs text-[#667085]">
                  Default radius and compliance thresholds enforced across all departments
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Default Radius (m)
                </span>
                <input
                  type="number"
                  min={10}
                  max={1000}
                  value={form.defaultGeofenceMeters}
                  onChange={(e) =>
                    updateForm((prev) => ({
                      ...prev,
                      defaultGeofenceMeters: Number(e.target.value),
                    }))
                  }
                  className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white px-3.5 text-sm text-[#172033] outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Max Lecturer Radius (m)
                </span>
                <input
                  type="number"
                  min={100}
                  max={2000}
                  value={form.maxGeofenceMeters}
                  onChange={(e) =>
                    updateForm((prev) => ({
                      ...prev,
                      maxGeofenceMeters: Number(e.target.value),
                    }))
                  }
                  className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white px-3.5 text-sm text-[#172033] outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Min Attendance (%)
                </span>
                <input
                  type="number"
                  min={50}
                  max={100}
                  value={form.attendanceThresholdPercent}
                  onChange={(e) =>
                    updateForm((prev) => ({
                      ...prev,
                      attendanceThresholdPercent: Number(e.target.value),
                    }))
                  }
                  className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white px-3.5 text-sm text-[#172033] outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </label>
            </div>

            <div className="mt-5 space-y-3 border-t border-[#EDF0F5] pt-5">
              <label className="flex cursor-pointer items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#172033]">
                    Allow student self-signup
                  </p>
                  <p className="text-xs text-[#667085]">
                    Students can sign up and complete onboarding without an invite
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={form.allowStudentSelfSignup}
                  onChange={(e) =>
                    updateForm((prev) => ({
                      ...prev,
                      allowStudentSelfSignup: e.target.checked,
                    }))
                  }
                  className="size-4 accent-[#2563EB]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#172033]">
                    Require email verification
                  </p>
                  <p className="text-xs text-[#667085]">
                    Verify student email addresses before allowing session check-in
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={form.requireEmailVerification}
                  onChange={(e) =>
                    updateForm((prev) => ({
                      ...prev,
                      requireEmailVerification: e.target.checked,
                    }))
                  }
                  className="size-4 accent-[#2563EB]"
                />
              </label>
            </div>
          </section>

          <div className="flex justify-end">
            <button
              type="submit"
              className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] transition hover:bg-[#1D4ED8]"
            >
              <Save className="size-4" />
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
