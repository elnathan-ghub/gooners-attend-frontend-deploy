import { useMemo, useState, type FormEvent } from 'react';
import { mockCourses, mockRecords, mockSessions } from '../services/api';
import type { AttendanceRecord, AttendanceSession, AttendanceStatus } from '../types/attendance';

export function LecturerDashboardPage() {
  const course = mockCourses[0];
  const [sessions, setSessions] = useState<AttendanceSession[]>(mockSessions);
  const [selectedId, setSelectedId] = useState<string>(mockSessions[0].id);
  const [records, setRecords] = useState<AttendanceRecord[]>(mockRecords);
  const [newTitle, setNewTitle] = useState('');
  const [newCode, setNewCode] = useState('');

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === selectedId) ?? sessions[0],
    [sessions, selectedId],
  );

  const toggleSessionStatus = (id: string) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: s.status === 'open' ? 'closed' : 'open' } : s)),
    );
  };

  const handleCreateSession = (e: FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    const code = (newCode.trim() || `GOON-${Math.floor(100 + Math.random() * 900)}`).toUpperCase();
    if (!title) return;
    const now = new Date();
    const created: AttendanceSession = {
      id: `s-${Date.now()}`,
      courseId: course.id,
      title,
      sessionCode: code,
      qrToken: `qr-${code.toLowerCase()}`,
      startsAt: now.toISOString(),
      endsAt: new Date(now.getTime() + 90 * 60 * 1000).toISOString(),
      status: 'open',
    };
    setSessions((prev) => [created, ...prev]);
    setSelectedId(created.id);
    setNewTitle('');
    setNewCode('');
  };

  const updateRecordStatus = (recordId: string, status: AttendanceStatus) => {
    setRecords((prev) => prev.map((r) => (r.id === recordId ? { ...r, status } : r)));
  };

  const counts = useMemo(() => {
    const sessionRecords = records.filter((r) => r.sessionId === activeSession.id);
    return {
      present: sessionRecords.filter((r) => r.status === 'present').length,
      late: sessionRecords.filter((r) => r.status === 'late').length,
      absent: sessionRecords.filter((r) => r.status === 'absent').length,
    };
  }, [records, activeSession.id]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div>
          <p className="text-xs uppercase tracking-wider text-emerald-400">{course.code}</p>
          <h1 className="text-2xl font-semibold mt-1">{course.title}</h1>
          <p className="text-sm text-slate-400 mt-1">
            Active Session: {activeSession.title} · Code{' '}
            <span className="font-mono text-slate-200">{activeSession.sessionCode}</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => toggleSessionStatus(activeSession.id)}
            className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm font-medium hover:border-emerald-400"
          >
            {activeSession.status === 'open' ? 'Close Session' : 'Reopen Session'}
          </button>
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300 border border-emerald-500/30">
            {activeSession.status.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <form
          onSubmit={handleCreateSession}
          className="md:col-span-2 rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-3"
        >
          <h2 className="text-base font-semibold">Create Attendance Session</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Session title (e.g. Week 12 Lecture)"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
            />
            <input
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              placeholder="Custom code (optional)"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm uppercase"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap gap-2">
              {sessions.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedId(s.id)}
                  className={`rounded-md px-2.5 py-1 text-xs border ${
                    s.id === activeSession.id
                      ? 'border-emerald-400 bg-emerald-500/15 text-emerald-200'
                      : 'border-slate-700 bg-slate-950 text-slate-400'
                  }`}
                >
                  {s.sessionCode}
                </button>
              ))}
            </div>
            <button
              type="submit"
              className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
            >
              Launch Session
            </button>
          </div>
        </form>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-semibold">Session Check-In Payload</h2>
            <p className="text-xs text-slate-400 mt-1">
              Pair with a QR renderer once backend token signing is wired.
            </p>
            <div className="mt-3 rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-emerald-300 break-all">
              {activeSession.qrToken ?? activeSession.sessionCode}
            </div>
          </div>
          <div className="mt-4 flex gap-3 text-xs text-slate-300">
            <span>Present: {counts.present}</span>
            <span>Late: {counts.late}</span>
            <span>Absent: {counts.absent}</span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 text-slate-400">
            <tr>
              <th className="px-4 py-3">Student ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Checked In</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {records.map((record) => (
              <tr key={record.id}>
                <td className="px-4 py-3 font-mono">{record.studentId}</td>
                <td className="px-4 py-3">{record.studentName}</td>
                <td className="px-4 py-3">
                  <select
                    value={record.status}
                    onChange={(e) => updateRecordStatus(record.id, e.target.value as AttendanceStatus)}
                    className="rounded border border-slate-700 bg-slate-950 px-2 py-1 text-xs capitalize"
                  >
                    <option value="present">present</option>
                    <option value="late">late</option>
                    <option value="absent">absent</option>
                  </select>
                </td>
                <td className="px-4 py-3 text-slate-400">
                  {new Date(record.checkedInAt).toLocaleTimeString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}