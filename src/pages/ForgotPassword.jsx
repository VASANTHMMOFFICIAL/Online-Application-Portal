import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiCheckCircle } from 'react-icons/fi';
import AuthCard from '../components/AuthCard.jsx';

const schema = z.object({ email: z.string().email('Enter a valid email address') });

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 700));
    setSent(true);
    toast.success('Reset code sent to your email');
  };

  return (
    <AuthCard title="Forgot password" subtitle="We'll email you a code to reset it">
      {sent ? (
        <div className="text-center">
          <FiCheckCircle className="mx-auto mb-3 text-4xl text-success" />
          <p className="text-sm text-slate-600 dark:text-slate-300">A reset code has been sent. Enter it to continue.</p>
          <button onClick={() => navigate('/verify-otp')} className="btn-primary mt-5 w-full">
            Enter code
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">Email address</label>
            <input type="email" className="input" placeholder="you@example.com" {...register('email')} />
            {errors.email && <p className="mt-1 text-xs text-danger">{errors.email.message}</p>}
          </div>
          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? 'Sending...' : 'Send reset code'}
          </button>
          <p className="text-center text-sm text-slate-500">
            Remembered it? <Link to="/login" className="font-semibold text-primary hover:underline">Back to login</Link>
          </p>
        </form>
      )}
    </AuthCard>
  );
}
