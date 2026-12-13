
import { useEffect, useRef, useState } from 'react';
import { AuthContext } from './AuthContext';
import { supabase } from '../lib/supabaseClient';

export function AuthProvider({ children }) {
  // States

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const profileRequest = useRef(0);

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

        setUser(currentUser);

        if (currentUser) {
          await fetchProfile(currentUser.id);
        } else {
          setProfile(null);
        }

        setLoading(false);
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
