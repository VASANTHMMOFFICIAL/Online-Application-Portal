import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl2 bg-primary font-display font-bold text-white">A</span>
            <span className="font-display text-lg font-semibold">Online-Application-Portal</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            A secure, unified portal for scholarship, admission, certificate and license applications.
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-slate-500">Navigate</h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li><a href="/apply" className="hover:text-primary">Apply</a></li>
            <li><a href="/my-applications" className="hover:text-primary">My Applications</a></li>
            <li><a href="/dashboard" className="hover:text-primary">Dashboard</a></li>
            <li><a href="/help" className="hover:text-primary">Help Center</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-slate-500">Legal</h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
            <li><a href="#" className="hover:text-primary">Accessibility</a></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-slate-500">Contact</h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-center gap-2"><FiMail className="text-primary" /> support@applyportal.gov</li>
            <li className="flex items-center gap-2"><FiPhone className="text-primary" /> 1800-120-3040</li>
            <li className="flex items-center gap-2"><FiMapPin className="text-primary" /> Citizen Services Bldg, New Delhi</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400 dark:border-slate-800">
        © 2026 Online-Application-Portal. All rights reserved.
      </div>
    </footer>
  );
}
