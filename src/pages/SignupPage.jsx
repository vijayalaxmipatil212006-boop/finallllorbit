import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Eye, EyeOff, Loader2, Lock, Mail, Smartphone, User } from 'lucide-react';
import { useOrbitSplit } from '../context/OrbitSplitContext';
import AuthSplitShell from '../components/auth/AuthSplitShell';
import { Button } from '../components/ui';

export default function SignupPage() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const { signup } = useOrbitSplit();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [upiId, setUpiId] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!name.trim()) {
      errors.name = 'Enter your full name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Enter a valid email address.';
    }
    if (!password || password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError('');
      setShakeKey((k) => k + 1);
      return;
    }

    setFieldErrors({});
    setFormError('');
    setLoading(true);
    await new Promise((r) => window.setTimeout(r, 320));

    const res = await signup({
      name: name.trim(),
      email: email.trim(),
      password,
      upiId: upiId.trim(),
    });
    setLoading(false);

    if (!res.ok) {
      setFormError(res.error);
      setShakeKey((k) => k + 1);
      return;
    }

    navigate('/app', { replace: true });
  };

  return (
    <AuthSplitShell subtitle="Create account">
      <motion.div
        key={shakeKey}
        animate={
          shakeKey > 0 && !shouldReduceMotion
            ? { x: [0, -8, 8, -5, 5, 0] }
            : undefined
        }
        transition={{ duration: 0.35 }}
        className="rounded-3xl border border-white/80 bg-white/95 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_20px_54px_rgba(17,24,39,0.08)] ring-1 ring-slate-200/75 backdrop-blur-md sm:p-9 dark:border-[#303A58] dark:bg-[#1B2340]/95 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_24px_60px_rgba(4,6,15,0.55)] dark:ring-[#303A58]"
      >
        <div>
          <p className="text-xs font-bold tracking-wide text-[#6C4CF1] dark:text-[#9B83FF]">
            GET STARTED FREE
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#111827] dark:text-[#F5F5FC]">
            Create your account
          </h2>
          <p className="mt-1 text-sm text-[#6B7280] dark:text-[#A8B0C5]">
            Start splitting trips, rent, and dinners with friends.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="signup-name"
              className="block text-xs font-semibold text-[#111827] dark:text-[#F5F5FC]"
            >
              Full name
            </label>
            <div className="relative mt-1.5">
              <User
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280] dark:text-[#858FA8]"
                aria-hidden="true"
              />
              <input
                id="signup-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: '' }));
                }}
                placeholder="Santosh Kulkarni"
                className={`min-h-[46px] w-full rounded-xl border bg-[#F6F7FB] pr-3.5 pl-10 text-sm font-medium text-[#111827] placeholder:text-[#6B7280]/60 transition-colors focus:bg-white focus:outline-none dark:bg-[#151B30] dark:text-[#F5F5FC] dark:placeholder:text-[#858FA8] dark:focus:bg-[#202945] ${
                  fieldErrors.name
                    ? 'border-[#EF4444] dark:border-[#FF858E]'
                    : 'border-slate-200 focus:border-[#6C4CF1] dark:border-[#303A58] dark:focus:border-[#9B83FF]'
                }`}
              />
            </div>
            {fieldErrors.name ? (
              <p className="mt-1.5 text-xs font-medium text-[#EF4444] dark:text-[#FF858E]">
                {fieldErrors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="signup-email"
              className="block text-xs font-semibold text-[#111827] dark:text-[#F5F5FC]"
            >
              Email address
            </label>
            <div className="relative mt-1.5">
              <Mail
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280] dark:text-[#858FA8]"
                aria-hidden="true"
              />
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                  if (formError) setFormError('');
                }}
                placeholder="santosh@example.com"
                className={`min-h-[46px] w-full rounded-xl border bg-[#F6F7FB] pr-3.5 pl-10 text-sm font-medium text-[#111827] placeholder:text-[#6B7280]/60 transition-colors focus:bg-white focus:outline-none dark:bg-[#151B30] dark:text-[#F5F5FC] dark:placeholder:text-[#858FA8] dark:focus:bg-[#202945] ${
                  fieldErrors.email
                    ? 'border-[#EF4444] dark:border-[#FF858E]'
                    : 'border-slate-200 focus:border-[#6C4CF1] dark:border-[#303A58] dark:focus:border-[#9B83FF]'
                }`}
              />
            </div>
            {fieldErrors.email ? (
              <p className="mt-1.5 text-xs font-medium text-[#EF4444] dark:text-[#FF858E]">
                {fieldErrors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="signup-password"
              className="block text-xs font-semibold text-[#111827] dark:text-[#F5F5FC]"
            >
              Password
            </label>
            <div className="relative mt-1.5">
              <Lock
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280] dark:text-[#858FA8]"
                aria-hidden="true"
              />
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password)
                    setFieldErrors((p) => ({ ...p, password: '' }));
                }}
                placeholder="At least 6 characters"
                className={`min-h-[46px] w-full rounded-xl border bg-[#F6F7FB] pr-11 pl-10 text-sm font-medium text-[#111827] placeholder:text-[#6B7280]/60 transition-colors focus:bg-white focus:outline-none dark:bg-[#151B30] dark:text-[#F5F5FC] dark:placeholder:text-[#858FA8] dark:focus:bg-[#202945] ${
                  fieldErrors.password
                    ? 'border-[#EF4444] dark:border-[#FF858E]'
                    : 'border-slate-200 focus:border-[#6C4CF1] dark:border-[#303A58] dark:focus:border-[#9B83FF]'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-1.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#6B7280] transition-colors hover:bg-slate-200/70 hover:text-[#111827] dark:text-[#A8B0C5] dark:hover:bg-[#283250] dark:hover:text-[#F5F5FC]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {fieldErrors.password ? (
              <p className="mt-1.5 text-xs font-medium text-[#EF4444] dark:text-[#FF858E]">
                {fieldErrors.password}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="signup-upi"
              className="block text-xs font-semibold text-[#111827] dark:text-[#F5F5FC]"
            >
              UPI ID <span className="font-normal text-[#6B7280] dark:text-[#858FA8]">(optional)</span>
            </label>
            <div className="relative mt-1.5">
              <Smartphone
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280] dark:text-[#858FA8]"
                aria-hidden="true"
              />
              <input
                id="signup-upi"
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="santosh@okaxis"
                className="min-h-[46px] w-full rounded-xl border border-slate-200 bg-[#F6F7FB] pr-3.5 pl-10 text-sm font-medium text-[#111827] placeholder:text-[#6B7280]/60 transition-colors focus:bg-white focus:border-[#6C4CF1] focus:outline-none dark:border-[#303A58] dark:bg-[#151B30] dark:text-[#F5F5FC] dark:placeholder:text-[#858FA8] dark:focus:border-[#9B83FF] dark:focus:bg-[#202945]"
              />
            </div>
          </div>

          {formError ? (
            <div
              role="alert"
              className="rounded-xl bg-[#EF4444]/10 px-3.5 py-2.5 text-xs font-semibold text-[#EF4444] dark:bg-[#FF858E]/15 dark:text-[#FF858E]"
            >
              {formError}
            </div>
          ) : null}

          <Button type="submit" size="lg" fullWidth disabled={loading}>
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Creating account...
              </span>
            ) : (
              'Create account'
            )}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-[#6B7280] dark:text-[#A8B0C5]">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-bold text-[#6C4CF1] hover:underline dark:text-[#9B83FF]"
          >
            Log in
          </Link>
        </p>
      </motion.div>
    </AuthSplitShell>
  );
}
