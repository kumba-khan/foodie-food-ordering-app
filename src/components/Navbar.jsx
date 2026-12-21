
import { Link, NavLink ,useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

function Navbar() {
    const { totalItems, toggleCart } = useCart();
    const { user, loading, isAdmin, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login', { replace: true });
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    return (       
 <header className="sticky top-0 z-50 bg-[#090700] text-white shadow-md">
            <nav className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-wrap items-center justify-between gap-5">

                {/* Logo */}
                <Link to={isAdmin ? '/admin' : '/'} className="flex items-center gap-2">
                    <span className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white text-xl font-bold">
                        F
                    </span>
                    <span className="text-2xl font-bold tracking-wide">
                        Foodie<span className="text-orange-500">.</span>
                    </span>
                </Link>

                {/* Main Navigation */}
                
{/* Main Navigation */}
<div className="flex flex-wrap items-center justify-center gap-5 md:gap-8 text-sm font-medium text-gray-300">

    {!loading && user && isAdmin ? (
        <>
            <NavLink to="/admin" end className={({ isActive }) =>
                `${isActive ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400 transition`
            }>
                Dashboard
            </NavLink>

            <NavLink to="/menu" className={({ isActive }) =>
                `${isActive ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400 transition`
            }>
                Menu
            </NavLink>

            <NavLink to="/admin/foods" className={({ isActive }) =>
                `${isActive ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400 transition`
            }>
                Manage Foods
            </NavLink>

            <NavLink to="/admin/orders" className={({ isActive }) =>
                `${isActive ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400 transition`
            }>
                Manage Orders
            </NavLink>
        </>
    ) : (
        <>
            <NavLink to="/" end className={({ isActive }) =>
                `${isActive ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400 transition`
            }>
                Home
            </NavLink>

            <NavLink to="/menu" className={({ isActive }) =>
                `${isActive ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400 transition`
            }>
                Menu
            </NavLink>

            {!loading && user && (
                <>
                    <NavLink to="/orders" className={({ isActive }) =>
                        `${isActive ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400 transition`
                    }>
                        My Orders
                    </NavLink>

                    <NavLink to="/profile" className={({ isActive }) =>
                        `${isActive ? 'text-yellow-400' : 'text-gray-300'} hover:text-yellow-400 transition`
                    }>
                        Profile
                    </NavLink>
                </>
            )}
        </>
    )}
</div>


                {/* Account and Cart */}
                <div className="flex items-center gap-4">
                    {!loading && (
                        user ? (
                            <>
                                {!isAdmin && (
                                    <button
                                        type="button"
                                        onClick={toggleCart}
                                        className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg font-semibold transition"
                                    >
                                        Cart ({totalItems})
                                    </button>
                                )}

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="border border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white px-5 py-3 rounded-lg font-semibold transition"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="text-gray-200 hover:text-orange-400 transition"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg font-semibold transition"
                                >
                                    Registration
                                </Link>
                            </>
                        )
                    )}
                </div>

            </nav>
        </header>
    );
}

export default Navbar;
