import type {
  AttendanceRecord,
  AttendanceSession,
  AttendanceStatus,
  Course,
  User,
} from '../types/attendance';

const RAW_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, '') ?? '';
const API_BASE = RAW_BASE ? (RAW_BASE.endsWith('/api') ? RAW_BASE : `${RAW_BASE}/api`) : '';
const TOKEN_KEY = 'gooners_attend_token';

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

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token: string | null): void {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export interface ApiFetchOptions extends RequestInit {
  auth?: boolean;
}

export async function apiFetch<T>(path: string, init?: ApiFetchOptions): Promise<T> {
  if (!API_BASE) {
    throw new Error('VITE_API_URL is not configured');
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const headers = new Headers(init?.headers);

  if (init?.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (init?.auth !== false) {
    const token = getAuthToken();
    if (token && !headers.has('Authorization')) {
      headers.set('Authorization', `Bearer ${token}`);
    }
  }

  const res = await fetch(`${API_BASE}${normalizedPath}`, {
    ...init,
    headers,
  });

  if (res.status === 204) {
    return undefined as T;
  }

  const text = await res.text();
  let parsed: unknown = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = text;
    }
  }

  if (!res.ok) {
    const message =
      typeof parsed === 'object' && parsed !== null && 'message' in parsed
        ? String((parsed as { message?: unknown }).message)
        : text || `Request failed (${res.status})`;
    throw new Error(message);
  }

  return parsed as T;
}

interface BackendUserDto {
  id?: string;
  _id?: string;
  fullName?: string;
  name?: string;
  email?: string;
  role: 'student' | 'lecturer';
  studentId?: string;
}

interface BackendCourseDto {
  _id: string;
  courseCode: string;
  title: string;
  lecturer: string | { _id?: string; fullName?: string };
}

interface BackendSessionDto {
  _id: string;
  course: string;
  sessionCode: string;
  qrToken?: string;
  startTime: string;
  endTime: string;
  lateAfter?: string;
  status: 'open' | 'closed';
}

interface BackendRosterRowDto {
  id: string;
  fullName: string;
  studentId: string;
  status: AttendanceStatus;
  checkedInAt: string | null;
}

function mapUser(dto: BackendUserDto): User {
  const name = dto.fullName ?? dto.name ?? '';
  const identifier = dto.studentId ?? dto.email ?? dto.id ?? dto._id ?? '';
  return {
    id: dto.id ?? dto._id ?? '',
    name,
    fullName: dto.fullName,
    email: dto.email,
    role: dto.role,
    identifier,
    studentId: dto.studentId,
  };
}

function mapCourse(dto: BackendCourseDto): Course {
  const lecturerObj = typeof dto.lecturer === 'object' && dto.lecturer !== null ? dto.lecturer : null;
  return {
    id: dto._id,
    _id: dto._id,
    code: dto.courseCode,
    courseCode: dto.courseCode,
    title: dto.title,
    lecturerId: lecturerObj?._id ?? (typeof dto.lecturer === 'string' ? dto.lecturer : ''),
    lecturerName: lecturerObj?.fullName,
  };
}

function mapSession(dto: BackendSessionDto, title?: string): AttendanceSession {
  return {
    id: dto._id,
    _id: dto._id,
    courseId: dto.course,
    title: title ?? `Session ${dto.sessionCode}`,
    sessionCode: dto.sessionCode,
    qrToken: dto.qrToken,
    startsAt: dto.startTime,
    endsAt: dto.endTime,
    lateAfter: dto.lateAfter,
    status: dto.status,
  };
}

export const goonersApi = {
  health: () => apiFetch<{ status: string }>('/health', { auth: false }),

  register: (payload: {
    fullName: string;
    email: string;
    password: string;
    studentId: string;
  }) =>
    apiFetch<BackendUserDto>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
      auth: false,
    }).then(mapUser),

  async login(payload: { email: string; password: string }): Promise<{ token: string; user: User }> {
    const res = await apiFetch<{ token: string; user: BackendUserDto }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
      auth: false,
    });
    setAuthToken(res.token);
    return { token: res.token, user: mapUser(res.user) };
  },

  me: () => apiFetch<BackendUserDto>('/auth/me').then(mapUser),

  listCourses: () =>
    apiFetch<BackendCourseDto[]>('/courses').then((rows) => rows.map(mapCourse)),

  createCourse: (payload: { courseCode: string; title: string }) =>
    apiFetch<BackendCourseDto>('/courses', {
      method: 'POST',
      body: JSON.stringify(payload),
    }).then(mapCourse),

  enrollCourse: (courseId: string) =>
    apiFetch<{ message: string }>(`/courses/${courseId}/enroll`, { method: 'POST' }),

  createSession: (
    courseId: string,
    payload: { durationMinutes?: number; lateAfterMinutes?: number; title?: string }
  ) =>
    apiFetch<BackendSessionDto>(`/courses/${courseId}/sessions`, {
      method: 'POST',
      body: JSON.stringify({
        durationMinutes: payload.durationMinutes,
        lateAfterMinutes: payload.lateAfterMinutes,
      }),
    }).then((dto) => mapSession(dto, payload.title)),

  checkIn: (code: string) =>
    apiFetch<{ status: AttendanceStatus; checkedInAt: string }>('/attendance/checkin', {
      method: 'POST',
      body: JSON.stringify({ code }),
    }),

  sessionRoster: (sessionId: string) => apiFetch<BackendRosterRowDto[]>(`/attendance/sessions/${sessionId}`),

  overrideStudentAttendance: (
    sessionId: string,
    studentId: string,
    payload: { status: AttendanceStatus; reason: string }
  ) =>
    apiFetch(`/attendance/sessions/${sessionId}/students/${studentId}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),

  closeSession: (sessionId: string) =>
    apiFetch<BackendSessionDto>(`/attendance/sessions/${sessionId}/close`, {
      method: 'PATCH',
    }).then((dto) => mapSession(dto)),
};