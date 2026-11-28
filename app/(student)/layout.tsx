"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BarChart3,
  Bell,
  CalendarDays,
  GraduationCap,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Sessions", href: "/sessions", icon: CalendarDays },
  { label: "Attendance", href: "/attendance", icon: BarChart3 },
];

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#172033]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[224px] border-r border-[#E5EAF1] bg-white lg:block">
        <div className="flex h-[76px] items-center gap-3 border-b border-[#EDF0F5] px-6">
          <div className="flex size-9 items-center justify-center rounded-xl bg-[#2563EB] text-white">
            <GraduationCap className="size-5" strokeWidth={2.2} />
          </div>
          <span className="text-lg font-bold tracking-tight">ByteAttend</span>
        </div>

        <nav className="space-y-1 px-3 py-5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-[#667085] transition hover:bg-[#F7F8FA] hover:text-[#344054]"
              >
                <Icon className="size-[18px]" strokeWidth={2} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-5 left-3 right-3 border-t border-[#EDF0F5] pt-4">
          <div className="flex items-center gap-3 rounded-lg px-2 py-2">
            <div className="flex size-9 items-center justify-center rounded-full bg-[#173F9A] text-xs font-bold text-white">
              OA
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">Olivia Anderson</p>
              <p className="text-xs text-[#98A2B3]">CSC/2024/001</p>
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
          <aside className="relative h-full w-[280px] bg-white shadow-xl">
            <div className="flex h-[76px] items-center justify-between border-b border-[#EDF0F5] px-5">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                  <GraduationCap className="size-5" />
                </div>
                <span className="text-lg font-bold">ByteAttend</span>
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
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-[#667085]"
                  >
                    <Icon className="size-[18px]" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      <div className="lg:pl-[224px]">
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-[#E5EAF1] bg-white px-4 sm:px-6 lg:h-[76px] lg:px-8">
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
            className="flex size-10 items-center justify-center rounded-lg border border-[#E5EAF1] text-[#667085] lg:hidden"
          >
            <Menu className="size-5" />
          </button>
          <p className="hidden text-sm font-medium text-[#98A2B3] lg:block">
            Monday, November 27
          </p>
          <div className="ml-auto flex items-center gap-3">
            <button
              type="button"
              aria-label="Notifications"
              className="relative flex size-10 items-center justify-center rounded-lg border border-[#E5EAF1] text-[#667085]"
            >
              <Bell className="size-[18px]" />
              <span className="absolute right-[9px] top-[8px] size-2 rounded-full border-2 border-white bg-[#EF4444]" />
            </button>
            <div className="flex size-10 items-center justify-center rounded-full bg-[#173F9A] text-xs font-bold text-white lg:hidden">
              OA
            </div>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
