import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-1.5 rounded-md text-sm font-medium transition ${
    isActive ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:bg-slate-800'
  }`;

export function AppShell() {
  const { user, isAuthenticated, logout, switchPreviewRole } = useAuth();
  const navigate = useNavigate();
  const activeRole = user?.role ?? 'student';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <Link to="/check-in" className="font-bold tracking-tight text-lg text-white">
            Gooners Attend
          </Link>
          <nav className="flex flex-wrap items-center gap-2">
            <NavLink to="/check-in" className={navClass}>Student Check-In</NavLink>
            <NavLink to="/dashboard" className={navClass}>Lecturer Dashboard</NavLink>
            {!isAuthenticated ? (
              <>
                <NavLink to="/login" className={navClass}>Sign In</NavLink>
                <NavLink to="/register" className={navClass}>Register</NavLink>
              </>
            ) : (
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-md text-sm font-medium text-rose-300 hover:bg-rose-950/60"
              >
                Sign Out
              </button>
            )}
          </nav>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 truncate max-w-[180px]">
              {user ? `${user.name} (${activeRole})` : 'Guest preview'}
            </span>
            <button
              type="button"
              onClick={() => switchPreviewRole(activeRole === 'student' ? 'lecturer' : 'student')}
              className="px-2.5 py-1 rounded border border-slate-700 bg-slate-800 text-slate-100 hover:border-emerald-400"
            >
              Switch to {activeRole === 'student' ? 'lecturer' : 'student'}
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}