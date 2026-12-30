import type { AttendanceRecord, AttendanceSession, Course, User } from '../types/attendance';

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export const mockCourses: Course[] = [
  { id: 'c1', code: 'DCIT 323', title: 'Multimedia and Web Design', lecturerId: 'l1' },
];

export const mockSessions: AttendanceSession[] = [
  {
    id: 's1',
    courseId: 'c1',
    title: 'Week 11 Lab Check-In',
    sessionCode: 'GOON-323',
    qrToken: 'qr-demo-token-323',
    startsAt: '2026-12-30T20:00:00Z',
    endsAt: '2026-12-30T22:30:00Z',
    status: 'open',
  },
];

export const mockRecords: AttendanceRecord[] = [
  {
    id: 'r1',
    sessionId: 's1',
    studentId: '22270484',
    studentName: 'Sawyerr Prince Elnathan Akilakpa',
    status: 'present',
    checkedInAt: '2026-12-30T20:04:00Z',
  },
];

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_BASE) {
    throw new Error('VITE_API_URL is not configured');
  }
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export type SessionUser = Pick<User, 'name' | 'role' | 'identifier'>;
