"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, LoaderCircle, MapPin, Navigation, ShieldCheck } from "lucide-react";

type CheckStatus = "idle" | "loading" | "success" | "error";

export default function SessionDetailPage() {
  const [status, setStatus] = useState<CheckStatus>("idle");
  const [message, setMessage] = useState("");

  const handleCheckIn = () => {
    if (!navigator.geolocation) {
      setStatus("error");
      setMessage("Location services are not supported by this browser.");
      return;
    }

    setStatus("loading");
    setMessage("Getting your location...");
    navigator.geolocation.getCurrentPosition(
      () => {
        setStatus("success");
        setMessage("Attendance recorded successfully!");
      },
      () => {
        setStatus("error");
        setMessage("Location access is required to record attendance.");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <Link href="/sessions" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#667085]">
          <ArrowLeft className="size-4" />
          Back to sessions
        </Link>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563EB]">CSC 301</p>
                <h1 className="mt-2 text-2xl font-bold tracking-tight">Data Structures & Algorithms</h1>
              </div>
              <span className="rounded-full bg-[#EAF8F1] px-3 py-1.5 text-xs font-bold text-[#16885A]">Live</span>
            </div>

            <div className="mt-7 grid gap-4 border-y border-[#EDF0F5] py-5 sm:grid-cols-3">
              {[
                ["Lecturer", "Dr. Adewale"],
                ["Time", "10:00 - 11:30 AM"],
                ["Session", "Week 9 Lecture"],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs font-medium text-[#98A2B3]">{label}</p>
                  <p className="mt-1 text-sm font-semibold">{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold">Attendance location</p>
              <div className="mt-3 flex h-[280px] items-center justify-center rounded-xl border border-[#E5EAF1] bg-[#F7F9FC] sm:h-[340px]">
                <div className="text-center">
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2563EB]">
                    <MapPin className="size-6" />
                  </div>
                  <p className="mt-3 text-sm font-bold">Lecture Theatre 2</p>
                  <p className="mt-1 text-xs text-[#98A2B3]">Geofence radius: 100 meters</p>
                </div>
              </div>
            </div>
          </section>

          <aside className="h-fit rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:p-6">
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2563EB]">
              <Navigation className="size-5" />
            </div>
            <h2 className="mt-4 text-lg font-bold">Check in to class</h2>
            <p className="mt-2 text-sm leading-6 text-[#667085]">
              You must be inside the geofence and allow location access.
            </p>

            <div className="mt-5 flex items-start gap-3 rounded-lg bg-[#F7F9FC] p-3">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#16885A]" />
              <p className="text-xs leading-5 text-[#667085]">
                Your location is used only to verify attendance.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCheckIn}
              disabled={status === "loading" || status === "success"}
              className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "loading" ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" />
                  Verifying location...
                </>
              ) : status === "success" ? (
                <>
                  <CheckCircle2 className="size-4" />
                  Attendance recorded
                </>
              ) : (
                "Check in now"
              )}
            </button>

            {message && (
              <p className={`mt-3 text-center text-sm font-medium ${status === "error" ? "text-[#DC2626]" : "text-[#16885A]"}`}>
                {message}
              </p>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
