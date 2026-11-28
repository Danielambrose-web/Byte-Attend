export const HOD_PROFILE = {
  name: "Dr. Ada Okafor",
  initials: "AO",
  role: "Head of Department",
  department: "Computer Science",
  faculty: "Computing",
  email: "ada.okafor@university.edu",
};

export interface HodLecturer {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: "Senior Lecturer" | "Lecturer I" | "Lecturer II" | "Assistant Lecturer";
  status: "Active" | "On leave";
  courses: number;
  students: number;
  attendanceRate: number;
}

export interface HodCourse {
  id: string;
  code: string;
  title: string;
  level: string;
  lecturer: string;
  lecturerInitials: string;
  students: number;
  sessions: number;
  attendanceRate: number;
  trend: number;
  color: "blue" | "purple" | "green" | "orange";
}

export const HOD_LECTURERS: HodLecturer[] = [
  { id: "lec-1", name: "Dr. Udo James", initials: "UJ", email: "udo.james@university.edu", role: "Senior Lecturer", status: "Active", courses: 3, students: 106, attendanceRate: 91 },
  { id: "lec-2", name: "Dr. Sarah Bello", initials: "SB", email: "sarah.bello@university.edu", role: "Lecturer I", status: "Active", courses: 2, students: 72, attendanceRate: 87 },
  { id: "lec-3", name: "Mr. Chidi Obi", initials: "CO", email: "chidi.obi@university.edu", role: "Lecturer II", status: "Active", courses: 2, students: 68, attendanceRate: 84 },
  { id: "lec-4", name: "Mrs. Grace Eze", initials: "GE", email: "grace.eze@university.edu", role: "Lecturer I", status: "On leave", courses: 1, students: 38, attendanceRate: 89 },
  { id: "lec-5", name: "Mr. Kelechi Nwosu", initials: "KN", email: "kelechi.nwosu@university.edu", role: "Assistant Lecturer", status: "Active", courses: 2, students: 64, attendanceRate: 78 },
];

export const HOD_COURSES: HodCourse[] = [
  { id: "csc301", code: "CSC 301", title: "Web Development", level: "300 Level", lecturer: "Dr. Udo James", lecturerInitials: "UJ", students: 38, sessions: 12, attendanceRate: 88, trend: 4, color: "blue" },
  { id: "csc201", code: "CSC 201", title: "Database Systems", level: "200 Level", lecturer: "Dr. Sarah Bello", lecturerInitials: "SB", students: 30, sessions: 8, attendanceRate: 76, trend: -2, color: "purple" },
  { id: "csc401", code: "CSC 401", title: "Computer Networks", level: "400 Level", lecturer: "Mr. Chidi Obi", lecturerInitials: "CO", students: 32, sessions: 10, attendanceRate: 86, trend: 3, color: "green" },
  { id: "csc101", code: "CSC 101", title: "Introduction to Computing", level: "100 Level", lecturer: "Mrs. Grace Eze", lecturerInitials: "GE", students: 44, sessions: 9, attendanceRate: 92, trend: 6, color: "orange" },
];

export const HOD_REPORTS = [
  { course: "CSC 301", title: "Web Development", lecturer: "Dr. Udo James", students: 38, present: 34, absent: 4, rate: 89 },
  { course: "CSC 201", title: "Database Systems", lecturer: "Dr. Sarah Bello", students: 30, present: 23, absent: 7, rate: 77 },
  { course: "CSC 401", title: "Computer Networks", lecturer: "Mr. Chidi Obi", students: 32, present: 28, absent: 4, rate: 88 },
  { course: "CSC 101", title: "Introduction to Computing", lecturer: "Mrs. Grace Eze", students: 44, present: 40, absent: 4, rate: 91 },
];
