const STYLES = {
  Approved: 'bg-success-bg text-green-700 dark:bg-green-500/10 dark:text-green-400',
  Pending: 'bg-warning-bg text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  Rejected: 'bg-danger-bg text-red-700 dark:bg-red-500/10 dark:text-red-400',
  Submitted: 'bg-submitted-bg text-blue-700 dark:bg-blue-500/10 dark:text-blue-400',
};

const DOT = {
  Approved: 'bg-success',
  Pending: 'bg-warning',
  Rejected: 'bg-danger',
  Submitted: 'bg-submitted',
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${STYLES[status] ?? STYLES.Submitted}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${DOT[status] ?? DOT.Submitted}`} />
      {status}
    </span>
  );
}
