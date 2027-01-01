import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { BrandMark } from '../components/BrandMark';
import { ADMIN_PATH, supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';
import type { NicheKey } from '../data/niches';
import { VEHICLE_LABELS } from '../lib/portal-types';

type AuthMode = 'signin' | 'signup';

function EyeIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    );
  }
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function mapAuthError(raw: string): string {
  const msg = raw.toLowerCase();
  if (msg.includes('invalid login credentials')) {
    return 'Incorrect email or password. Use "Show" on the password field to double-check.';
  }
  if (msg.includes('email not confirmed')) {
    return 'This account is waiting on email confirmation. Disable "Confirm email" in Supabase Auth settings to allow instant sign-in.';
  }
  if (msg.includes('user already registered') || msg.includes('already exists')) {
    return 'An account with this email already exists. Switch to Sign In above.';
  }
  if (msg.includes('rate limit') || msg.includes('too many requests')) {
    return 'Too many attempts right now. Wait a minute and try again.';
  }
  if (msg.includes('password should be at least')) {
    return 'Please choose a password with at least 8 characters.';
  }
  return raw;
}

function getPasswordStrength(pw: string): { score: number; label: string } {
  if (!pw) return { score: 0, label: '' };
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (pw.length >= 12) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw) || /[^A-Za-z0-9]/.test(pw)) score += 1;
  if (score <= 1) return { score: 1, label: 'Weak' };
  if (score === 2) return { score: 2, label: 'Fair' };
  if (score === 3) return { score: 3, label: 'Good' };
  return { score: 4, label: 'Strong' };
}

