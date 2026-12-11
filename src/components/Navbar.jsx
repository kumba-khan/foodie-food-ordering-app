
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

function Navbar() {
    const { totalItems, toggleCart } = useCart();
    const { user, loading } = useAuth();

    return (
        <header className="bg-white shadow-sm px-6 md:px-10 py-5">
            <nav className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
                <Link to="/" className="text-3xl font-bold text-orange-600">
                    Foodie
                </Link>

                <div className="flex items-center gap-4 md:gap-6">
                    <Link to="/" className="text-gray-700 hover:text-orange-600">
                        Home
                    </Link>

                    <Link to="/#menu" className="text-gray-700 hover:text-orange-600">
                        Menu
                    </Link>

                    
{!loading && (
    user ? (
        <>
            <Link
                to="/profile"
                className="text-gray-700 hover:text-orange-600"
            >
                My Profile
            </Link>

            <Link
                to="/orders"
                className="text-gray-700 hover:text-orange-600"
            >
                My Orders
            </Link>
        </>
    ) : (
        <>
            <Link
                to="/login"
                className="text-gray-700 hover:text-orange-600"
            >
                Login
            </Link>

            <Link
                to="/register"
                className="text-gray-700 hover:text-orange-600"
            >
                Register
            </Link>
        </>
    )
)}


                    <button
                        onClick={toggleCart}
                        className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600"
                    >
                        Cart ({totalItems})
                    </button>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
