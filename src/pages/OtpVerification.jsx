import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthCard from '../components/AuthCard.jsx';

export default function OtpVerification() {
  const [digits, setDigits] = useState(Array(6).fill(''));
  const refs = useRef([]);
  const navigate = useNavigate();

  const handleChange = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...digits];
    next[i] = val;
    setDigits(next);
    if (val && i < 5) refs.current[i + 1]?.focus();
  };

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus();
  };

  const verify = async (e) => {
    e.preventDefault();
    if (digits.join('').length < 6) {
      toast.error('Enter the full 6-digit code');
      return;
    }
    await new Promise((r) => setTimeout(r, 600));
    toast.success('Identity verified');
    navigate('/dashboard');
  };

  return (
    <AuthCard title="Verify your identity" subtitle="Enter the 6-digit code sent to your email/phone">
      <form onSubmit={verify} className="space-y-6">
        <div className="flex justify-between gap-2">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => (refs.current[i] = el)}
              value={d}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              inputMode="numeric"
              maxLength={1}
              className="input h-14 w-12 text-center text-lg font-semibold"
              aria-label={`Digit ${i + 1}`}
            />
          ))}
        </div>
        <button type="submit" className="btn-primary w-full">Verify code</button>
        <p className="text-center text-sm text-slate-500">
          Didn't get a code? <button type="button" className="font-semibold text-primary hover:underline" onClick={() => toast.success('Code resent')}>Resend</button>
        </p>
      </form>
    </AuthCard>
  );
}