export function LoginPage() {
  const { configured, loading, user, profile, profileError } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialMode: AuthMode =
    searchParams.get('mode') === 'signup' ? 'signup' : 'signin';

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [useMagicLink, setUseMagicLink] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [niche, setNiche] = useState<NicheKey>('boats');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const paramMode = searchParams.get('mode');
    if (paramMode === 'signup' || paramMode === 'signin') {
      setMode(paramMode);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!loading && user && profile) {
      navigate(profile.role === 'admin' ? ADMIN_PATH : '/portal', {
        replace: true,
      });
    }
  }, [loading, user, profile, navigate]);

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setUseMagicLink(false);
    setError(null);
    setMessage(null);
    const params = new URLSearchParams(searchParams);
    params.set('mode', next);
    setSearchParams(params, { replace: true });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setError(null);
    setMessage(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }

    if (!(mode === 'signin' && useMagicLink) && password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setBusy(true);

    try {
      if (mode === 'signin' && useMagicLink) {
        const { error: err } = await supabase.auth.signInWithOtp({
          email: cleanEmail,
          options: { emailRedirectTo: `${window.location.origin}/login` },
        });
        if (err) throw err;
        setMessage(
          `One-time sign-in link sent to ${cleanEmail}. Open it to enter your portal.`
        );
      } else if (mode === 'signin') {
        const { data, error: err } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (err) throw err;
        if (!data.session) {
          setError('Could not start a session. Please try again.');
        }
      } else {
        const { data, error: err } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/portal`,
            data: {
              full_name: fullName.trim(),
              company_name: companyName.trim(),
              niche,
            },
          },
        });
        if (err) throw err;

        if (data.session) {
          // Email confirmation is OFF — enter portal immediately
          setMessage('Account created. Opening your dealership portal...');
        } else {
          // Email confirmation is still enabled on the Supabase project
          setMessage(
            'Account created. Check your email once to confirm, or ask your studio admin to turn off email confirmation in Supabase Auth settings.'
          );
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Something went wrong.';
      setError(mapAuthError(msg));
    } finally {
      setBusy(false);
    }
  };

  const strength = getPasswordStrength(password);

  return (
    <div className="auth-split">
      <aside className="auth-panel-brand" aria-label="ShotToReel studio overview">
        <div className="auth-brand-top">
          <Link to="/" className="auth-brand-link">
            <BrandMark size={30} />
            <span>SHOTTOREEL</span>
          </Link>
        </div>

        <div className="auth-brand-copy">
          <p className="auth-brand-kicker">Client Portal</p>
          <h2 className="auth-brand-heading">
            One account for every lot photo and finished reel.
          </h2>
          <p className="auth-brand-sub">
            Built for boat, golf cart, powersports, RV, and tractor dealerships.
            No back-and-forth email chains.
          </p>

          <ul className="auth-benefits">
            <li>
              <span className="auth-benefit-icon">
                <CheckIcon />
              </span>
              <span>1 free sample reel credit added on signup</span>
            </li>
            <li>
              <span className="auth-benefit-icon">
                <CheckIcon />
              </span>
              <span>Upload lot photos and track turnaround live</span>
            </li>
            <li>
              <span className="auth-benefit-icon">
                <CheckIcon />
              </span>
              <span>Review 9:16 cuts, request edits, and download</span>
            </li>
          </ul>
        </div>

        <div className="auth-brand-foot">
          <span>ShotToReel Studio · 48-hour typical turnaround</span>
        </div>
      </aside>

      <main className="auth-panel-form">
        <div className="auth-form-topbar">
          <Link to="/" className="auth-back-link">
            ← Back to ShotToReel
          </Link>
        </div>

        <div className="auth-card-clean">
          <div className="auth-mobile-brand">
            <Link to="/" className="brand">
              <BrandMark size={28} />
              SHOTTOREEL
            </Link>
          </div>

          <h1 className="auth-title">
            {mode === 'signin' ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="auth-sub">
            {mode === 'signin'
              ? 'Sign in to manage orders, review reels, and download ad cuts.'
              : 'Get started in seconds with 1 free sample reel credit.'}
          </p>

          {!configured && (
            <div className="portal-alert portal-alert-info">
              Connect your Supabase project by setting{' '}
              <code>VITE_SUPABASE_URL</code> and{' '}
              <code>VITE_SUPABASE_ANON_KEY</code>.
            </div>
          )}

          <div className="auth-mode-tabs" role="tablist" aria-label="Account mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signin'}
              className={`auth-mode-tab${mode === 'signin' ? ' active' : ''}`}
              onClick={() => switchMode('signin')}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              className={`auth-mode-tab${mode === 'signup' ? ' active' : ''}`}
              onClick={() => switchMode('signup')}
            >
              Create Account
            </button>
          </div>

          {(error || profileError) && (
            <div className="portal-alert portal-alert-error" role="alert">
              {error || profileError}
            </div>
          )}
          {message && (
            <div className="portal-alert portal-alert-ok" role="status">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            {mode === 'signup' && (
              <>
                <div className="auth-field-row">
                  <div className="portal-field">
                    <label htmlFor="auth-company">Dealership Name</label>
                    <input
                      id="auth-company"
                      className="portal-input"
                      placeholder="Harborline Marine"
                      autoComplete="organization"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="portal-field">
                    <label htmlFor="auth-name">Your Name</label>
                    <input
                      id="auth-name"
                      className="portal-input"
                      placeholder="Alex Carter"
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="portal-field">
                  <label htmlFor="auth-niche">Primary Inventory</label>
                  <select
                    id="auth-niche"
                    className="portal-select"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value as NicheKey)}
                  >
                    {(Object.keys(VEHICLE_LABELS) as NicheKey[]).map((key) => (
                      <option key={key} value={key}>
                        {VEHICLE_LABELS[key]}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div className="portal-field">
              <label htmlFor="auth-email">Email</label>
              <input
                id="auth-email"
                type="email"
                className="portal-input"
                placeholder="you@dealership.com"
                autoComplete="email"
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {!(mode === 'signin' && useMagicLink) && (
              <div className="portal-field">
                <div className="auth-label-row">
                  <label htmlFor="auth-password">Password</label>
                  <button
                    type="button"
                    className="auth-show-text-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? 'Hide password' : 'Show password'}
                  </button>
                </div>
                <div className="auth-password-wrap">
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    className="portal-input auth-password-input"
                    placeholder={
                      mode === 'signup'
                        ? 'Create a password (8+ chars)'
                        : 'Enter your password'
                    }
                    autoComplete={
                      mode === 'signup' ? 'new-password' : 'current-password'
                    }
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="auth-password-toggle"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </div>

                {mode === 'signup' && password.length > 0 && (
                  <div className="auth-strength" aria-live="polite">
                    <div className="auth-strength-bars">
                      {[1, 2, 3, 4].map((level) => (
                        <span
                          key={level}
                          className={`auth-strength-bar${
                            strength.score >= level
                              ? ` filled s-${strength.score}`
                              : ''
                          }`}
                        />
                      ))}
                    </div>
                    <span className="auth-strength-label">{strength.label}</span>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-cobalt auth-submit-btn"
              disabled={!configured || busy}
            >
              {busy
                ? 'Please wait...'
                : mode === 'signin'
                  ? useMagicLink
                    ? 'Send One-Time Link'
                    : 'Sign In'
                  : 'Create Free Account'}
            </button>

            {mode === 'signin' && (
              <button
                type="button"
                className="auth-alt-btn"
                onClick={() => {
                  setUseMagicLink((prev) => !prev);
                  setError(null);
                  setMessage(null);
                }}
              >
                {useMagicLink
                  ? 'Sign in with password instead'
                  : 'Email me a one-time link instead'}
              </button>
            )}
          </form>

          <p className="auth-switch-hint">
            {mode === 'signin' ? (
              <>
                New dealership?{' '}
                <button
                  type="button"
                  className="auth-inline-link"
                  onClick={() => switchMode('signup')}
                >
                  Create a free account
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  className="auth-inline-link"
                  onClick={() => switchMode('signin')}
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>
      </main>
    </div>
  );
}
