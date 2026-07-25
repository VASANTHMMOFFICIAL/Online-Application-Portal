import { FiInbox } from 'react-icons/fi';

export default function EmptyState({ title = 'Nothing here yet', subtitle, icon }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <div className="rounded-full bg-primary/10 p-4 text-primary">{icon ?? <FiInbox size={28} />}</div>
      <p className="font-display text-base font-semibold text-ink dark:text-white">{title}</p>
      {subtitle && <p className="max-w-xs text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
    </div>
  );
}
