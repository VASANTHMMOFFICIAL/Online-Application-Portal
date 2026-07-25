import { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid } from 'recharts';
import { FiFileText, FiCheckCircle, FiClock, FiXCircle } from 'react-icons/fi';
import KpiCard from '../components/KpiCard.jsx';
import ApplicationsTable from '../components/ApplicationsTable.jsx';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { KpiSkeleton, TableSkeleton } from '../components/Skeletons.jsx';
import { kpis, monthlyTrend, categoryBreakdown, applications } from '../lib/mockData.js';
import toast from 'react-hot-toast';

const ICONS = [FiFileText, FiCheckCircle, FiClock, FiXCircle];
const PIE_COLORS = ['#2563EB', '#22C55E', '#F59E0B', '#EF4444'];

export default function Dashboard() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Dashboard' }]} />
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-slate-500">Overview as of Jul 25, 2026</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <KpiSkeleton key={i} />)
          : kpis.map((k, i) => <KpiCard key={k.label} {...k} icon={(() => { const Icon = ICONS[i]; return <Icon size={18} />; })()} />)}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <h3 className="mb-4 font-display font-semibold">Applications vs Approvals</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={monthlyTrend}>
              <defs>
                <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorApproved" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
              <YAxis tickLine={false} axisLine={false} fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0' }} />
              <Area type="monotone" dataKey="applications" stroke="#2563EB" fill="url(#colorApps)" strokeWidth={2} />
              <Area type="monotone" dataKey="approved" stroke="#22C55E" fill="url(#colorApproved)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="mb-4 font-display font-semibold">By Category</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={categoryBreakdown} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3}>
                {categoryBreakdown.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-1.5">
            {categoryBreakdown.map((c, i) => (
              <div key={c.name} className="flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: PIE_COLORS[i] }} /> {c.name}
                </span>
                <span className="font-semibold text-ink dark:text-white">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6">
        {loading ? <TableSkeleton /> : <ApplicationsTable data={applications} onView={(row) => toast(`Opening ${row.id}`)} />}
      </div>
    </div>
  );
}
