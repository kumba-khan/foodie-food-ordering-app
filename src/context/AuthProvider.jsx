
import { useEffect, useRef, useState } from 'react';
import { AuthContext } from './AuthContext';
import { supabase } from '../lib/supabaseClient';

const SESSION_DURATION = 24 * 60 * 60 * 1000;
const SESSION_KEY = 'foodie-session-started-at';

export function AuthProvider({ children }) {
  // States

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const profileRequest = useRef(0);

  // Check whether the 24-hour session has expired
const isSessionExpired = () => {
    const sessionStartedAt = localStorage.getItem(SESSION_KEY);

    if (!sessionStartedAt) return false;

    const elapsedTime = Date.now() - Number(sessionStartedAt);

    return elapsedTime >= SESSION_DURATION;
};

// Clear the session and redirect to registration
const expireSession = async () => {
    localStorage.removeItem(SESSION_KEY);

    await supabase.auth.signOut();

    window.location.replace('/login');
};

  // fetchProfile function

  const fetchProfile = async (userId) => {
    const requestId = ++profileRequest.current;

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (requestId !== profileRequest.current) return;

    if (error) {
      console.error('Error fetching profile:', error);
      setProfile(null);
    } else {
      setProfile(data);
    }
  };

  useEffect(() => {
    // Authentication logic

    let mounted = true;

    const getInitialSession = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error('Error getting session:', error);
      }

     if (mounted) {
    const currentUser = data?.session?.user ?? null;

    if (currentUser) {
        let sessionStartedAt = localStorage.getItem(SESSION_KEY);

        // Start tracking existing sessions that don't have a timestamp
        if (!sessionStartedAt) {
            sessionStartedAt = Date.now().toString();
            localStorage.setItem(SESSION_KEY, sessionStartedAt);
        }

        // Check whether the session has expired
        if (isSessionExpired()) {
            await expireSession();

            if (mounted) {
                setUser(null);
                setProfile(null);
                setLoading(false);
            }

            return;
        }

        setUser(currentUser);
        await fetchProfile(currentUser.id);
    } else {
        localStorage.removeItem(SESSION_KEY);
        setUser(null);
        setProfile(null);
    }

    if (mounted) {
        setLoading(false);
    }
}
    };

    getInitialSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
  
      if (mounted) {
        setTimeout(async () => {
          if (!mounted) return;

          if (event === 'INITIAL_SESSION') return;

          const currentUser = session?.user ?? null;

          setUser(currentUser);

          if (currentUser) {
            setLoading(true);
            await fetchProfile(currentUser.id);
          } else {
            profileRequest.current++;
            setProfile(null);
          }

          setLoading(false);
        }, 0);
      }
    });

    return () => {
      mounted = false;
      profileRequest.current++;
      subscription.unsubscribe();
    };
  }, []);

  // Automatically expire the session after 24 hours
useEffect(() => {
    if (!user) return;

    let timeoutId;
    let isExpiring = false;

    const checkSessionExpiry = () => {
        if (isExpiring) return;

        let sessionStartedAt = localStorage.getItem(SESSION_KEY);

        if (!sessionStartedAt) {
            sessionStartedAt = Date.now().toString();
            localStorage.setItem(SESSION_KEY, sessionStartedAt);
        }

        const elapsedTime = Date.now() - Number(sessionStartedAt);
        const remainingTime = SESSION_DURATION - elapsedTime;

        if (remainingTime <= 0) {
            isExpiring = true;
            expireSession();
            return;
        }

        clearTimeout(timeoutId);

        timeoutId = setTimeout(() => {
            isExpiring = true;
            expireSession();
        }, remainingTime);
    };

    // Check immediately when the effect runs
    checkSessionExpiry();

    // Check again when the user returns to the browser tab
    const handleVisibilityChange = () => {
        if (document.visibilityState === 'visible') {
            checkSessionExpiry();
        }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
        clearTimeout(timeoutId);
        document.removeEventListener(
            'visibilitychange',
            handleVisibilityChange
        );
    };
}, [user]);

  // register function

  const register = async ({ fullName, email, password }) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/login?verified=true`,
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) throw error;

    return data;
  };

  // login function

 
const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) throw error;

    // start a new 24hours session
    localStorage.setItem(SESSION_KEY, Date.now().toString());

    const { data: userProfile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .maybeSingle();

    if (profileError) throw profileError;

    setProfile(userProfile);

    return {
        ...data,
        profile: userProfile,
    };
};


  // logout function

  const logout = async () => {
    localStorage.removeItem(SESSION_KEY);

    const { error } = await supabase.auth.signOut();

    if (error) throw error;
};

  const role = profile?.role ?? null;
  const isAdmin = role === 'admin';
  

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
        profile,
        role,
        isAdmin,
        isAuthenticated: Boolean(user),
      }}
    >

      {children}
    </AuthContext.Provider>
  );
}
