export type UserRole = 'student' | 'lecturer';

export type AttendanceStatus = 'present' | 'late' | 'absent';

export interface User {
  id: string;
  name: string;
  fullName?: string;
  email?: string;
  role: UserRole;
  identifier: string;
  studentId?: string;
}

export type SessionUser = Pick<User, 'name' | 'role' | 'identifier'>;

export interface Course {
  id: string;
  _id?: string;
  code: string;
  courseCode?: string;
  title: string;
  lecturerId: string;
  lecturerName?: string;
}

export interface AttendanceSession {
  id: string;
  _id?: string;
  courseId: string;
  title: string;
  sessionCode: string;
  qrToken?: string;
  startsAt: string;
  endsAt: string;
  lateAfter?: string;
  status: 'open' | 'closed';
}

export interface AttendanceRecord {
  id: string;
  _id?: string;
  sessionId: string;
  studentId: string;
  studentName: string;
  status: AttendanceStatus;
  checkedInAt: string;
  courseCode?: string;
  courseTitle?: string;
}