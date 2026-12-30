import { mockCourses, mockRecords, mockSessions } from '../services/api';

export function LecturerDashboardPage() {
  const course = mockCourses[0];
  const session = mockSessions[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div>
          <p className="text-xs uppercase tracking-wider text-emerald-400">{course.code}</p>
          <h1 className="text-2xl font-semibold mt-1">{course.title}</h1>
          <p className="text-sm text-slate-400 mt-1">
            Active Session: {session.title} · Code <span className="font-mono text-slate-200">{session.sessionCode}</span>
          </p>
        </div>
        <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300 border border-emerald-500/30">
          {session.status.toUpperCase()}
        </span>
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
            {mockRecords.map((record) => (
              <tr key={record.id}>
                <td className="px-4 py-3 font-mono">{record.studentId}</td>
                <td className="px-4 py-3">{record.studentName}</td>
                <td className="px-4 py-3 capitalize">{record.status}</td>
                <td className="px-4 py-3 text-slate-400">{new Date(record.checkedInAt).toLocaleTimeString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
