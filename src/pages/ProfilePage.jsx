
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';
import { supabase } from '../lib/supabaseClient';

function ProfilePage() {
  const { user, profile, logout } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');

  const [loading, setLoading] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || '');
      setPhone(profile.phone || '');
      setDeliveryAddress(profile.delivery_address || '');
    }
  }, [profile]);

  const handleSave = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }

    if (phone && !/^\d{9}$/.test(phone)) {
      setError('Phone number must contain exactly 9 digits.');
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          full_name: fullName.trim(),
          phone: phone || null,
          delivery_address: deliveryAddress.trim() || null,
        })
        .eq('id', user.id);

      if (error) throw error;

      setMessage('Your profile has been updated successfully.');
    } catch (err) {
      console.error('Profile update failed:', err);
      setError(err.message || 'Unable to update your profile.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLogoutLoading(true);
    setError('');

    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to log out. Please try again.');
    } finally {
      setLogoutLoading(false);
    }
  };


  return (
    <main className="min-h-screen bg-[#FAF6F0] px-4 py-10">
      <div className="max-w-2xl mx-auto bg-[#FAF6F0] rounded-4xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-orange-600 text-center">
          Foodie
        </h1>

        <h2 className="text-2xl font-bold text-gray-800 text-center mt-6">
          My Profile
        </h2>

        <p className="text-gray-500 text-center mt-2">
          Manage your personal and delivery information.
        </p>

        <form onSubmit={handleSave} className="mt-8 space-y-5">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>

            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={user?.email || ''}
              readOnly
              className="w-full border border-gray-200 bg-gray-100 rounded-lg px-4 py-3 text-gray-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>

            <input
              type="tel"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value.replace(/\D/g, '').slice(0, 9))
              }
              placeholder="Enter your 9-digit phone number"
              maxLength={9}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Delivery Address
            </label>

            <textarea
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="Enter your delivery address"
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">Account Role</p>
            <p className="font-semibold text-gray-800 mt-1 capitalize">
              {profile?.role || 'Customer'}
            </p>
          </div>

          {error && (
            <p className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
              {error}
            </p>
          )}

          {message && (
            <p className="bg-green-100 text-green-700 p-3 rounded-lg text-sm">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-500 text-white font-semibold py-3 rounded-lg hover:bg-orange-600 disabled:opacity-60"
          >
            {loading ? 'Saving Changes...' : 'Save Changes'}
          </button>

        </form>

        <button
          onClick={handleLogout}
          disabled={logoutLoading}
          className="w-full mt-4 bg-red-500 text-white font-semibold py-3 rounded-lg hover:bg-red-600 disabled:opacity-60"
        >
          {logoutLoading ? 'Logging out...' : 'Logout'}
        </button>

        <Link
          to="/"
          className="block text-center text-orange-600 hover:underline mt-5"
        >
          Back to Home
        </Link>

      </div>
    </main>
  );
}

export default ProfilePage;
