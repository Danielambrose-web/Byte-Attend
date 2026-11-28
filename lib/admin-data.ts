import { useSyncExternalStore } from "react";

export interface AdminDepartment {
  id: string;
  name: string;
  faculty: string;
  hodName: string | null;
  hodEmail: string | null;
  hodStatus: "active" | "invited" | "unassigned";
  coursesCount: number;
  lecturersCount: number;
  studentsCount: number;
  attendanceRate: number;
}

export interface HodInvitation {
  id: string;
  email: string;
  name: string;
  departmentId: string;
  departmentName: string;
  faculty: string;
  status: "active" | "pending";
  sentAt: string;
}

export interface AdminSystemSettings {
  institutionName: string;
  institutionDomain: string;
  defaultGeofenceMeters: number;
  maxGeofenceMeters: number;
  attendanceThresholdPercent: number;
  allowStudentSelfSignup: boolean;
  requireEmailVerification: boolean;
}

export const SUPER_ADMIN_PROFILE = {
  name: "Super Admin",
  initials: "SA",
  role: "Super Admin",
  email: "admin@university.edu",
  institution: "ByteAttend University",
};

export const INITIAL_DEPARTMENTS: AdminDepartment[] = [
  {
    id: "dept-cs",
    name: "Computer Science",
    faculty: "Computing",
    hodName: "Dr. Ada Okafor",
    hodEmail: "ada.okafor@university.edu",
    hodStatus: "active",
    coursesCount: 12,
    lecturersCount: 14,
    studentsCount: 860,
    attendanceRate: 88,
  },
  {
    id: "dept-is",
    name: "Information Systems",
    faculty: "Computing",
    hodName: "Dr. Udo James",
    hodEmail: "udo.james@university.edu",
    hodStatus: "active",
    coursesCount: 10,
    lecturersCount: 11,
    studentsCount: 720,
    attendanceRate: 85,
  },
  {
    id: "dept-se",
    name: "Software Engineering",
    faculty: "Computing",
    hodName: "Dr. Sarah Okafor",
    hodEmail: "sarah.okafor@university.edu",
    hodStatus: "active",
    coursesCount: 8,
    lecturersCount: 10,
    studentsCount: 540,
    attendanceRate: 91,
  },
  {
    id: "dept-ds",
    name: "Data Science",
    faculty: "Computing",
    hodName: "Dr. Eze Nwosu",
    hodEmail: "eze.nwosu@university.edu",
    hodStatus: "active",
    coursesCount: 7,
    lecturersCount: 9,
    studentsCount: 450,
    attendanceRate: 82,
  },
  {
    id: "dept-math",
    name: "Mathematics",
    faculty: "Science",
    hodName: "Dr. Bello Mohammed",
    hodEmail: "bello.mohammed@university.edu",
    hodStatus: "active",
    coursesCount: 10,
    lecturersCount: 12,
    studentsCount: 680,
    attendanceRate: 79,
  },
  {
    id: "dept-phy",
    name: "Physics",
    faculty: "Science",
    hodName: "Prof. K. Adeyemi",
    hodEmail: "k.adeyemi@university.edu",
    hodStatus: "active",
    coursesCount: 9,
    lecturersCount: 10,
    studentsCount: 390,
    attendanceRate: 84,
  },
  {
    id: "dept-ee",
    name: "Electrical Engineering",
    faculty: "Engineering",
    hodName: "Dr. Chidi Obi",
    hodEmail: "chidi.obi@university.edu",
    hodStatus: "active",
    coursesCount: 11,
    lecturersCount: 11,
    studentsCount: 340,
    attendanceRate: 87,
  },
  {
    id: "dept-cyb",
    name: "Cybersecurity",
    faculty: "Computing",
    hodName: null,
    hodEmail: "hod.cyber@university.edu",
    hodStatus: "invited",
    coursesCount: 6,
    lecturersCount: 8,
    studentsCount: 270,
    attendanceRate: 86,
  },
];

export const INITIAL_HOD_INVITATIONS: HodInvitation[] = [
  {
    id: "inv-1",
    email: "ada.okafor@university.edu",
    name: "Dr. Ada Okafor",
    departmentId: "dept-cs",
    departmentName: "Computer Science",
    faculty: "Computing",
    status: "active",
    sentAt: "Sep 02, 2026",
  },
  {
    id: "inv-2",
    email: "udo.james@university.edu",
    name: "Dr. Udo James",
    departmentId: "dept-is",
    departmentName: "Information Systems",
    faculty: "Computing",
    status: "active",
    sentAt: "Sep 04, 2026",
  },
  {
    id: "inv-3",
    email: "sarah.okafor@university.edu",
    name: "Dr. Sarah Okafor",
    departmentId: "dept-se",
    departmentName: "Software Engineering",
    faculty: "Computing",
    status: "active",
    sentAt: "Sep 05, 2026",
  },
  {
    id: "inv-4",
    email: "eze.nwosu@university.edu",
    name: "Dr. Eze Nwosu",
    departmentId: "dept-ds",
    departmentName: "Data Science",
    faculty: "Computing",
    status: "active",
    sentAt: "Sep 08, 2026",
  },
  {
    id: "inv-5",
    email: "bello.mohammed@university.edu",
    name: "Dr. Bello Mohammed",
    departmentId: "dept-math",
    departmentName: "Mathematics",
    faculty: "Science",
    status: "active",
    sentAt: "Sep 10, 2026",
  },
  {
    id: "inv-6",
    email: "hod.cyber@university.edu",
    name: "Invited HOD (Pending)",
    departmentId: "dept-cyb",
    departmentName: "Cybersecurity",
    faculty: "Computing",
    status: "pending",
    sentAt: "Nov 25, 2026",
  },
];

