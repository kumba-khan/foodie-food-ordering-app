
import { useEffect, useState } from 'react';

import Navbar from './components/Navbar';
import FoodList from './components/FoodList';
import Cart from './components/Cart';

import { getFoodItems } from './services/foodService';

function App() {
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFoodItems = async () => {
      try {
        const data = await getFoodItems();
        setFoodItems(data);
      } catch (err) {
        console.error('Error fetching food:', err);
        setError('Unable to load meals. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchFoodItems();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <main
        id="menu"
        className="max-w-7xl mx-auto px-6 py-10"
      >

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Explore Our Menu
          </h2>

          <p className="text-gray-500 mt-2">
            Discover delicious meals prepared just for you.
          </p>
        </div>

        <FoodList
          foodItems={foodItems}
          loading={loading}
          error={error}
        />

      </main>

      <Cart />

    </div>
  );
}

export default App;
