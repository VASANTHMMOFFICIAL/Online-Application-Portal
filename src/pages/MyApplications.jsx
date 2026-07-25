import { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import ApplicationsTable from '../components/ApplicationsTable.jsx';
import Timeline from '../components/Timeline.jsx';
import { applications } from '../lib/mockData.js';

export default function MyApplications() {
  const [selected, setSelected] = useState(applications[0]);

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'My Applications' }]} />
      <h1 className="mb-6 font-display text-2xl font-bold">My Applications</h1>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ApplicationsTable data={applications} onView={setSelected} />
        </div>
        <div className="card p-5">
          <h3 className="font-display font-semibold">{selected.id}</h3>
          <p className="text-sm text-slate-500">{selected.name} &middot; {selected.category}</p>
          <div className="mt-4">
            <Timeline status={selected.status} />
          </div>
        </div>
      </div>
    </div>
  );
}