export const INITIAL_ADMIN_SETTINGS: AdminSystemSettings = {
  institutionName: "ByteAttend University",
  institutionDomain: "university.edu",
  defaultGeofenceMeters: 100,
  maxGeofenceMeters: 1000,
  attendanceThresholdPercent: 75,
  allowStudentSelfSignup: true,
  requireEmailVerification: false,
};

const DEPTS_STORAGE_KEY = "byteattend_admin_departments_v1";
const INVITES_STORAGE_KEY = "byteattend_admin_hod_invites_v1";
const SETTINGS_STORAGE_KEY = "byteattend_admin_settings_v1";

const DEPTS_EVENT = "byteattend-admin-depts-change";
const INVITES_EVENT = "byteattend-admin-invites-change";
const SETTINGS_EVENT = "byteattend-admin-settings-change";

let cachedDeptsRaw: string | null | undefined;
let cachedDeptsVal: AdminDepartment[] = INITIAL_DEPARTMENTS;

function getDepartmentsSnapshot(): AdminDepartment[] {
  if (typeof window === "undefined") return INITIAL_DEPARTMENTS;
  try {
    const raw = window.localStorage.getItem(DEPTS_STORAGE_KEY);
    if (raw === cachedDeptsRaw) return cachedDeptsVal;
    cachedDeptsRaw = raw;
    if (!raw) {
      cachedDeptsVal = INITIAL_DEPARTMENTS;
      return cachedDeptsVal;
    }
    const parsed = JSON.parse(raw) as AdminDepartment[];
    cachedDeptsVal =
      Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_DEPARTMENTS;
    return cachedDeptsVal;
  } catch {
    return INITIAL_DEPARTMENTS;
  }
}

function subscribeDepartments(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(DEPTS_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(DEPTS_EVENT, handler);
  };
}

export function useAdminDepartments(): AdminDepartment[] {
  return useSyncExternalStore(
    subscribeDepartments,
    getDepartmentsSnapshot,
    () => INITIAL_DEPARTMENTS
  );
}

export function saveAdminDepartments(departments: AdminDepartment[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(departments);
    window.localStorage.setItem(DEPTS_STORAGE_KEY, raw);
    cachedDeptsRaw = raw;
    cachedDeptsVal = departments;
    window.dispatchEvent(new Event(DEPTS_EVENT));
  } catch {
    // Ignore storage quota errors in prototype mode
  }
}

let cachedInvitesRaw: string | null | undefined;
let cachedInvitesVal: HodInvitation[] = INITIAL_HOD_INVITATIONS;

function getInvitesSnapshot(): HodInvitation[] {
  if (typeof window === "undefined") return INITIAL_HOD_INVITATIONS;
  try {
    const raw = window.localStorage.getItem(INVITES_STORAGE_KEY);
    if (raw === cachedInvitesRaw) return cachedInvitesVal;
    cachedInvitesRaw = raw;
    if (!raw) {
      cachedInvitesVal = INITIAL_HOD_INVITATIONS;
      return cachedInvitesVal;
    }
    const parsed = JSON.parse(raw) as HodInvitation[];
    cachedInvitesVal = Array.isArray(parsed) ? parsed : INITIAL_HOD_INVITATIONS;
    return cachedInvitesVal;
  } catch {
    return INITIAL_HOD_INVITATIONS;
  }
}

function subscribeInvites(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(INVITES_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(INVITES_EVENT, handler);
  };
}

export function useAdminHodInvitations(): HodInvitation[] {
  return useSyncExternalStore(
    subscribeInvites,
    getInvitesSnapshot,
    () => INITIAL_HOD_INVITATIONS
  );
}

export function saveAdminHodInvitations(invitations: HodInvitation[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(invitations);
    window.localStorage.setItem(INVITES_STORAGE_KEY, raw);
    cachedInvitesRaw = raw;
    cachedInvitesVal = invitations;
    window.dispatchEvent(new Event(INVITES_EVENT));
  } catch {
    // Ignore storage quota errors in prototype mode
  }
}

let cachedSettingsRaw: string | null | undefined;
let cachedSettingsVal: AdminSystemSettings = INITIAL_ADMIN_SETTINGS;

function getSettingsSnapshot(): AdminSystemSettings {
  if (typeof window === "undefined") return INITIAL_ADMIN_SETTINGS;
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw === cachedSettingsRaw) return cachedSettingsVal;
    cachedSettingsRaw = raw;
    if (!raw) {
      cachedSettingsVal = INITIAL_ADMIN_SETTINGS;
      return cachedSettingsVal;
    }
    const parsed = JSON.parse(raw) as AdminSystemSettings;
    cachedSettingsVal = parsed && parsed.institutionName ? parsed : INITIAL_ADMIN_SETTINGS;
    return cachedSettingsVal;
  } catch {
    return INITIAL_ADMIN_SETTINGS;
  }
}

function subscribeSettings(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(SETTINGS_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(SETTINGS_EVENT, handler);
  };
}

export function useAdminSettings(): AdminSystemSettings {
  return useSyncExternalStore(
    subscribeSettings,
    getSettingsSnapshot,
    () => INITIAL_ADMIN_SETTINGS
  );
}

export function saveAdminSettings(settings: AdminSystemSettings) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(settings);
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, raw);
    cachedSettingsRaw = raw;
    cachedSettingsVal = settings;
    window.dispatchEvent(new Event(SETTINGS_EVENT));
  } catch {
    // Ignore storage quota errors in prototype mode
  }
}

export function getAdminRateBadge(rate: number): string {
  if (rate >= 85) return "bg-[#EAF8F1] text-[#16885A]";
  if (rate >= 75) return "bg-[#FFF2E8] text-[#C56A1A]";
  return "bg-[#FEECEC] text-[#C93636]";
}
