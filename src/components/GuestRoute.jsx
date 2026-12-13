
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function GuestRoute() {
    const { user, loading, isAdmin } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600">
                    Checking authentication...
                </p>
            </div>
        );
    }

    // Allow the email verification callback to reach LoginPage.
    const isEmailVerified =
        location.pathname === '/login' &&
        new URLSearchParams(location.search).get('verified') === 'true';

    if (user && !isEmailVerified) {
        return (
            <Navigate
                to={isAdmin ? '/admin' : '/'}
                replace
            />
        );
    }

    return <Outlet />;
}

export default GuestRoute;
