
// React imports
import { lazy, Suspense } from 'react';

// React Router imports
import { Routes, Route, Outlet } from 'react-router-dom';

// Components
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import GuestRoute from './components/GuestRoute';


import { useAuth } from './hooks/useAuth';

// Lazy-loaded pages
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));

const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const OrderSuccessPage = lazy(() => import('./pages/OrderSuccessPage'));
const OrderHistoryPage = lazy(() => import('./pages/OrderHistoryPage'));
const FoodDetailsPage = lazy(() => import('./pages/FoodDetailsPage'));
const MenuPage = lazy(() => import('./pages/MenuPage'));

const AdminOrdersPage = lazy(() => import('./pages/AdminOrdersPage'));
const AdminFoodPage = lazy(() => import('./pages/AdminFoodPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const HomePage = lazy(() => import('./pages/HomePage'));


function AppLayout() {
  const { loading } = useAuth();
const showNavbar = !loading;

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
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-600">
      Loading page...
      </div>
    }
    >
    <Routes>
      <Route element={<AppLayout />}
      >

        {/* public Routes */}
        <Route path="/" element={<HomePage />} />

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
    </Suspense>
  );
}

export default App;
