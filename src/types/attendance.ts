export type UserRole = 'student' | 'lecturer';

export type AttendanceStatus = 'present' | 'late' | 'absent';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  identifier: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  lecturerId: string;
}

export interface AttendanceSession {
  id: string;
  courseId: string;
  title: string;
  sessionCode: string;
  qrToken?: string;
  startsAt: string;
  endsAt: string;
  status: 'open' | 'closed';
}

export interface AttendanceRecord {
  id: string;
  sessionId: string;
  studentId: string;
  studentName: string;
  status: AttendanceStatus;
  checkedInAt: string;
}
