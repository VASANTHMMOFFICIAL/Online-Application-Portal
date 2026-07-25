import { useState } from 'react';
import toast from 'react-hot-toast';
import { FiEdit2 } from 'react-icons/fi';
import Breadcrumbs from '../components/Breadcrumbs.jsx';

export default function Profile() {
  const [editing, setEditing] = useState(false);

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'My Details' }]} />
      <h1 className="mb-6 font-display text-2xl font-bold">My Details</h1>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card flex flex-col items-center p-6 text-center">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-primary/10 font-display text-2xl font-bold text-primary">VMM</span>
          <h3 className="mt-3 font-display font-semibold">Vasanth MM</h3>
          <p className="text-sm text-slate-500">vasanthmmofficial@gmail.com</p>
          <span className="mt-2 rounded-full bg-success-bg px-3 py-1 text-xs font-semibold text-green-700">Verified account</span>
        </div>

        <div className="card p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display font-semibold">My Details</h3>
            <button onClick={() => setEditing((e) => !e)} className="btn-ghost !px-3 !py-1.5 text-sm">
              <FiEdit2 size={14} /> {editing ? 'Cancel' : 'Edit'}
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" defaultValue="Vasanth MM" editing={editing} />
            <Field label="Email address" defaultValue="vasanthmmofficial@gmail.com" editing={editing} />
            <Field label="Phone number" defaultValue="+91 7550155332" editing={editing} />
            <Field label="City" defaultValue="Chennai" editing={editing} />
          </div>
          {editing && (
            <button
              onClick={() => {
                setEditing(false);
                toast.success('Profile updated');
              }}
              className="btn-primary mt-5"
            >
              Save changes
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, defaultValue, editing }) {
  return (
    <div>
      <label className="label">{label}</label>
      {editing ? <input className="input" defaultValue={defaultValue} /> : <p className="text-sm font-medium">{defaultValue}</p>}
    </div>
  );
}
