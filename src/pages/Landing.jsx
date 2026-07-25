import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiShield, FiClock, FiCheckCircle, FiUploadCloud, FiBarChart2 } from 'react-icons/fi';
import { kpis } from '../lib/mockData.js';

const FEATURES = [
  { icon: FiClock, title: 'Apply Anytime', text: 'Submit and resume applications 24/7 from any device, without office hours.' },
  { icon: FiUploadCloud, title: 'Secure Document Upload', text: 'Upload certificates and proofs with encrypted storage and instant validation.' },
  { icon: FiBarChart2, title: 'Live Status Tracking', text: 'Follow every application through a clear timeline, from submission to decision.' },
  { icon: FiShield, title: 'Verified & Compliant', text: 'Built to enterprise security standards used by government and financial bodies.' },
];

export default function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              Trusted by 40+ institutions
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Apply Anytime, <span className="text-primary">Anywhere</span>
            </h1>
            <p className="mt-4 max-w-md text-base text-slate-600 dark:text-slate-300">
              One secure portal for scholarships, admissions, certificates and licenses — submit, track and get
              decisions without the paperwork.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/apply" className="btn-primary">Apply Now</Link>
              <Link to="/my-applications" className="btn-outline">
                <FiSearch /> Track Application
              </Link>
              <Link to="/login" className="btn-ghost">Login / Register</Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="glass animate-floaty rounded-xl3 p-6">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-display font-semibold">Application Progress</p>
                <FiCheckCircle className="text-success" />
              </div>
              <div className="relative mx-auto grid h-40 w-40 place-items-center">
                <svg viewBox="0 0 100 100" className="h-40 w-40 -rotate-90 animate-ringspin">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="#E2E8F0" strokeWidth="10" />
                  <circle
                    cx="50" cy="50" r="42" fill="none" stroke="#2563EB" strokeWidth="10"
                    strokeDasharray={2 * Math.PI * 42} strokeDashoffset={2 * Math.PI * 42 * 0.28} strokeLinecap="round"
                  />
                </svg>
                <span className="absolute font-display text-2xl font-bold text-primary">72%</span>
              </div>
              <div className="mt-5 space-y-2 text-sm">
                {['Personal Details', 'Education', 'Certificates Upload'].map((s) => (
                  <div key={s} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <FiCheckCircle className="text-success" /> {s}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-4 sm:px-6">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="card p-5 text-center">
              <p className="font-display text-3xl font-bold text-primary">{k.value.toLocaleString()}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{k.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 font-display text-2xl font-bold sm:text-3xl">Built for a smoother application journey</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <motion.div key={title} whileHover={{ y: -4 }} className="card p-5">
                <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl2 bg-primary/10 text-primary">
                  <Icon size={20} />
                </div>
                <h3 className="font-display font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
