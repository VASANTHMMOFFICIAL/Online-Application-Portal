import { FiCheck } from 'react-icons/fi';

export default function WizardSteps({ steps, current }) {
  return (
    <ol className="mb-8 flex items-center overflow-x-auto">
      {steps.map((label, i) => {
        const step = i + 1;
        const done = step < current;
        const active = step === current;
        return (
          <li key={label} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5 text-center">
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors ${
                  done ? 'bg-success text-white' : active ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400 dark:bg-slate-800'
                }`}
              >
                {done ? <FiCheck /> : step}
              </span>
              <span className={`w-20 text-xs font-medium ${active ? 'text-primary' : 'text-slate-400'}`}>{label}</span>
            </div>
            {i !== steps.length - 1 && (
              <div className={`mx-2 h-0.5 flex-1 rounded ${done ? 'bg-success' : 'bg-slate-100 dark:bg-slate-800'}`} />
            )}
          </li>
        );
      })}
    </ol>
  );
}
