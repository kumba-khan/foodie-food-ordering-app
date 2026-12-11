
import { useAuth } from '../hooks/useAuth';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogout = async () => {
    setLoading(true);
    setError('');

    try {
      await logout();
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Unable to log out. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-orange-600 text-center">
          Foodie
        </h1>

        <h2 className="text-2xl font-bold text-gray-800 text-center mt-6">
          My Profile
        </h2>

        <div className="mt-8 space-y-5">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">Full Name</p>
            <p className="font-semibold text-gray-800 mt-1">
              {user?.user_metadata?.full_name || 'Not provided'}
            </p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">Email Address</p>
            <p className="font-semibold text-gray-800 mt-1">
              {user?.email}
            </p>
          </div>

          {error && (
            <p className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
              {error}
            </p>
          )}

          <button
            onClick={handleLogout}
            disabled={loading}
            className="w-full bg-red-500 text-white font-semibold py-3 rounded-lg hover:bg-red-600 disabled:opacity-60"
          >
            {loading ? 'Logging out...' : 'Logout'}
          </button>

          <Link
            to="/"
            className="block text-center text-orange-600 hover:underline"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

export default ProfilePage;
