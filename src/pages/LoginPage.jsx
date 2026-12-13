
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
        }
    } catch (err) {
        setError(err.message || 'Unable to sign in. Please try again.');
    } finally {
        setLoading(false);
    }
};


  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-orange-600 text-center">
          Foodie
        </h1>

        <h2 className="text-2xl font-bold text-gray-800 text-center mt-6">
          Welcome Back!
        </h2>

        <p className="text-gray-500 text-center mt-2">
          Sign in to continue ordering your favourite meals.
        </p>

        {error && (
          <p className="mt-5 p-3 rounded-lg bg-red-100 text-red-700 text-sm">
            {error}
          </p>
        )}
        {message && (
          <p className="mt-5 p-3 rounded-lg bg-green-100 text-green-700 text-sm">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading || verifying}
            className="w-full bg-orange-500 text-white font-semibold py-3 rounded-lg hover:bg-orange-600 disabled:opacity-60"
          >
{verifying
  ? 'Verifying Email...'
  : loading
    ? 'Signing in...'
    : 'Sign In'}          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-orange-600 font-semibold hover:underline">
            Create one
          </Link>
        </p>

        <p className="text-center mt-4">
          <Link to="/" className="text-sm text-gray-500 hover:text-orange-600">
            Back to Home
          </Link>
        </p>
      </div>
    </main>
  );
}

export default LoginPage;
