import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiMenu, FiX, FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext.jsx';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/apply', label: 'Apply' },
  { to: '/my-applications', label: 'My Applications' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/notifications', label: 'Notifications' },
  { to: '/help', label: 'Help' },
];

export default function PublicHeader() {
  const [open, setOpen] = useState(false);
  const { dark, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 glass">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl2 bg-primary font-display font-bold text-white">A</span>
          <span className="font-display text-lg font-semibold">Online-Application-Portal</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${isActive ? 'text-primary' : 'text-slate-600 hover:text-primary dark:text-slate-300'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button onClick={toggle} aria-label="Toggle dark mode" className="rounded-xl2 p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
            {dark ? <FiSun /> : <FiMoon />}
          </button>
          <Link to="/login" className="btn-outline !px-4 !py-2 text-sm">
            Login / Register
          </Link>
          <Link to="/apply" className="btn-primary !px-4 !py-2 text-sm">
            Apply Now
          </Link>
        </div>

        <button className="p-2 lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 dark:bg-slate-900 lg:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-primary/5 hover:text-primary dark:text-slate-300"
              >
                {l.label}
              </NavLink>
            ))}
            <Link to="/login" onClick={() => setOpen(false)} className="btn-outline mt-2 !py-2 text-sm">
              Login / Register
            </Link>
            <Link to="/apply" onClick={() => setOpen(false)} className="btn-primary !py-2 text-sm">
              Apply Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
