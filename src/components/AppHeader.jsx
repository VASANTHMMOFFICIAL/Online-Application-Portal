import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiBell, FiMoon, FiSun, FiChevronDown } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext.jsx';
import { notifications } from '../lib/mockData.js';

export default function AppHeader({ onMenuClick }) {
  const { dark, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const dateLabel = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const timeLabel = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-100 bg-white/80 px-4 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80 sm:px-6">
      <button onClick={onMenuClick} className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden" aria-label="Open menu">
        <FiMenu size={20} />
      </button>
      <div className="hidden flex-col lg:flex">
        <div className="font-display text-base font-semibold">{greeting}, Vasanth.MM 👋</div>
        <div className="text-sm text-slate-500">{dateLabel} • {timeLabel}</div>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <button onClick={toggle} aria-label="Toggle dark mode" className="rounded-xl2 p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
          {dark ? <FiSun /> : <FiMoon />}
        </button>
        <Link to="/notifications" className="relative rounded-xl2 p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Notifications">
          <FiBell />
          {unread > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger" />}
        </Link>
        <div className="relative">
          <button onClick={() => setMenuOpen((o) => !o)} className="flex items-center gap-2 rounded-xl2 p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-sm font-bold text-white shadow-sm ring-2 ring-primary/20">VMM</span>
            <FiChevronDown className="hidden sm:block" size={16} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-44 rounded-xl2 border border-slate-100 bg-white p-1.5 shadow-card-hover dark:border-slate-800 dark:bg-slate-900">
              <Link to="/profile" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800">My Details</Link>
              <Link to="/help" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800">Help Center</Link>
              <Link to="/" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm text-danger hover:bg-red-50 dark:hover:bg-red-500/10">Logout</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
