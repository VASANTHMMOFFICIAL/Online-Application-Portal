import { NavLink } from 'react-router-dom';
import { FiHome, FiFilePlus, FiFolder, FiGrid, FiBell, FiHelpCircle, FiUser, FiX } from 'react-icons/fi';

const ITEMS = [
  { to: '/', icon: FiHome, label: 'Home' },
  { to: '/apply', icon: FiFilePlus, label: 'Apply' },
  { to: '/my-applications', icon: FiFolder, label: 'My Applications' },
  { to: '/dashboard', icon: FiGrid, label: 'Dashboard' },
  { to: '/notifications', icon: FiBell, label: 'Notifications' },
  { to: '/help', icon: FiHelpCircle, label: 'Help' },
  { to: '/profile', icon: FiUser, label: 'My Details' },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" onClick={onClose} />}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-slate-100 bg-white p-4 transition-transform dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-6 flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl2 bg-primary font-display font-bold text-white">A</span>
            <span className="font-display text-lg font-semibold">Online-Application-Portal</span>
          </div>
          <button onClick={onClose} className="p-1 lg:hidden" aria-label="Close sidebar">
            <FiX />
          </button>
        </div>
        <nav className="space-y-1">
          {ITEMS.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl2 px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`
              }
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
