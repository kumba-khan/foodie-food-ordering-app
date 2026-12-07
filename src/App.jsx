
import { useEffect, useState } from 'react';
import { Routes, Route, Outlet, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import FoodList from './components/FoodList';
import Cart from './components/Cart';
import ProtectedRoute from './components/ProtectedRoute';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';

import { getFoodItems } from './services/foodService';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import OrderHistoryPage from './pages/OrderHistoryPage';

import { useAuth } from "./hooks/useAuth";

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

    </div>
  );
}

function AppLayout() {
  const { user, loading } = useAuth();
  const location = useLocation();
   
  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/register';
  const showNavbar =
    !loading &&  !isAuthPage &&(Boolean(user) || location.pathname === '/');

  return (
    <>
      {showNavbar && (
        <>
          <Navbar />
          <Cart />
        </>
      )}

      <Outlet />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route
            path="/order-success/:orderId"
            element={<OrderSuccessPage />}
          />
          <Route path="/orders" element={<OrderHistoryPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
