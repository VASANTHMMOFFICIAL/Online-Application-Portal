import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import WizardSteps from '../components/WizardSteps.jsx';
import DocumentUpload from '../components/DocumentUpload.jsx';

const STEP_LABELS = ['Personal Details', 'Address', 'Education', 'Certificates', 'Review', 'Submit'];

const schema = z.object({
  fullName: z.string().min(2, 'Enter your full name'),
  dob: z.string().min(1, 'Date of birth is required'),
  gender: z.string().min(1, 'Select a gender'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  addressLine: z.string().min(3, 'Enter your address'),
  city: z.string().min(2, 'Enter your city'),
  state: z.string().min(2, 'Enter your state'),
  pincode: z.string().min(4, 'Enter a valid PIN/ZIP code'),
  qualification: z.string().min(2, 'Enter your highest qualification'),
  institution: z.string().min(2, 'Enter your institution name'),
  yearOfPassing: z.string().min(4, 'Enter a valid year'),
});

const STEP_FIELDS = [
  ['fullName', 'dob', 'gender', 'email', 'phone'],
  ['addressLine', 'city', 'state', 'pincode'],
  ['qualification', 'institution', 'yearOfPassing'],
  [],
  [],
];

export default function ApplyWizard() {
  const [step, setStep] = useState(1);
  const [files, setFiles] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    trigger,
    getValues,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), mode: 'onTouched' });

  const next = async () => {
    const fields = STEP_FIELDS[step - 1];
    const valid = fields.length === 0 ? true : await trigger(fields);
    if (valid) setStep((s) => Math.min(6, s + 1));
    else toast.error('Please fix the highlighted fields');
  };

  const back = () => setStep((s) => Math.max(1, s - 1));

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    toast.success('Application submitted successfully');
  };

  const v = getValues();

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Apply' }]} />
      <h1 className="mb-6 font-display text-2xl font-bold">New Application</h1>

      <div className="card p-5 sm:p-8">
        <WizardSteps steps={STEP_LABELS} current={step} />

        <form onSubmit={handleSubmit(onSubmit)}>
          {step === 1 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label">Full name</label>
                <input className="input" {...register('fullName')} />
                {errors.fullName && <p className="mt-1 text-xs text-danger">{errors.fullName.message}</p>}
              </div>
              <div>
                <label className="label">Date of birth</label>
                <input type="date" className="input" {...register('dob')} />
                {errors.dob && <p className="mt-1 text-xs text-danger">{errors.dob.message}</p>}
              </div>
              <div>
                <label className="label">Gender</label>
                <select className="input" {...register('gender')}>
                  <option value="">Select</option>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
                {errors.gender && <p className="mt-1 text-xs text-danger">{errors.gender.message}</p>}
              </div>
              <div>
                <label className="label">Email address</label>
                <input type="email" className="input" {...register('email')} />
                {errors.email && <p className="mt-1 text-xs text-danger">{errors.email.message}</p>}
              </div>
              <div>
                <label className="label">Phone number</label>
                <input className="input" {...register('phone')} />
                {errors.phone && <p className="mt-1 text-xs text-danger">{errors.phone.message}</p>}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label">Address line</label>
                <input className="input" {...register('addressLine')} />
                {errors.addressLine && <p className="mt-1 text-xs text-danger">{errors.addressLine.message}</p>}
              </div>
              <div>
                <label className="label">City</label>
                <input className="input" {...register('city')} />
                {errors.city && <p className="mt-1 text-xs text-danger">{errors.city.message}</p>}
              </div>
              <div>
                <label className="label">State</label>
                <input className="input" {...register('state')} />
                {errors.state && <p className="mt-1 text-xs text-danger">{errors.state.message}</p>}
              </div>
              <div>
                <label className="label">PIN / ZIP code</label>
                <input className="input" {...register('pincode')} />
                {errors.pincode && <p className="mt-1 text-xs text-danger">{errors.pincode.message}</p>}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">Highest qualification</label>
                <input className="input" {...register('qualification')} />
                {errors.qualification && <p className="mt-1 text-xs text-danger">{errors.qualification.message}</p>}
              </div>
              <div>
                <label className="label">Institution name</label>
                <input className="input" {...register('institution')} />
                {errors.institution && <p className="mt-1 text-xs text-danger">{errors.institution.message}</p>}
              </div>
              <div>
                <label className="label">Year of passing</label>
                <input className="input" {...register('yearOfPassing')} />
                {errors.yearOfPassing && <p className="mt-1 text-xs text-danger">{errors.yearOfPassing.message}</p>}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <DocumentUpload label="Educational certificate" hint="PDF, JPG or PNG, up to 5 MB" onFilesChange={setFiles} />
              <DocumentUpload label="Government ID proof" hint="PDF, JPG or PNG, up to 5 MB" onFilesChange={(f) => setFiles((prev) => [...prev, ...f])} />
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5 text-sm">
              <ReviewSection title="Personal Details" rows={[['Full name', v.fullName], ['Date of birth', v.dob], ['Gender', v.gender], ['Email', v.email], ['Phone', v.phone]]} />
              <ReviewSection title="Address" rows={[['Address', v.addressLine], ['City', v.city], ['State', v.state], ['PIN/ZIP', v.pincode]]} />
              <ReviewSection title="Education" rows={[['Qualification', v.qualification], ['Institution', v.institution], ['Year of passing', v.yearOfPassing]]} />
              <ReviewSection title="Documents" rows={[['Files uploaded', String(files.length)]]} />
            </div>
          )}

          {step === 6 && (
            <div className="py-10 text-center">
              {submitted ? (
                <>
                  <FiCheckCircle className="mx-auto mb-3 text-5xl text-success" />
                  <h2 className="font-display text-xl font-bold">Application Submitted!</h2>
                  <p className="mt-1 text-sm text-slate-500">Reference ID: APP-24099 &middot; You'll get updates by email and in Notifications.</p>
                </>
              ) : (
                <>
                  <p className="mb-6 text-sm text-slate-500">Everything looks good. Submit your application to complete the process.</p>
                  <button onClick={handleSubmit(onSubmit)} className="btn-primary">Submit Application</button>
                </>
              )}
            </div>
          )}

          {step < 6 && (
            <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
              <button type="button" onClick={back} disabled={step === 1} className="btn-ghost disabled:opacity-40">
                <FiArrowLeft /> Back
              </button>
              <button type="button" onClick={next} className="btn-primary">
                {step === 5 ? 'Proceed to submit' : 'Continue'} <FiArrowRight />
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

function ReviewSection({ title, rows }) {
  return (
    <div className="rounded-xl2 border border-slate-100 p-4 dark:border-slate-800">
      <h4 className="mb-2 font-display font-semibold">{title}</h4>
      <dl className="grid gap-2 sm:grid-cols-2">
        {rows.map(([k, val]) => (
          <div key={k} className="flex justify-between gap-3 sm:justify-start">
            <dt className="text-slate-400">{k}:</dt>
            <dd className="font-medium">{val || '—'}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
