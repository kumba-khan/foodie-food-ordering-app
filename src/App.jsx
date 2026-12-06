
import { useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import FoodList from './components/FoodList';
import Cart from './components/Cart';
import ProtectedRoute from './components/ProtectedRoute';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';

import { getFoodItems } from './services/foodService';

function HomePage() {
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

      <main id="menu" className="max-w-7xl mx-auto px-6 py-10">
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

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/profile" element={<ProfilePage />} />
      </Route>
    </Routes>
  );
}

export default App;
