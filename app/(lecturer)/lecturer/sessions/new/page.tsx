"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Info,
  LoaderCircle,
  LocateFixed,
  MapPin,
  Play,
  ShieldCheck,
} from "lucide-react";
import {
  INITIAL_COURSES,
  LecturerSession,
  loadStoredSessions,
  saveStoredSessions,
} from "@/lib/lecturer-data";

function StartSessionForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCourseId = searchParams.get("courseId") || INITIAL_COURSES[0].id;
  const initialTitle = searchParams.get("title") || "";
  const initialLocation = searchParams.get("location") || "";

  const [courseId, setCourseId] = useState(
    INITIAL_COURSES.some((c) => c.id === initialCourseId)
      ? initialCourseId
      : INITIAL_COURSES[0].id
  );
  const [classTitle, setClassTitle] = useState(
    initialTitle || "Web Development – Lab 2"
  );
  const [location, setLocation] = useState(
    initialLocation || "Lab 2, Computing Block"
  );
  const [radiusMeters, setRadiusMeters] = useState(100);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>({
    lat: 5.0333,
    lng: 7.9271,
  });
  const [gpsStatus, setGpsStatus] = useState<"captured" | "loading" | "error">(
    "captured"
  );
  const [gpsMessage, setGpsMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const selectedCourse =
    INITIAL_COURSES.find((c) => c.id === courseId) ?? INITIAL_COURSES[0];

  const handleCaptureLocation = () => {
    if (!navigator.geolocation) {
      setGpsStatus("error");
      setGpsMessage("Geolocation is not supported by this browser.");
      return;
    }

    setGpsStatus("loading");
    setGpsMessage("Acquiring GPS coordinates...");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: Number(pos.coords.latitude.toFixed(4)),
          lng: Number(pos.coords.longitude.toFixed(4)),
        });
        setGpsStatus("captured");
        setGpsMessage("Live GPS coordinates captured.");
      },
      () => {
        setGpsStatus("error");
        setGpsMessage(
          "Location access was denied. Enable browser location or use venue coordinates."
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleStartSession = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!coords || !classTitle.trim() || !location.trim()) return;

    setSubmitting(true);

    const newSession: LecturerSession = {
      id: `sess-${Date.now()}`,
      courseId: selectedCourse.id,
      courseCode: selectedCourse.code,
      courseTitle: selectedCourse.title,
      classTitle: classTitle.trim(),
      location: location.trim(),
      dateLabel: "Nov 27, 2026",
      timeLabel: new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }),
      status: "open",
      checkedInCount: 0,
      enrolledCount: selectedCourse.enrolledCount,
      venueLat: coords.lat,
      venueLng: coords.lng,
      radiusMeters,
      elapsedSeconds: 0,
      records: [],
    };

    const existing = loadStoredSessions();
    saveStoredSessions([newSession, ...existing]);

    window.setTimeout(() => {
      router.push(`/lecturer/sessions/${newSession.id}`);
    }, 400);
  };

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <Link
          href="/lecturer/sessions"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#667085] transition hover:text-[#172033]"
        >
          <ArrowLeft className="size-4" />
          Back to sessions
        </Link>

        <div className="mb-7">
          <p className="text-sm font-semibold text-[#2563EB]">Live geofenced check-in</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">
            Start New Session
          </h1>
          <p className="mt-1 text-sm text-[#667085]">
            Configure the class venue and geofence radius so nearby students can check in.
          </p>
        </div>

        <form
          onSubmit={handleStartSession}
          className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]"
        >
          <section className="space-y-5 rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:p-7">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#344054]">
                Select Course <span className="text-[#DC2626]">*</span>
              </span>
              <div className="relative">
                <BookOpen className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#2563EB]" />
                <select
                  value={courseId}
                  onChange={(e) => {
                    const nextCourse = INITIAL_COURSES.find((c) => c.id === e.target.value);
                    setCourseId(e.target.value);
                    if (nextCourse && !initialTitle) {
                      setClassTitle(`${nextCourse.title} – Lecture`);
                    }
                  }}
                  className="h-12 w-full appearance-none rounded-lg border border-[#D8DEE8] bg-white pl-10 pr-10 text-sm font-medium text-[#172033] outline-none transition focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                >
                  {INITIAL_COURSES.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.code} – {course.title} ({course.enrolledCount} students)
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#667085]" />
              </div>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#344054]">
                Class Title <span className="text-[#DC2626]">*</span>
              </span>
              <input
                required
                value={classTitle}
                onChange={(e) => setClassTitle(e.target.value)}
                placeholder="e.g. Web Development – Lab 2"
                className="h-12 w-full rounded-lg border border-[#D8DEE8] bg-white px-4 text-sm text-[#172033] outline-none transition placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#344054]">
                Location <span className="text-[#DC2626]">*</span>
              </span>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#98A2B3]" />
                <input
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Lab 2, Computing Block"
                  className="h-12 w-full rounded-lg border border-[#D8DEE8] bg-white pl-10 pr-4 text-sm text-[#172033] outline-none transition placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </div>
            </label>

            <div className="rounded-xl border border-[#EDF0F5] bg-[#F9FAFB] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#172033]">Geofence Radius</p>
                  <p className="mt-0.5 text-xs text-[#667085]">
                    Allowed check-in distance from your venue coordinates
                  </p>
                </div>
                <span className="rounded-lg bg-[#EEF4FF] px-3 py-1.5 text-sm font-bold text-[#2563EB]">
                  {radiusMeters} m
                </span>
              </div>

              <input
                type="range"
                min={10}
                max={1000}
                step={10}
                value={radiusMeters}
                onChange={(e) => setRadiusMeters(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer accent-[#2563EB]"
              />

              <div className="mt-1.5 flex items-center justify-between text-xs font-medium text-[#98A2B3]">
                <span>10 m</span>
                <span>500 m</span>
                <span>1,000 m</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {[50, 100, 200, 500].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setRadiusMeters(preset)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      radiusMeters === preset
                        ? "bg-[#2563EB] text-white"
                        : "border border-[#D8DEE8] bg-white text-[#526176] hover:bg-[#F5F7FA]"
                    }`}
                  >
                    {preset}m
                  </button>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-[#DCE7FA] bg-[#EEF4FF] px-3.5 py-2.5 text-xs font-medium text-[#1E40AF]">
                <Info className="size-4 shrink-0 text-[#2563EB]" />
                Students must be within {radiusMeters}m of this location to check in.
              </div>
            </div>
          </section>

          <aside className="h-fit space-y-4 rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2563EB]">
                <LocateFixed className="size-5" />
              </div>
              {gpsStatus === "captured" && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF8F1] px-2.5 py-1 text-xs font-bold text-[#16885A]">
                  <CheckCircle2 className="size-3.5" />
                  Captured
                </span>
              )}
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#172033]">Venue GPS Location</h2>
              <p className="mt-1 text-sm leading-6 text-[#667085]">
                Capture your current classroom coordinates to anchor the geofence.
              </p>
            </div>

            <div className="rounded-xl border border-[#E5EAF1] bg-[#F7F9FC] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#98A2B3]">
                Current Coordinates
              </p>
              {coords ? (
                <p className="mt-1.5 font-mono text-sm font-semibold text-[#172033]">
                  Lat: {coords.lat}, Lng: {coords.lng}
                </p>
              ) : (
                <p className="mt-1.5 text-sm text-[#667085]">No coordinates captured yet</p>
              )}
              {gpsMessage && (
                <p
                  className={`mt-2 text-xs font-medium ${
                    gpsStatus === "error" ? "text-[#DC2626]" : "text-[#16885A]"
                  }`}
                >
                  {gpsMessage}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleCaptureLocation}
              disabled={gpsStatus === "loading"}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#D8DEE8] bg-white text-sm font-semibold text-[#344054] transition hover:bg-[#F7F8FA] disabled:opacity-60"
            >
              {gpsStatus === "loading" ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" />
                  Capturing GPS...
                </>
              ) : (
                <>
                  <LocateFixed className="size-4" />
                  Refresh Current Location
                </>
              )}
            </button>

            <div className="flex items-start gap-3 rounded-lg bg-[#F7F9FC] p-3">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#16885A]" />
              <p className="text-xs leading-5 text-[#667085]">
                Session opens immediately for {selectedCourse.code} ({selectedCourse.enrolledCount}{" "}
                enrolled students).
              </p>
            </div>

            <button
              type="submit"
              disabled={submitting || !coords}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.20)] transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" />
                  Opening session...
                </>
              ) : (
                <>
                  <Play className="size-4 fill-current" />
                  Start Session
                </>
              )}
            </button>
          </aside>
        </form>
      </div>
    </main>
  );
}

export default function StartNewSessionPage() {
  return (
    <Suspense
      fallback={
        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-[1120px] text-sm text-[#667085]">
            Loading session form...
          </div>
        </main>
      }
    >
      <StartSessionForm />
    </Suspense>
  );
}
