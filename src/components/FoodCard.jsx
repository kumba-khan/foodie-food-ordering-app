import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

function FoodCard({ food, index }) {
  const { addToCart } = useCart();
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const [showSuccess, setShowSuccess] = useState(false);
  const successTimeout = useRef(null);

  const handleAddToCart = () => {
    // Prevent adding items while authentication is loading.
    if (loading) return;

    // Redirect guests to login.
    if (!user) {
      navigate('/login');
      return;
    }

    // Add food for authenticated users.
    addToCart(food);

    setShowSuccess(true);

    clearTimeout(successTimeout.current);

    successTimeout.current = setTimeout(() => {
      setShowSuccess(false);
    }, 2500);
  };

  useEffect(() => {
    return () => clearTimeout(successTimeout.current);
  }, []);

  return (
    <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
      {showSuccess && (
        <div
          role="status"
          className="fixed top-5 right-5 z-50 bg-green-600 text-white px-5 py-3 rounded-lg shadow-lg animate-pulse"
        >
          ✓ Added successfully to cart!
        </div>
      )}

      {/* Food Image */}
      <Link to={`/food/${food.id}`}>
        <img
          src={`${food.image_url}?auto=format&fit=crop&w=600&q=70`}
          alt={food.name}
          loading={index === 0 ? 'eager' : 'lazy'}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          decoding="async"
          width="600"
          height="208"
          className="w-full h-52 object-cover cursor-pointer"
        />
      </Link>

      <div className="p-5">
        <span className="text-sm text-orange-600 font-semibold">
          {food.category}
        </span>

        {/* Food Name */}
        <Link to={`/food/${food.id}`}>
          <h3 className="text-xl font-bold text-gray-800 mt-2 hover:text-orange-600 transition">
            {food.name}
          </h3>
        </Link>

        <p className="text-gray-500 mt-2">
          {food.description}
        </p>

        <div className="flex items-center justify-between mt-5">
          <span className="text-lg font-bold text-orange-600">
            {Number(food.price).toFixed(2)}
          </span>

          <button
            type="button"
            onClick={handleAddToCart}
            className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600 transition"
          >
            Add to Cart
          </button>
        </div>

        {/* View Details */}
        <Link
          to={`/food/${food.id}`}
          className="block text-center text-orange-600 font-semibold mt-4 hover:underline"
        >
          View Details →
        </Link>
      </div>
    </article>
  );
}

export default FoodCard;