
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { getAdminDashboardStats } from '../services/adminDashboardService';

function AdminDashboardPage() {
    const [stats, setStats] = useState(null);
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                setError('');

                const [dashboardStats, { data, error: ordersError }] =
                    await Promise.all([
                        getAdminDashboardStats(),
                        supabase
                            .from('orders')
                            .select(`
                                id,
                                customer_name,
                                email,
                                total_amount,
                                status,
                                created_at
                            `)
                            .order('created_at', { ascending: false })
                            .limit(5),
                    ]);

                if (ordersError) throw ordersError;

                setStats(dashboardStats);
                setRecentOrders(data || []);
            } catch (err) {
                console.error('Dashboard loading error:', err);
                setError('Unable to load dashboard information.');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const statCards = stats
        ? [
            {
                title: 'Total Food Items',
                value: stats.totalFoodItems,
                icon: '🍽️',
                color: 'text-gray-800',
                accent: 'bg-orange-100',
                to: '/admin/foods',
            },
            {
                title: 'Available Meals',
                value: stats.availableFoodItems,
                icon: '✓',
                color: 'text-green-600',
                accent: 'bg-green-100',
                to: '/admin/foods',
            },
            {
                title: 'Unavailable Meals',
                value: stats.unavailableFoodItems,
                icon: '✕',
                color: 'text-red-600',
                accent: 'bg-red-100',
                to: '/admin/foods',
            },
            {
                title: 'Total Orders',
                value: stats.totalOrders,
                icon: '🛍️',
                color: 'text-gray-800',
                accent: 'bg-blue-100',
                to: '/admin/orders',
            },
            {
                title: 'Pending Orders',
                value: stats.pendingOrders,
                icon: '◷',
                color: 'text-yellow-600',
                accent: 'bg-yellow-100',
                to: '/admin/orders',
            },
            {
                title: 'Preparing Orders',
                value: stats.preparingOrders,
                icon: '♨',
                color: 'text-blue-600',
                accent: 'bg-blue-100',
                to: '/admin/orders',
            },
            {
                title: 'Delivered Orders',
                value: stats.deliveredOrders,
                icon: '✓',
                color: 'text-green-600',
                accent: 'bg-green-100',
                to: '/admin/orders',
            },
            {
                title: 'Total Revenue',
                value: `D${Number(stats.totalRevenue || 0).toFixed(2)}`,
                icon: 'D',
                color: 'text-orange-600',
                accent: 'bg-orange-100',
                to: '/admin/orders',
            },
        ]
        : [];

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Pending':
                return 'bg-yellow-100 text-yellow-700';
            case 'Confirmed':
                return 'bg-purple-100 text-purple-700';
            case 'Preparing':
                return 'bg-blue-100 text-blue-700';
            case 'Delivered':
                return 'bg-green-100 text-green-700';
            case 'Cancelled':
                return 'bg-red-100 text-red-700';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-10 h-10 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-500 font-medium">
                        Loading dashboard...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
                <div className="bg-white p-8 rounded-2xl shadow-sm text-center max-w-md w-full">
                    <div className="text-4xl mb-4">⚠️</div>
                    <h2 className="text-xl font-bold text-gray-800 mb-2">
                        Something went wrong
                    </h2>
                    <p className="text-red-600">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-5 bg-orange-500 text-white px-5 py-2.5 rounded-lg hover:bg-orange-600 transition"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FAF6F0]  p-4 sm:p-6 lg:p-8">

            <div className="max-w-7xl mx-auto">

                {/* Dashboard Header */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

                    <div>
                        <p className="text-orange-600 text-sm font-semibold uppercase tracking-wider mb-">
                            Foodie Administration
                        </p>

                        <h1 className="text-3xl font-bold text-gray-900">
                            Dashboard Overview
                        </h1>

                        <p className="text-gray-500 mt-2">
                            Welcome back! Here's what's happening with your food business.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            to="/admin/foods"
                            className="inline-flex items-center justify-center gap-2 bg-orange-500 text-white px-5 py-3 rounded-xl hover:bg-orange-600 transition font-semibold shadow-sm"
                        >
                            <span>＋</span>
                            Manage Food
                        </Link>

                        <Link
                            to="/admin/orders"
                            className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-5 py-3 rounded-xl hover:bg-gray-800 transition font-semibold shadow-sm"
                        >
                            <span>▤</span>
                            Manage Orders
                        </Link>
                    </div>
                </div>

                {/* Statistics Heading */}
                <div className="mb-5">

                    <h2 className="text-lg font-bold text-gray-800">
                        A summary of your meals, orders and revenue.
                    </h2>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
                    {statCards.map((card) => (
                        <Link
                            key={card.title}
                            to={card.to}
                            className="block bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-gray-500">
                                    {card.title}
                                </p>


                            </div>

                            <h3 className={`text-2xl sm:text-3xl font-bold mt-5 ${card.color}`}>
                                {card.value}
                            </h3>

                            <p className="text-xs text-gray-400 mt-2">
                                Current overall total
                            </p>
                        </Link>
                    ))}
                </div>

                {/* Recent Orders */}
                <div className="rounded-2xl bg-[#FAF6F0] border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-5 bg-[#FAF6F0] sm:p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

                        <div>
                            <h2 className="text-lg font-bold text-gray-900">
                                Recent Orders
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                The latest orders placed by your customers.
                            </p>
                        </div>

                        <Link
                            to="/admin/orders"
                            className="text-orange-600 font-semibold text-sm hover:text-orange-700 transition"
                        >
                            View All Orders →
                        </Link>
                    </div>

                    {recentOrders.length === 0 ? (
                        <div className="py-16 text-center">
                            <div className="text-4xl mb-3">🛍️</div>
                            <h3 className="font-semibold text-gray-800">
                                No orders yet
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                                Customer orders will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full  min-w-[750px] bg-[#FAF6F0] text-left">

                                <thead className="bg-gray-50  text-gray-500 text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold">
                                            Order ID
                                        </th>
                                        <th className="px-6 py-4 font-semibold">
                                            Customer
                                        </th>
                                        <th className="px-6 py-4 font-semibold">
                                            Amount
                                        </th>
                                        <th className="px-6 py-4 font-semibold">
                                            Date
                                        </th>
                                        <th className="px-6 py-4 font-semibold">
                                            Status
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {recentOrders.map((order) => (
                                        <tr
                                            key={order.id}
                                            className="hover:bg-gray-50 transition"
                                        >
                                            <td className="px-6 py-5">
                                                <span className="font-semibold text-gray-800">
                                                    #{order.id.slice(0, 8)}
                                                </span>
                                            </td>

                                            <td className="px-6 py-5">
                                                <p className="font-semibold text-gray-800">
                                                    {order.customer_name || 'Customer'}
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    {order.email}
                                                </p>
                                            </td>

                                            <td className="px-6 py-5 font-semibold text-gray-800 whitespace-nowrap">
                                                D{Number(order.total_amount || 0).toFixed(2)}
                                            </td>

                                            <td className="px-6 py-5 text-gray-500 whitespace-nowrap">
                                                {new Date(order.created_at).toLocaleDateString()}
                                            </td>

                                            <td className="px-6 py-5">
                                                <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusStyle(order.status)}`}>
                                                    {order.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>
                    )}
                </div>

                <p className="text-center text-xs text-gray-400 mt-8">
                    Foodie Admin Dashboard
                </p>

            </div>
        </div>
    );
}

export default AdminDashboardPage;
