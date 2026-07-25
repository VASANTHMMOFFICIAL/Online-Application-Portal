import { FiCheck } from 'react-icons/fi';

const STAGES = ['Submitted', 'Under Review', 'Verification', 'Decision'];

const STATUS_STAGE = {
  Submitted: 1,
  Pending: 2,
  Approved: 4,
  Rejected: 4,
};

export default function Timeline({ status }) {
  const activeStage = STATUS_STAGE[status] ?? 1;
  const isRejected = status === 'Rejected';

  return (
    <ol className="space-y-4">
      {STAGES.map((stage, i) => {
        const stepNum = i + 1;
        const done = stepNum < activeStage || (stepNum === activeStage && status === 'Approved');
        const isCurrent = stepNum === activeStage && status !== 'Approved';
        const failed = isRejected && stepNum === activeStage;
        return (
          <li key={stage} className="flex items-start gap-3">
            <span
              className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
                failed
                  ? 'bg-danger text-white'
                  : done
                  ? 'bg-success text-white'
                  : isCurrent
                  ? 'bg-primary text-white'
                  : 'bg-slate-100 text-slate-400 dark:bg-slate-800'
              }`}
            >
              {done ? <FiCheck size={13} /> : stepNum}
            </span>
            <div>
              <p className={`text-sm font-medium ${isCurrent ? 'text-primary' : 'text-ink dark:text-white'}`}>{stage}</p>
              {isCurrent && <p className="text-xs text-slate-400">In progress</p>}
              {failed && <p className="text-xs text-danger">Not approved</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
