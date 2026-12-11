
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function AdminRoute() {
const { user, profile, loading } = useAuth();

const isAdmin = profile?.role === 'admin';  console.log(
  'ADMIN ROUTE:',
  JSON.stringify({
    user: user?.email,
    isAdmin,
    loading,
  })
);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">
          Verifying administrator access...
        </p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default AdminRoute;
