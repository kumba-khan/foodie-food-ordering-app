
import { useEffect, useRef, useState } from 'react';
import {
  Link,
  useNavigate,
  useSearchParams,
} from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function LoginPage() {
  const { login, logout, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const verificationHandled = useRef(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const verified = searchParams.get('verified') === 'true';

    if (!verified || authLoading || verificationHandled.current) {
      return;
    }

    const finishVerification = async () => {
      verificationHandled.current = true;
      setVerifying(true);

      try {
        await logout();

        setMessage(
          'Email verified successfully! You can now log in to your Foodie account.'
        );
      } catch (err) {
        setError(
          'Your email was verified, but we could not complete the sign-out. Please try again.'
        );
      } finally {
        setVerifying(false);
        setSearchParams({}, { replace: true });
      }
    };

    finishVerification();
  }, [searchParams, setSearchParams, logout, authLoading]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await login(email, password);

      const role = data.profile?.role;

      if (role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/', { replace: true });
      } if (role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/menu', { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#090700] flex items-center justify-center px-4 py-10 relative overflow-hidden">

      {/* Background Decorations */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-orange-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 w-full max-w-md bg-[#17130c] border border-orange-500/20 rounded-2xl shadow-2xl shadow-orange-950/30 p-6 sm:p-8">

        <h1 className="text-3xl font-bold text-orange-500 text-center">
          Foodie<span className="text-orange-400">.</span>
        </h1>

        <h2 className="text-2xl font-bold text-white text-center mt-6">
          Welcome Back!
        </h2>

        <p className="text-gray-400 text-center mt-2">
          Sign in to continue ordering your favourite meals.
        </p>

        {error && (
          <p className="mt-5 p-3 rounded-lg bg-red-900/30 text-red-400 text-sm">
            {error}
          </p>
        )}

        {message && (
          <p className="mt-5 p-3 rounded-lg bg-green-900/30 text-green-400 text-sm">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
              className="w-full bg-[#090700] text-white placeholder-gray-500 border border-white/10 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                required
                className="w-full bg-[#090700] text-white placeholder-gray-500 border border-white/10 rounded-lg px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-400 hover:text-orange-400 transition"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c5 0 9 7 9 7a13.16 13.16 0 0 1-2.16 2.84" />
                    <path d="M6.61 6.61C3.62 8.28 2 12 2 12s4 7 10 7a9.7 9.7 0 0 0 5.39-1.61" />
                    <path d="m2 2 20 20" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || verifying}
            className="w-full bg-orange-500 text-white font-semibold py-3 rounded-lg hover:bg-orange-600 disabled:opacity-60 transition duration-300 shadow-lg shadow-orange-500/20"
          >
            {verifying
              ? 'Verifying Email...'
              : loading
                ? 'Signing in...'
                : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-gray-300 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-orange-400 font-semibold hover:underline">
            Create one
          </Link>
        </p>

        <p className="text-center mt-4">
          <Link to="/" className="text-sm text-gray-400 hover:text-orange-400 transition">
            Back to Home
          </Link>
        </p>
      </div>
    </main>
  );
}

export default LoginPage;
