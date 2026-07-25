import { motion } from 'framer-motion';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

const TONE = {
  primary: 'from-primary/10 to-primary/0 text-primary',
  success: 'from-success/10 to-success/0 text-green-600',
  warning: 'from-warning/10 to-warning/0 text-amber-600',
  danger: 'from-danger/10 to-danger/0 text-red-600',
};

export default function KpiCard({ label, value, delta, tone = 'primary', icon }) {
  const isUp = delta?.startsWith('+');
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35 }}
      className={`card relative overflow-hidden p-5`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${TONE[tone]} opacity-60`} />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 font-display text-3xl font-semibold text-ink dark:text-white">
            {value.toLocaleString()}
          </p>
        </div>
        {icon && <div className={`rounded-xl2 bg-white/70 p-2.5 shadow-card dark:bg-slate-800/70 ${TONE[tone]}`}>{icon}</div>}
      </div>
      {delta && (
        <div className={`relative mt-3 flex items-center gap-1 text-xs font-semibold ${isUp ? 'text-green-600' : 'text-red-600'}`}>
          {isUp ? <FiTrendingUp /> : <FiTrendingDown />}
          {delta} <span className="font-normal text-slate-400">vs last month</span>
        </div>
      )}
    </motion.div>
  );
}
