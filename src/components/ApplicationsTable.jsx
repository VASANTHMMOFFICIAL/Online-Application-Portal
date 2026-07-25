import { useMemo, useState } from 'react';
import { FiSearch, FiChevronLeft, FiChevronRight, FiEye } from 'react-icons/fi';
import StatusBadge from './StatusBadge.jsx';
import EmptyState from './EmptyState.jsx';

const PAGE_SIZE = 5;
const STATUSES = ['All', 'Approved', 'Pending', 'Rejected', 'Submitted'];

export default function ApplicationsTable({ data, onView }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return data.filter((row) => {
      const matchesQuery =
        row.name.toLowerCase().includes(query.toLowerCase()) || row.id.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = status === 'All' || row.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [data, query, status]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-slate-100 p-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="font-display text-lg font-semibold">Recent Applications</h3>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative">
            <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search name or ID..."
              className="input w-full pl-9 sm:w-56"
              aria-label="Search applications"
            />
          </div>
          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="input w-full sm:w-40"
            aria-label="Filter by status"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {paged.length === 0 ? (
        <EmptyState title="No applications found" subtitle="Try adjusting your search or filter." />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3 font-medium">Application ID</th>
                <th className="px-4 py-3 font-medium">Applicant Name</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Submitted Date</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {paged.map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-primary/5">
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">{row.id}</td>
                  <td className="px-4 py-3 font-medium">{row.name}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.category}</td>
                  <td className="px-4 py-3 text-slate-500">{row.date}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={row.status} />
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => onView?.(row)}
                      className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-primary hover:bg-primary/10"
                    >
                      <FiEye /> View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-slate-100 p-4 text-sm text-slate-500 dark:border-slate-800">
        <span>
          Page {page} of {pageCount} &middot; {filtered.length} results
        </span>
        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded-lg border border-slate-200 p-2 disabled:opacity-40 dark:border-slate-700"
            aria-label="Previous page"
          >
            <FiChevronLeft />
          </button>
          <button
            disabled={page === pageCount}
            onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
            className="rounded-lg border border-slate-200 p-2 disabled:opacity-40 dark:border-slate-700"
            aria-label="Next page"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </div>
  );
}
