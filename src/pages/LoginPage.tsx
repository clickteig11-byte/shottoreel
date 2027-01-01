import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandMark } from '../components/BrandMark';
import { ADMIN_PATH, supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';
import type { NicheKey } from '../data/niches';
import { VEHICLE_LABELS } from '../lib/portal-types';

type AuthMode = 'signin' | 'signup';

export function LoginPage() {
  const { configured, loading, user, profile } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<AuthMode>('signin');
  const [useMagicLink, setUseMagicLink] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [niche, setNiche] = useState<NicheKey>('boats');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && user && profile) {
      navigate(profile.role === 'admin' ? ADMIN_PATH : '/portal', {
        replace: true,
      });
    }
  }, [loading, user, profile, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setError(null);
    setMessage(null);
    setBusy(true);

    try {
      if (mode === 'signin' && useMagicLink) {
        const { error: err } = await supabase.auth.signInWithOtp({
          email: email.trim(),
          options: { emailRedirectTo: `${window.location.origin}/login` },
        });
        if (err) throw err;
        setMessage('Check your email for your sign-in link.');
      } else if (mode === 'signin') {
        const { error: err } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (err) throw err;
      } else {
        const { error: err } = await supabase.auth.signUp({
          email: email.trim(),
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
        setMessage(
          'Account created. Check your email to confirm, then sign in to claim your free sample reel.'
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-page">
      <Link
        to="/"
        className="brand"
        style={{ marginBottom: 24, textDecoration: 'none' }}
      >
        <BrandMark size={30} />
        SHOTTOREEL
      </Link>

      <div className="auth-card">
        <h1 className="auth-title">
          {mode === 'signin' ? 'Client Portal Sign In' : 'Create Dealer Account'}
        </h1>
        <p className="auth-sub">
          {mode === 'signin'
            ? 'Send lot photos, review finished Reels, and download ready-to-post ads.'
            : 'Every new dealership starts with 1 free sample reel credit.'}
        </p>

        {!configured && (
          <div className="portal-alert portal-alert-info">
            Connect your Supabase project by adding{' '}
            <code>VITE_SUPABASE_URL</code> and{' '}
            <code>VITE_SUPABASE_ANON_KEY</code> in Vercel Environment Variables
            (and running <code>supabase/migrations/001_shottoreel_portal.sql</code>
            ).
          </div>
        )}

        <div className="auth-mode-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signin'}
            className={`auth-mode-tab${mode === 'signin' ? ' active' : ''}`}
            onClick={() => {
              setMode('signin');
              setError(null);
              setMessage(null);
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signup'}
            className={`auth-mode-tab${mode === 'signup' ? ' active' : ''}`}
            onClick={() => {
              setMode('signup');
              setUseMagicLink(false);
              setError(null);
              setMessage(null);
            }}
          >
            New Dealership
          </button>
        </div>

        {error && <div className="portal-alert portal-alert-error">{error}</div>}
        {message && <div className="portal-alert portal-alert-ok">{message}</div>}

        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          {mode === 'signup' && (
            <>
              <div className="portal-field">
                <label htmlFor="auth-company">Dealership Name</label>
                <input
                  id="auth-company"
                  className="portal-input"
                  placeholder="Harborline Marine"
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
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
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
            <label htmlFor="auth-email">Work Email</label>
            <input
              id="auth-email"
              type="email"
              className="portal-input"
              placeholder="you@dealership.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {!(mode === 'signin' && useMagicLink) && (
            <div className="portal-field">
              <label htmlFor="auth-password">Password</label>
              <input
                id="auth-password"
                type="password"
                className="portal-input"
                placeholder="At least 8 characters"
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          )}

          <button
            type="submit"
            className="btn btn-cobalt"
            disabled={!configured || busy}
            style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}
          >
            {busy
              ? 'Please wait...'
              : mode === 'signin'
                ? useMagicLink
                  ? 'Email Sign-In Link'
                  : 'Sign In'
                : 'Create Account'}
          </button>

          {mode === 'signin' && (
            <button
              type="button"
              className="portal-nav-btn"
              style={{ justifyContent: 'center', fontSize: 13 }}
              onClick={() => setUseMagicLink((prev) => !prev)}
            >
              {useMagicLink ? 'Use password instead' : 'Email me a magic link instead'}
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
