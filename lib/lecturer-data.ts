import { useSyncExternalStore } from "react";

export interface LecturerCourse {
  id: string;
  code: string;
  title: string;
  department: string;
  level: string;
  enrolledCount: number;
  sessionsCount: number;
  attendanceRate: number;
  trendDelta: number;
  accentColor: string;
  iconBg: string;
  iconColor: string;
}

export interface CheckedInStudent {
  id: string;
  name: string;
  initials: string;
  matricNo: string;
  checkedInAt: string;
  distanceMeters: number;
}

export interface LecturerSession {
  id: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  classTitle: string;
  location: string;
  dateLabel: string;
  timeLabel: string;
  status: "open" | "closed";
  checkedInCount: number;
  enrolledCount: number;
  venueLat: number;
  venueLng: number;
  radiusMeters: number;
  elapsedSeconds: number;
  records: CheckedInStudent[];
}

export interface ScheduledClass {
  id: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  title: string;
  scheduledDate: string;
  scheduledTime: string;
  location: string;
}

export interface CourseStudentStat {
  id: string;
  name: string;
  initials: string;
  matricNo: string;
  attended: number;
  totalSessions: number;
}

export const LECTURER_PROFILE = {
  name: "Dr. Udo James",
  initials: "UJ",
  role: "Lecturer",
  department: "Department of Computer Science",
  email: "udo.james@university.edu",
};

export const INITIAL_COURSES: LecturerCourse[] = [
  {
    id: "cs301",
    code: "CS301",
    title: "Web Development",
    department: "Computer Science",
    level: "300 Level",
    enrolledCount: 38,
    sessionsCount: 12,
    attendanceRate: 88,
    trendDelta: 4,
    accentColor: "bg-[#2563EB]",
    iconBg: "bg-[#EEF4FF]",
    iconColor: "text-[#2563EB]",
  },
  {
    id: "cs201",
    code: "CS201",
    title: "Database Systems",
    department: "Computer Science",
    level: "200 Level",
    enrolledCount: 30,
    sessionsCount: 8,
    attendanceRate: 76,
    trendDelta: -2,
    accentColor: "bg-[#7C3AED]",
    iconBg: "bg-[#F1EEFF]",
    iconColor: "text-[#7C3AED]",
  },
  {
    id: "is101",
    code: "IS101",
    title: "Introduction to IS",
    department: "Information Systems",
    level: "100 Level",
    enrolledCount: 44,
    sessionsCount: 5,
    attendanceRate: 92,
    trendDelta: 6,
    accentColor: "bg-[#16885A]",
    iconBg: "bg-[#EAF8F1]",
    iconColor: "text-[#16885A]",
  },
  {
    id: "cs401",
    code: "CS401",
    title: "Computer Networks",
    department: "Computer Science",
    level: "400 Level",
    enrolledCount: 32,
    sessionsCount: 3,
    attendanceRate: 88,
    trendDelta: 3,
    accentColor: "bg-[#E98532]",
    iconBg: "bg-[#FFF2E8]",
    iconColor: "text-[#D97725]",
  },
];

const SAMPLE_STUDENTS_CS301: CheckedInStudent[] = [
  { id: "st-1", name: "Akpan, Emmanuel", initials: "AE", matricNo: "IS/22/1045", checkedInAt: "10:05 AM", distanceMeters: 14 },
  { id: "st-2", name: "Ita, Promise", initials: "IP", matricNo: "IS/22/1078", checkedInAt: "10:06 AM", distanceMeters: 22 },
  { id: "st-3", name: "Udoh, Destiny", initials: "UD", matricNo: "IS/22/1012", checkedInAt: "10:07 AM", distanceMeters: 18 },
  { id: "st-4", name: "Mfon, Esther", initials: "ME", matricNo: "IS/22/1090", checkedInAt: "10:08 AM", distanceMeters: 31 },
  { id: "st-5", name: "Bassey, Daniel", initials: "BD", matricNo: "CS/22/1034", checkedInAt: "10:09 AM", distanceMeters: 27 },
  { id: "st-6", name: "Ekanem, Victoria", initials: "EV", matricNo: "CS/22/1051", checkedInAt: "10:11 AM", distanceMeters: 42 },
  { id: "st-7", name: "Okafor, Chinedu", initials: "OC", matricNo: "CS/22/1089", checkedInAt: "10:12 AM", distanceMeters: 19 },
  { id: "st-8", name: "Adebayo, Tolu", initials: "AT", matricNo: "CS/22/1016", checkedInAt: "10:14 AM", distanceMeters: 35 },
  { id: "st-9", name: "Nwosu, Kelechi", initials: "NK", matricNo: "IS/22/1102", checkedInAt: "10:15 AM", distanceMeters: 28 },
  { id: "st-10", name: "Yusuf, Amina", initials: "YA", matricNo: "CS/22/1063", checkedInAt: "10:17 AM", distanceMeters: 11 },
  { id: "st-11", name: "Okonkwo, Brian", initials: "OB", matricNo: "CS/22/1022", checkedInAt: "10:19 AM", distanceMeters: 46 },
  { id: "st-12", name: "Eze, Chioma", initials: "EC", matricNo: "IS/22/1094", checkedInAt: "10:21 AM", distanceMeters: 25 },
];

