
import { useEffect, useState } from 'react';
import { Routes, Route, Outlet, useLocation, Navigate } from 'react-router-dom';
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
import FoodDetailsPage from './pages/FoodDetailsPage';
import AdminRoute from './components/AdminRoute';
import AdminOrdersPage from './pages/AdminOrdersPage';
import AdminFoodPage from './pages/AdminFoodPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import HomePage from './pages/HomePage';
import GuestRoute from './components/GuestRoute';

import { useAuth } from "./hooks/useAuth";


function MenuPage() {
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');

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

  // Get unique categories from available food items
  const categories = [
    ...new Set(
      foodItems
        .map((food) => food.category)
        .filter(Boolean)
    ),
  ];

  // Search, filter and sort food items
  const filteredFoodItems = foodItems
    .filter((food) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        food.name?.toLowerCase().includes(search) ||
        food.description?.toLowerCase().includes(search) ||
        food.category?.toLowerCase().includes(search);

      const matchesCategory =
        selectedCategory === 'all' ||
        food.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOrder === 'price-low') {
        return Number(a.price) - Number(b.price);
      }

      if (sortOrder === 'price-high') {
        return Number(b.price) - Number(a.price);
      }

      return 0;
    });

  // Reset all filters
  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSortOrder('default');
  };

  const hasActiveFilters =
    searchTerm !== '' ||
    selectedCategory !== 'all' ||
    sortOrder !== 'default';

  return (
    <div className="min-h-screen bg-gray-100">

      <main id="menu" className="max-w-7xl mx-auto px-6 py-10">

        {/* Page Heading */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Explore Our Menu
          </h2>

          <p className="text-gray-500 mt-2">
            Discover delicious meals prepared just for you.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-5 mb-8">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Search */}
            <div>
              <label
                htmlFor="food-search"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Search Meals
              </label>

              <input
                id="food-search"
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for a meal..."
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label
                htmlFor="food-category"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Category
              </label>

              <select
                id="food-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Categories</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Sorting */}
            <div>
              <label
                htmlFor="food-sort"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Sort By Price
              </label>

              <select
                id="food-sort"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="default">Default Order</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>

          </div>

          {/* Reset Filters */}
          {hasActiveFilters && (
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={resetFilters}
                className="text-orange-600 font-semibold hover:underline"
              >
                Clear Filters
              </button>
            </div>
          )}

        </div>

        
        {/* Food Items */}
        {filteredFoodItems.length === 0 &&
          !loading &&
          !error ? (
          <div className="text-center py-16 bg-white rounded-xl">
            <h3 className="text-xl font-semibold text-gray-800">
              No meals found
            </h3>

            <p className="text-gray-500 mt-2">
              Try another search or change your filters.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <FoodList
            foodItems={filteredFoodItems}
            loading={loading}
            error={error}
          />
        )}

      </main>
    </div>
  );
}


function StartPage() {
  const { user, loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/register" replace />;
  }

  if (isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  return <HomePage />;
}


function AppLayout() {
  const { user, loading } = useAuth();
  const location = useLocation();

  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/register';
 const showNavbar = !loading && !isAuthPage;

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

        {/* Starting Page */}
        <Route path="/" element={<StartPage />} />

        {/* Guest Routes */}
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* Customer Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/food/:id" element={<FoodDetailsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
          <Route path="/orders" element={<OrderHistoryPage />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/orders" element={<AdminOrdersPage />} />
          <Route path="/admin/foods" element={<AdminFoodPage />} />
        </Route>

      </Route>
    </Routes>
  );
}

export default App;
