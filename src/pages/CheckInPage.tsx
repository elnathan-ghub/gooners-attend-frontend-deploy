import { FormEvent, useState } from 'react';
import { mockSessions } from '../services/api';

export function CheckInPage() {
  const [code, setCode] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const activeSession = mockSessions[0];

  const handleCheckIn = (e: FormEvent) => {
    e.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (!normalized) return;
    if (normalized === activeSession.sessionCode) {
      setStatusMessage(`Check-in queued for ${activeSession.title} (${normalized}). Ready for backend validation.`);
    } else {
      setStatusMessage(`Code "${normalized}" did not match the sample session (${activeSession.sessionCode}).`);
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section className="rounded-xl border border-slate-800 bg-slate-900 p-6">
        <h1 className="text-xl font-semibold">Student Check-In</h1>
        <p className="text-sm text-slate-400 mt-1">
          Enter the session code from your lecturer or use the QR fallback flow.
        </p>
        <form onSubmit={handleCheckIn} className="mt-5 space-y-4">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="e.g. GOON-323"
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm uppercase"
          />
          <button type="submit" className="w-full rounded-lg bg-emerald-500 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400">
            Submit Attendance
          </button>
        </form>
        {statusMessage && (
          <p className="mt-4 rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm text-emerald-300">
            {statusMessage}
          </p>
        )}
      </section>
      <section className="rounded-xl border border-dashed border-slate-700 bg-slate-900/50 p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-base font-semibold">QR Scanner & Offline Fallback</h2>
          <p className="text-sm text-slate-400 mt-2">
            Camera QR scanning will plug in here; if a student has no camera or battery, note the lecturer manual fallback policy.
          </p>
        </div>
        <p className="text-xs text-slate-500 mt-6">Sample open session: {activeSession.sessionCode}</p>
      </section>
    </div>
  );
}