const SAMPLE_STUDENTS_CS201: CheckedInStudent[] = [
  { id: "st-21", name: "Suleiman, Fatima", initials: "SF", matricNo: "CS/23/2011", checkedInAt: "11:02 AM", distanceMeters: 16 },
  { id: "st-22", name: "Chukwu, Samuel", initials: "CS", matricNo: "CS/23/2044", checkedInAt: "11:04 AM", distanceMeters: 29 },
  { id: "st-23", name: "Lawal, Ibrahim", initials: "LI", matricNo: "CS/23/2019", checkedInAt: "11:05 AM", distanceMeters: 21 },
  { id: "st-24", name: "Essien, Grace", initials: "EG", matricNo: "IS/23/2087", checkedInAt: "11:08 AM", distanceMeters: 37 },
  { id: "st-25", name: "Oluwafemi, David", initials: "OD", matricNo: "CS/23/2065", checkedInAt: "11:10 AM", distanceMeters: 12 },
];

export const INITIAL_SESSIONS: LecturerSession[] = [
  {
    id: "sess-cs301-live",
    courseId: "cs301",
    courseCode: "CS301",
    courseTitle: "Web Development",
    classTitle: "Web Development – Lab 2",
    location: "Lab 2, Computing Block",
    dateLabel: "Nov 27, 2026",
    timeLabel: "10:00 AM",
    status: "open",
    checkedInCount: 12,
    enrolledCount: 38,
    venueLat: 5.0333,
    venueLng: 7.9271,
    radiusMeters: 100,
    elapsedSeconds: 1476,
    records: SAMPLE_STUDENTS_CS301,
  },
  {
    id: "sess-cs201-live",
    courseId: "cs201",
    courseCode: "CS201",
    courseTitle: "Database Systems",
    classTitle: "Database Systems – Normalization",
    location: "Lecture Theatre 1",
    dateLabel: "Nov 27, 2026",
    timeLabel: "11:00 AM",
    status: "open",
    checkedInCount: 23,
    enrolledCount: 30,
    venueLat: 5.0341,
    venueLng: 7.9284,
    radiusMeters: 100,
    elapsedSeconds: 840,
    records: SAMPLE_STUDENTS_CS201,
  },
  {
    id: "sess-cs301-oct18",
    courseId: "cs301",
    courseCode: "CS301",
    courseTitle: "Web Development",
    classTitle: "REST APIs & Server Actions",
    location: "Lab 2, Computing Block",
    dateLabel: "Oct 18, 2026",
    timeLabel: "10:00 AM",
    status: "closed",
    checkedInCount: 34,
    enrolledCount: 38,
    venueLat: 5.0333,
    venueLng: 7.9271,
    radiusMeters: 100,
    elapsedSeconds: 5400,
    records: SAMPLE_STUDENTS_CS301,
  },
  {
    id: "sess-cs301-oct11",
    courseId: "cs301",
    courseCode: "CS301",
    courseTitle: "Web Development",
    classTitle: "React State & Hooks",
    location: "Lab 2, Computing Block",
    dateLabel: "Oct 11, 2026",
    timeLabel: "10:00 AM",
    status: "closed",
    checkedInCount: 33,
    enrolledCount: 38,
    venueLat: 5.0333,
    venueLng: 7.9271,
    radiusMeters: 100,
    elapsedSeconds: 5400,
    records: SAMPLE_STUDENTS_CS301.slice(0, 10),
  },
  {
    id: "sess-cs301-oct04",
    courseId: "cs301",
    courseCode: "CS301",
    courseTitle: "Web Development",
    classTitle: "TypeScript Foundations",
    location: "Lecture Theatre 2",
    dateLabel: "Oct 04, 2026",
    timeLabel: "10:00 AM",
    status: "closed",
    checkedInCount: 32,
    enrolledCount: 38,
    venueLat: 5.0335,
    venueLng: 7.9269,
    radiusMeters: 100,
    elapsedSeconds: 5400,
    records: SAMPLE_STUDENTS_CS301.slice(0, 9),
  },
  {
    id: "sess-is101-sep27",
    courseId: "is101",
    courseCode: "IS101",
    courseTitle: "Introduction to IS",
    classTitle: "Enterprise Systems Overview",
    location: "Main Auditorium",
    dateLabel: "Sep 27, 2026",
    timeLabel: "09:00 AM",
    status: "closed",
    checkedInCount: 41,
    enrolledCount: 44,
    venueLat: 5.0329,
    venueLng: 7.9275,
    radiusMeters: 150,
    elapsedSeconds: 5400,
    records: SAMPLE_STUDENTS_CS301.slice(0, 8),
  },
  {
    id: "sess-cs201-sep20",
    courseId: "cs201",
    courseCode: "CS201",
    courseTitle: "Database Systems",
    classTitle: "SQL Joins & Indexing",
    location: "Lecture Theatre 1",
    dateLabel: "Sep 20, 2026",
    timeLabel: "11:00 AM",
    status: "closed",
    checkedInCount: 24,
    enrolledCount: 30,
    venueLat: 5.0341,
    venueLng: 7.9284,
    radiusMeters: 100,
    elapsedSeconds: 5400,
    records: SAMPLE_STUDENTS_CS201,
  },
];

