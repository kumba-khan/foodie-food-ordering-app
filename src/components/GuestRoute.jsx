
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function GuestRoute() {
    const { user, loading, isAdmin } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600">
                    Checking authentication...
                </p>
            </div>
        );
    }

    if (user) {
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
