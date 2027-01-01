import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from './supabase';
import type { Organization, Profile } from './portal-types';

interface AuthContextValue {
  configured: boolean;
  loading: boolean;
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  organization: Organization | null;
  isAdmin: boolean;
  profileError: string | null;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [sessionReady, setSessionReady] = useState(!isSupabaseConfigured);
  const [profileLoading, setProfileLoading] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);

  const loadProfile = useCallback(async (userId: string) => {
    if (!supabase) return;
    setProfileLoading(true);
    setProfileError(null);
    try {
      const fetchOnce = () =>
        supabase!
          .from('profiles')
          .select('id, email, full_name, org_id, role, created_at')
          .eq('id', userId)
          .maybeSingle();

      let { data: prof, error: profErr } = await fetchOnce();

      // Brief retry in case a brand-new signup trigger row is still committing
      if (!prof && !profErr) {
        await new Promise((r) => setTimeout(r, 350));
        ({ data: prof, error: profErr } = await fetchOnce());
      }

      if (profErr) {
        setProfileError(profErr.message);
        setProfile(null);
        setOrganization(null);
        return;
      }

      if (prof) {
        setProfile(prof as Profile);
        const { data: org } = await supabase
          .from('organizations')
          .select('id, name, niche, created_at')
          .eq('id', prof.org_id)
          .maybeSingle();
        setOrganization((org as Organization) ?? null);
      } else {
        setProfile(null);
        setOrganization(null);
      }
    } catch (err) {
      setProfileError(
        err instanceof Error ? err.message : 'Unable to load account profile.'
      );
      setProfile(null);
      setOrganization(null);
    } finally {
      setProfileLoading(false);
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    if (session?.user?.id) {
      await loadProfile(session.user.id);
    }
  }, [session?.user?.id, loadProfile]);

  // Keep auth subscription strictly synchronous — never await Supabase queries
  // inside onAuthStateChange (avoids supabase-js auth lock deadlocks).
  useEffect(() => {
    if (!supabase) {
      setSessionReady(true);
      return;
    }

    let active = true;
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!active) return;
        setSession(data.session ?? null);
        setSessionReady(true);
      })
      .catch(() => {
        if (!active) return;
        setSession(null);
        setSessionReady(true);
      });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        setSession(nextSession ?? null);
        if (!nextSession) {
          setProfile(null);
          setOrganization(null);
          setProfileError(null);
        }
        setSessionReady(true);
      }
    );

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  // Load profile whenever the signed-in user id changes
  useEffect(() => {
    if (!sessionReady) return;
    if (!session?.user?.id) {
      setProfile(null);
      setOrganization(null);
      setProfileError(null);
      setProfileLoading(false);
      return;
    }
    loadProfile(session.user.id);
  }, [sessionReady, session?.user?.id, loadProfile]);

  const signOut = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setProfile(null);
    setOrganization(null);
    setProfileError(null);
  }, []);

  const loading = !sessionReady || (Boolean(session?.user) && profileLoading);

  return (
    <AuthContext.Provider
      value={{
        configured: isSupabaseConfigured,
        loading,
        session,
        user: session?.user ?? null,
        profile,
        organization,
        isAdmin: profile?.role === 'admin',
        profileError,
        refreshProfile,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