export const INITIAL_SCHEDULED_CLASSES: ScheduledClass[] = [
  {
    id: "cls-1",
    courseId: "cs301",
    courseCode: "CS301",
    courseTitle: "Web Development",
    title: "Authentication & Middleware Lab",
    scheduledDate: "2026-11-28",
    scheduledTime: "10:00",
    location: "Lab 2, Computing Block",
  },
  {
    id: "cls-2",
    courseId: "cs201",
    courseCode: "CS201",
    courseTitle: "Database Systems",
    title: "Transactions & Concurrency Control",
    scheduledDate: "2026-11-29",
    scheduledTime: "11:00",
    location: "Lecture Theatre 1",
  },
  {
    id: "cls-3",
    courseId: "is101",
    courseCode: "IS101",
    courseTitle: "Introduction to IS",
    title: "Information Security Basics",
    scheduledDate: "2026-11-30",
    scheduledTime: "09:00",
    location: "Main Auditorium",
  },
  {
    id: "cls-4",
    courseId: "cs401",
    courseCode: "CS401",
    courseTitle: "Computer Networks",
    title: "TCP/IP Routing Lab",
    scheduledDate: "2026-12-01",
    scheduledTime: "14:00",
    location: "Networking Lab 4",
  },
];

export const COURSE_STUDENT_STATS: Record<string, CourseStudentStat[]> = {
  cs301: [
    { id: "st-1", name: "Akpan, Emmanuel", initials: "AE", matricNo: "IS/22/1045", attended: 12, totalSessions: 12 },
    { id: "st-2", name: "Ita, Promise", initials: "IP", matricNo: "IS/22/1078", attended: 11, totalSessions: 12 },
    { id: "st-3", name: "Udoh, Destiny", initials: "UD", matricNo: "IS/22/1012", attended: 11, totalSessions: 12 },
    { id: "st-4", name: "Mfon, Esther", initials: "ME", matricNo: "IS/22/1090", attended: 10, totalSessions: 12 },
    { id: "st-5", name: "Bassey, Daniel", initials: "BD", matricNo: "CS/22/1034", attended: 9, totalSessions: 12 },
    { id: "st-6", name: "Ekanem, Victoria", initials: "EV", matricNo: "CS/22/1051", attended: 8, totalSessions: 12 },
  ],
  cs201: [
    { id: "st-21", name: "Suleiman, Fatima", initials: "SF", matricNo: "CS/23/2011", attended: 8, totalSessions: 8 },
    { id: "st-22", name: "Chukwu, Samuel", initials: "CS", matricNo: "CS/23/2044", attended: 6, totalSessions: 8 },
    { id: "st-23", name: "Lawal, Ibrahim", initials: "LI", matricNo: "CS/23/2019", attended: 7, totalSessions: 8 },
    { id: "st-24", name: "Essien, Grace", initials: "EG", matricNo: "IS/23/2087", attended: 5, totalSessions: 8 },
  ],
  is101: [
    { id: "st-31", name: "Peters, Blessing", initials: "PB", matricNo: "IS/24/3012", attended: 5, totalSessions: 5 },
    { id: "st-32", name: "Umana, Godwin", initials: "UG", matricNo: "IS/24/3045", attended: 5, totalSessions: 5 },
    { id: "st-33", name: "Okon, Mercy", initials: "OM", matricNo: "IS/24/3078", attended: 4, totalSessions: 5 },
  ],
  cs401: [
    { id: "st-41", name: "Ojo, Temitope", initials: "OT", matricNo: "CS/21/4008", attended: 3, totalSessions: 3 },
    { id: "st-42", name: "Nwachukwu, Victor", initials: "NV", matricNo: "CS/21/4019", attended: 3, totalSessions: 3 },
    { id: "st-43", name: "Bello, Zainab", initials: "BZ", matricNo: "CS/21/4033", attended: 2, totalSessions: 3 },
  ],
};

