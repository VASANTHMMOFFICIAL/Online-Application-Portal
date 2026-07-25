import { useState } from 'react';
import { FiBell, FiCheckCircle } from 'react-icons/fi';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { notifications as initial } from '../lib/mockData.js';

export default function Notifications() {
  const [items, setItems] = useState(initial);

  const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, read: true })));

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Notifications' }]} />
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold">Notifications</h1>
        <button onClick={markAllRead} className="btn-ghost !px-3 !py-1.5 text-sm">
          <FiCheckCircle /> Mark all as read
        </button>
      </div>

      {items.length === 0 ? (
        <div className="card"><EmptyState title="You're all caught up" subtitle="New updates about your applications will show up here." icon={<FiBell size={28} />} /></div>
      ) : (
        <div className="card divide-y divide-slate-100 dark:divide-slate-800">
          {items.map((n) => (
            <div key={n.id} className={`flex items-start gap-3 p-4 ${!n.read ? 'bg-primary/5' : ''}`}>
              <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${!n.read ? 'bg-primary' : 'bg-transparent'}`} />
              <div className="flex-1">
                <p className="text-sm font-medium">{n.title}</p>
                <p className="text-xs text-slate-400">{n.time}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
