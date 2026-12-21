
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import { getFoodItemById } from '../services/foodService';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

function FoodDetailsPage() {
  const { id } = useParams();
const { addToCart } = useCart();
const { user, loading: authLoading } = useAuth();
const navigate = useNavigate();

  const [food, setFood] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchFoodItem = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getFoodItemById(id);
        setFood(data);
      } catch (err) {
        console.error('Error fetching food details:', err);
        setError('Unable to load this meal. It may no longer exist.');
      } finally {
        setLoading(false);
      }
    };

    fetchFoodItem();
  }, [id]);

  const increaseQuantity = () => {
    setQuantity((current) => current + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((current) => Math.max(1, current - 1));
  };

  const handleAddToCart = () => {
  if (authLoading) return;

  if (!user) {
    navigate('/login');
    return;
  }

  addToCart(food, quantity);
  setAdded(true);
};

  if (loading) {
    return (
      <p className="text-center py-16 text-gray-600">
        Loading meal details...
      </p>
    );
  }

  if (error || !food) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <p className="text-red-600 mb-6">
          {error || 'Meal not found.'}
        </p>

        <Link
          to="/"
          className="text-orange-600 font-semibold hover:underline"
        >
          Back to menu
        </Link>
      </div>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <Link
        to="/"
        className="text-orange-600 font-semibold hover:underline"
      >
        ← Back to menu
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8">
        <img
          src={food.image_url}
          alt={food.name}
          className="w-full h-80 md:h-[450px] object-cover rounded-2xl shadow-md"
        />

        <div>
          <span className="text-orange-600 font-semibold">
            {food.category}
          </span>

          <h1 className="text-3xl font-bold text-gray-800 mt-3">
            {food.name}
          </h1>

          <p className="text-gray-600 leading-relaxed mt-5">
            {food.description}
          </p>

          <p className="text-2xl font-bold text-orange-600 mt-6">
            {Number(food.price).toFixed(2)}
          </p>

          <p className={`mt-3 font-semibold ${
            food.is_available ? 'text-green-600' : 'text-red-600'
          }`}>
            {food.is_available ? 'Available' : 'Currently unavailable'}
          </p>

          {food.is_available && (
            <>
              <div className="flex items-center gap-5 mt-8">
                <span className="font-semibold text-gray-700">
                  Quantity:
                </span>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={decreaseQuantity}
                    disabled={quantity === 1}
                    className="w-10 h-10 rounded-lg bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>

                  <span className="font-bold text-lg">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={increaseQuantity}
                    className="w-10 h-10 rounded-lg bg-gray-200 hover:bg-gray-300"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full mt-8 bg-orange-500 text-white py-3 rounded-xl font-semibold hover:bg-orange-600 transition"
              >
                Add {quantity} to Cart
              </button>

              {added && (
                <p className="text-green-600 font-medium mt-4">
                  {quantity} {food.name} added to your cart!
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}

export default FoodDetailsPage;
