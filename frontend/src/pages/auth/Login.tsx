
import { useState, type FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from 'lucide-react';
import axios from 'axios';
import api from '../../services/api';
import { useAuthStore } from '../../stores/auth.store';

interface LoginResponse {
  message: string;
  accessToken: string;
  tokenType: string;
}

interface ApiErrorResponse {
  message?: string | string[];
}

interface LoginLocationState {
  message?: string;
}

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const successMessage = (location.state as LoginLocationState | null)?.message;

  const accessToken = useAuthStore((state) => state.accessToken);
  const setAccessToken = useAuthStore((state) => state.setAccessToken);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (accessToken) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post<LoginResponse>('/auth/login', {
        email: email.trim(),
        password,
      });

      setAccessToken(response.data.accessToken);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      if (axios.isAxiosError<ApiErrorResponse>(err)) {
        const message = err.response?.data?.message;

        setError(
          Array.isArray(message)
            ? message[0]
            : message || 'Unable to sign in. Please check your connection.',
        );
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen bg-white">
      {/* Branding panel */}
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-brand-950 p-12 text-white lg:flex">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-24 h-[30rem] w-[30rem] rounded-full border border-white/10" />
        <div className="absolute right-20 top-1/3 h-64 w-64 rounded-full bg-accent-500/10 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500 text-brand-950">
            <Building2 size={25} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-wide">AQIM</h1>
            <p className="text-xs tracking-[0.2em] text-slate-300">
              CONSTRUCTION MANAGEMENT
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-xl">
          <span className="mb-5 inline-flex rounded-full border border-accent-500/30 bg-accent-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-accent-400">
            BUILD SMARTER. MANAGE BETTER.
          </span>

          <h2 className="text-5xl font-bold leading-tight">
            Bring every part of your construction business together.
          </h2>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
            Manage projects, coordinate teams, track progress, and make better
            decisions from one connected workspace.
          </p>
        </div>

        <p className="relative z-10 text-sm text-slate-400">
          © {new Date().getFullYear()} AQIM. All rights reserved.
        </p>
      </section>

      {/* Login form */}
      <section className="flex min-h-screen w-full items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-950 text-accent-500">
                <Building2 size={25} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-brand-950">AQIM</h1>
                <p className="text-xs tracking-wider text-slate-500">
                  CONSTRUCTION MANAGEMENT
                </p>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent-600">
              Welcome back
            </p>
            <h2 className="text-3xl font-bold text-brand-950">
              Sign in to AQIM
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Enter your account details to access your construction workspace.
            </p>
          </div>

          {successMessage && (
            <div
              role="status"
              className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
            >
              {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-accent-500 focus:bg-white focus:ring-4 focus:ring-accent-500/10"
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Password
                </label>
              </div>

              <div className="relative">
                <LockKeyhole
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  maxLength={128}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-12 text-sm text-slate-900 outline-none transition focus:border-accent-500 focus:bg-white focus:ring-4 focus:ring-accent-500/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-brand-900"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-950 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign in'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="mt-8 text-center text-xs leading-5 text-slate-400">
            Secure access to your AQIM construction workspace.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;
