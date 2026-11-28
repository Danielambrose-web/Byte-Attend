"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bell,
  CalendarClock,
  CalendarDays,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Plus,
  X,
} from "lucide-react";
import { LECTURER_PROFILE } from "@/lib/lecturer-data";

const navItems = [
  { label: "Dashboard", href: "/lecturer/dashboard", icon: LayoutDashboard },
  { label: "Sessions", href: "/lecturer/sessions", icon: CalendarDays },
  { label: "Schedule", href: "/lecturer/schedule", icon: CalendarClock },
];

export default function LecturerLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const isNavActive = (href: string) => {
    if (href === "/lecturer/dashboard") {
      return pathname === href || pathname.startsWith("/lecturer/courses");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#172033]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[224px] border-r border-[#E5EAF1] bg-white lg:block">
        <div className="flex h-[76px] items-center gap-3 border-b border-[#EDF0F5] px-6">
          <div className="flex size-9 items-center justify-center rounded-xl bg-[#2563EB] text-white">
            <GraduationCap className="size-5" strokeWidth={2.2} />
          </div>
          <div>
            <span className="block text-lg font-bold leading-none tracking-tight">ByteAttend</span>
            <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#98A2B3]">
              Lecturer Portal
            </span>
          </div>
        </div>

        <nav className="space-y-1 px-3 py-5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold transition ${
                  active
                    ? "bg-[#EEF4FF] text-[#2563EB]"
                    : "text-[#667085] hover:bg-[#F7F8FA] hover:text-[#344054]"
                }`}
              >
                <Icon className="size-[18px]" strokeWidth={2} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-3">
          <Link
            href="/lecturer/sessions/new"
            className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] transition hover:bg-[#1D4ED8]"
          >
            <Plus className="size-4" />
            Start Session
          </Link>
        </div>

        <div className="absolute bottom-5 left-3 right-3 border-t border-[#EDF0F5] pt-4">
          <div className="flex items-center gap-3 rounded-lg px-2 py-2">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#173F9A] text-xs font-bold text-white">
              {LECTURER_PROFILE.initials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{LECTURER_PROFILE.name}</p>
              <p className="truncate text-xs text-[#98A2B3]">{LECTURER_PROFILE.role}</p>
            </div>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-[#172033]/35"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="relative flex h-full w-[280px] flex-col bg-white shadow-xl">
            <div className="flex h-[76px] items-center justify-between border-b border-[#EDF0F5] px-5">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                  <GraduationCap className="size-5" />
                </div>
                <div>
                  <span className="block text-lg font-bold leading-none">ByteAttend</span>
                  <span className="mt-1 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#98A2B3]">
                    Lecturer Portal
                  </span>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="flex size-9 items-center justify-center rounded-lg text-[#667085]"
              >
                <X className="size-5" />
              </button>
            </div>

            <nav className="space-y-1 px-3 py-5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isNavActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold transition ${
                      active
                        ? "bg-[#EEF4FF] text-[#2563EB]"
                        : "text-[#667085] hover:bg-[#F7F8FA] hover:text-[#344054]"
                    }`}
                  >
                    <Icon className="size-[18px]" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="px-3">
              <Link
                href="/lecturer/sessions/new"
                onClick={() => setMenuOpen(false)}
                className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)]"
              >
                <Plus className="size-4" />
                Start Session
              </Link>
            </div>

            <div className="mt-auto border-t border-[#EDF0F5] p-4">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-full bg-[#173F9A] text-xs font-bold text-white">
                  {LECTURER_PROFILE.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{LECTURER_PROFILE.name}</p>
                  <p className="truncate text-xs text-[#98A2B3]">{LECTURER_PROFILE.department}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}

      <div className="lg:pl-[224px]">
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-[#E5EAF1] bg-white px-4 sm:px-6 lg:h-[76px] lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="flex size-10 items-center justify-center rounded-lg border border-[#E5EAF1] text-[#667085] lg:hidden"
            >
              <Menu className="size-5" />
            </button>
            <p className="hidden text-sm font-medium text-[#98A2B3] lg:block">
              Friday, November 27 · {LECTURER_PROFILE.department}
            </p>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <span className="hidden rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-bold text-[#2563EB] sm:inline-flex">
              {LECTURER_PROFILE.role}
            </span>
            <button
              type="button"
              aria-label="Notifications"
              className="relative flex size-10 items-center justify-center rounded-lg border border-[#E5EAF1] text-[#667085] transition hover:bg-[#F7F8FA]"
            >
              <Bell className="size-[18px]" />
              <span className="absolute right-[9px] top-[8px] size-2 rounded-full border-2 border-white bg-[#EF4444]" />
            </button>
            <div className="flex size-10 items-center justify-center rounded-full bg-[#173F9A] text-xs font-bold text-white lg:hidden">
              {LECTURER_PROFILE.initials}
            </div>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
