"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CalendarClock,
  CalendarPlus,
  CheckCircle2,
  ChevronDown,
  Clock3,
  MapPin,
  Play,
  Trash2,
} from "lucide-react";
import {
  INITIAL_COURSES,
  ScheduledClass,
  formatScheduleDate,
  formatTime24To12,
  saveStoredSchedule,
  useStoredSchedule,
} from "@/lib/lecturer-data";

export default function LecturerSchedulePage() {
  const classes = useStoredSchedule();
  const [courseFilter, setCourseFilter] = useState("all");

  const [courseId, setCourseId] = useState(INITIAL_COURSES[0].id);
  const [title, setTitle] = useState("");
  const [scheduledDate, setScheduledDate] = useState("2026-12-02");
  const [scheduledTime, setScheduledTime] = useState("10:00");
  const [location, setLocation] = useState("");
  const [createdBanner, setCreatedBanner] = useState(false);

  const handleScheduleClass = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim() || !location.trim() || !scheduledDate || !scheduledTime) return;

    const course = INITIAL_COURSES.find((c) => c.id === courseId) ?? INITIAL_COURSES[0];

    const newClass: ScheduledClass = {
      id: `cls-${Date.now()}`,
      courseId: course.id,
      courseCode: course.code,
      courseTitle: course.title,
      title: title.trim(),
      scheduledDate,
      scheduledTime,
      location: location.trim(),
    };

    const updated = [newClass, ...classes];
    saveStoredSchedule(updated);
    setTitle("");
    setLocation("");
    setCreatedBanner(true);
    window.setTimeout(() => setCreatedBanner(false), 3500);
  };

  const handleDelete = (id: string) => {
    const updated = classes.filter((item) => item.id !== id);
    saveStoredSchedule(updated);
  };

  const visibleClasses =
    courseFilter === "all"
      ? classes
      : classes.filter((item) => item.courseId === courseFilter);

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1120px]">
        <div className="mb-7">
          <p className="text-sm font-semibold text-[#2563EB]">Timetable management</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-[28px]">
            Class Schedule
          </h1>
          <p className="mt-1 text-sm text-[#667085]">
            Schedule upcoming lectures and launch attendance sessions directly from your timetable.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <section className="space-y-4">
            <div className="flex flex-col gap-3 rounded-xl border border-[#E5EAF1] bg-white p-4 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-bold text-[#172033]">
                  Upcoming Classes ({visibleClasses.length})
                </h2>
                <p className="text-xs text-[#667085]">
                  Click Start Session when you arrive at the venue
                </p>
              </div>

              <div className="relative sm:w-56">
                <select
                  value={courseFilter}
                  onChange={(e) => setCourseFilter(e.target.value)}
                  className="h-10 w-full appearance-none rounded-lg border border-[#D8DEE8] bg-white px-3.5 pr-9 text-sm text-[#172033] outline-none focus:border-[#2563EB]"
                >
                  <option value="all">All courses</option>
                  {INITIAL_COURSES.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.code} – {course.title}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#667085]" />
              </div>
            </div>

            {visibleClasses.length > 0 ? (
              <div className="space-y-3">
                {visibleClasses.map((cls) => (
                  <article
                    key={cls.id}
                    className="rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)]"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <span className="inline-flex rounded-full bg-[#EEF4FF] px-2.5 py-1 text-xs font-bold text-[#2563EB]">
                          {cls.courseCode} · {cls.courseTitle}
                        </span>
                        <h3 className="mt-2.5 text-base font-bold text-[#172033]">
                          {cls.title}
                        </h3>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#667085]">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarClock className="size-3.5 text-[#98A2B3]" />
                            {formatScheduleDate(cls.scheduledDate)}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock3 className="size-3.5 text-[#98A2B3]" />
                            {formatTime24To12(cls.scheduledTime)}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="size-3.5 text-[#98A2B3]" />
                            {cls.location}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 sm:shrink-0">
                        <Link
                          href={`/lecturer/sessions/new?courseId=${encodeURIComponent(
                            cls.courseId
                          )}&title=${encodeURIComponent(cls.title)}&location=${encodeURIComponent(
                            cls.location
                          )}`}
                          className="flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white shadow-[0_6px_16px_rgba(37,99,235,0.18)] transition hover:bg-[#1D4ED8]"
                        >
                          <Play className="size-3.5 fill-current" />
                          Start Session
                        </Link>
                        <button
                          type="button"
                          aria-label={`Remove ${cls.title}`}
                          onClick={() => handleDelete(cls.id)}
                          className="flex size-10 items-center justify-center rounded-lg border border-[#E5EAF1] text-[#98A2B3] transition hover:border-[#FECACA] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-[#E5EAF1] bg-white py-14 text-center shadow-[0_4px_14px_rgba(23,32,51,0.04)]">
                <CalendarClock className="mx-auto size-8 text-[#98A2B3]" />
                <p className="mt-3 font-semibold text-[#172033]">No scheduled classes</p>
                <p className="mt-1 text-sm text-[#667085]">
                  Use the form to add a new lecture or lab session.
                </p>
              </div>
            )}
          </section>

          <aside className="h-fit rounded-xl border border-[#E5EAF1] bg-white p-5 shadow-[0_4px_14px_rgba(23,32,51,0.04)] sm:p-6">
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#2563EB]">
              <CalendarPlus className="size-5" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#172033]">Schedule a Class</h2>
            <p className="mt-1 text-sm text-[#667085]">
              Add a class to your course timetable.
            </p>

            {createdBanner && (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#CBEBD9] bg-[#EAF8F1] px-3.5 py-2.5 text-xs font-semibold text-[#16885A]">
                <CheckCircle2 className="size-4 shrink-0" />
                Class scheduled and added to your list.
              </div>
            )}

            <form onSubmit={handleScheduleClass} className="mt-5 space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Course <span className="text-[#DC2626]">*</span>
                </span>
                <div className="relative">
                  <select
                    value={courseId}
                    onChange={(e) => setCourseId(e.target.value)}
                    className="h-11 w-full appearance-none rounded-lg border border-[#D8DEE8] bg-white px-3.5 pr-9 text-sm text-[#172033] outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                  >
                    {INITIAL_COURSES.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.code} – {course.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#667085]" />
                </div>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Class Title <span className="text-[#DC2626]">*</span>
                </span>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Week 10 Lecture – APIs"
                  className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white px-3.5 text-sm text-[#172033] outline-none placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                    Date <span className="text-[#DC2626]">*</span>
                  </span>
                  <input
                    required
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white px-3 text-sm text-[#172033] outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                    Time <span className="text-[#DC2626]">*</span>
                  </span>
                  <input
                    required
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white px-3 text-sm text-[#172033] outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#344054]">
                  Location / Venue <span className="text-[#DC2626]">*</span>
                </span>
                <input
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Lab 2, Computing Block"
                  className="h-11 w-full rounded-lg border border-[#D8DEE8] bg-white px-3.5 text-sm text-[#172033] outline-none placeholder:text-[#ADB5C2] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/10"
                />
              </label>

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)] transition hover:bg-[#1D4ED8]"
              >
                <CalendarPlus className="size-4" />
                Schedule Class
              </button>
            </form>
          </aside>
        </div>
      </div>
    </main>
  );
}