const SESSIONS_STORAGE_KEY = "byteattend_lecturer_sessions_v1";
const SCHEDULE_STORAGE_KEY = "byteattend_lecturer_schedule_v1";
const SESSIONS_EVENT = "byteattend-sessions-change";
const SCHEDULE_EVENT = "byteattend-schedule-change";

let cachedSessionsRaw: string | null | undefined;
let cachedSessionsVal: LecturerSession[] = INITIAL_SESSIONS;

function getSessionsSnapshot(): LecturerSession[] {
  if (typeof window === "undefined") return INITIAL_SESSIONS;
  try {
    const raw = window.localStorage.getItem(SESSIONS_STORAGE_KEY);
    if (raw === cachedSessionsRaw) return cachedSessionsVal;
    cachedSessionsRaw = raw;
    if (!raw) {
      cachedSessionsVal = INITIAL_SESSIONS;
      return cachedSessionsVal;
    }
    const parsed = JSON.parse(raw) as LecturerSession[];
    cachedSessionsVal =
      Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_SESSIONS;
    return cachedSessionsVal;
  } catch {
    return INITIAL_SESSIONS;
  }
}

function getServerSessionsSnapshot(): LecturerSession[] {
  return INITIAL_SESSIONS;
}

function subscribeSessions(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(SESSIONS_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(SESSIONS_EVENT, handler);
  };
}

export function useStoredSessions(): LecturerSession[] {
  return useSyncExternalStore(
    subscribeSessions,
    getSessionsSnapshot,
    getServerSessionsSnapshot
  );
}

export function loadStoredSessions(): LecturerSession[] {
  return getSessionsSnapshot();
}

export function saveStoredSessions(sessions: LecturerSession[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(sessions);
    window.localStorage.setItem(SESSIONS_STORAGE_KEY, raw);
    cachedSessionsRaw = raw;
    cachedSessionsVal = sessions;
    window.dispatchEvent(new Event(SESSIONS_EVENT));
  } catch {
    // Ignore storage quota errors in prototype mode
  }
}

let cachedScheduleRaw: string | null | undefined;
let cachedScheduleVal: ScheduledClass[] = INITIAL_SCHEDULED_CLASSES;

function getScheduleSnapshot(): ScheduledClass[] {
  if (typeof window === "undefined") return INITIAL_SCHEDULED_CLASSES;
  try {
    const raw = window.localStorage.getItem(SCHEDULE_STORAGE_KEY);
    if (raw === cachedScheduleRaw) return cachedScheduleVal;
    cachedScheduleRaw = raw;
    if (!raw) {
      cachedScheduleVal = INITIAL_SCHEDULED_CLASSES;
      return cachedScheduleVal;
    }
    const parsed = JSON.parse(raw) as ScheduledClass[];
    cachedScheduleVal = Array.isArray(parsed) ? parsed : INITIAL_SCHEDULED_CLASSES;
    return cachedScheduleVal;
  } catch {
    return INITIAL_SCHEDULED_CLASSES;
  }
}

function getServerScheduleSnapshot(): ScheduledClass[] {
  return INITIAL_SCHEDULED_CLASSES;
}

function subscribeSchedule(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(SCHEDULE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(SCHEDULE_EVENT, handler);
  };
}

export function useStoredSchedule(): ScheduledClass[] {
  return useSyncExternalStore(
    subscribeSchedule,
    getScheduleSnapshot,
    getServerScheduleSnapshot
  );
}

export function saveStoredSchedule(classes: ScheduledClass[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(classes);
    window.localStorage.setItem(SCHEDULE_STORAGE_KEY, raw);
    cachedScheduleRaw = raw;
    cachedScheduleVal = classes;
    window.dispatchEvent(new Event(SCHEDULE_EVENT));
  } catch {
    // Ignore storage quota errors in prototype mode
  }
}

export function formatDuration(totalSeconds: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  return [hrs, mins, secs].map((val) => String(val).padStart(2, "0")).join(":");
}

export function formatScheduleDate(dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatTime24To12(timeStr: string): string {
  const [hStr, mStr] = timeStr.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return timeStr;
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 || 12;
  return `${String(hour12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${period}`;
}

export function getAttendanceBadgeClasses(rate: number): string {
  if (rate >= 80) {
    return "bg-[#EAF8F1] text-[#16885A]";
  }
  if (rate >= 65) {
    return "bg-[#FFF2E8] text-[#C56A1A]";
  }
  return "bg-[#FEECEC] text-[#C93636]";
}
