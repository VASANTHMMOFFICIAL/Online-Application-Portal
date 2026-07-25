import { useState } from 'react';
import { FiChevronDown, FiSearch, FiMail, FiPhone } from 'react-icons/fi';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { faqs } from '../lib/mockData.js';

export default function HelpCenter() {
  const [query, setQuery] = useState('');
  const [openIdx, setOpenIdx] = useState(0);

  const filtered = faqs.filter((f) => f.q.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Help' }]} />
      <h1 className="mb-2 font-display text-2xl font-bold">Help Center</h1>
      <p className="mb-6 text-sm text-slate-500">Find answers or reach our support team.</p>

      <div className="relative mb-6 max-w-md">
        <FiSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search FAQs..."
          className="input pl-9"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card divide-y divide-slate-100 dark:divide-slate-800 lg:col-span-2">
          {filtered.map((f, i) => (
            <div key={f.q}>
              <button
                onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                className="flex w-full items-center justify-between p-4 text-left text-sm font-medium"
              >
                {f.q}
                <FiChevronDown className={`transition-transform ${openIdx === i ? 'rotate-180 text-primary' : 'text-slate-400'}`} />
              </button>
              {openIdx === i && <p className="px-4 pb-4 text-sm text-slate-500 dark:text-slate-400">{f.a}</p>}
            </div>
          ))}
        </div>

        <div className="card p-5">
          <h3 className="mb-3 font-display font-semibold">Still need help?</h3>
          <p className="mb-4 text-sm text-slate-500">Our support team responds within one business day.</p>
          <div className="space-y-2 text-sm">
            <a href="mailto:support@applyportal.gov" className="flex items-center gap-2 rounded-xl2 border border-slate-100 p-3 hover:border-primary dark:border-slate-800">
              <FiMail className="text-primary" /> support@applyportal.gov
            </a>
            <a href="tel:18001203040" className="flex items-center gap-2 rounded-xl2 border border-slate-100 p-3 hover:border-primary dark:border-slate-800">
              <FiPhone className="text-primary" /> 1800-120-3040
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
