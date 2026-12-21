
import { useEffect, useState } from 'react';
import {
    getAllOrders,
    updateOrderStatus,
    deleteCancelledOrder,
} from '../services/adminOrderService';

function AdminOrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [updatingOrder, setUpdatingOrder] = useState(null);
    const [deletingOrder, setDeletingOrder] = useState(null);
    const [success, setSuccess] = useState('');

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            setUpdatingOrder(orderId);
            setError('');

            const updatedOrder = await updateOrderStatus(
                orderId,
                newStatus
            );

            setOrders((currentOrders) =>
                currentOrders.map((order) =>
                    order.id === orderId
                        ? { ...order, status: updatedOrder.status }
                        : order
                )
            );
        } catch (err) {
            console.error('Error updating order status:', err);
            setError('Unable to update order status. Please try again.');
        } finally {
            setUpdatingOrder(null);
        }
    };

    const handleDeleteOrder = async (orderId) => {
        const confirmed = window.confirm(
            'Are you sure you want to permanently delete this cancelled order? This action cannot be undone.'
        );

        if (!confirmed) return;

        try {
            setDeletingOrder(orderId);
            setError('');
            setSuccess('');

            await deleteCancelledOrder(orderId);

            setOrders((currentOrders) =>
                currentOrders.filter((order) => order.id !== orderId)
            );

            setSuccess('Cancelled order deleted successfully.');

            setTimeout(() => {
                setSuccess('');
            }, 4000);
        } catch (err) {
            console.error('Error deleting cancelled order:', err);
            setError('Unable to delete this order. Please try again.');
        } finally {
            setDeletingOrder(null);
        }
    };

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                setError('');

                const data = await getAllOrders();
                setOrders(data);
            } catch (err) {
                console.error('Error fetching orders:', err);
                setError('Unable to load orders. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const totalOrders = orders.length;

    const pendingOrders = orders.filter(
        (order) => order.status === 'Pending'
    ).length;

    const preparingOrders = orders.filter(
        (order) => order.status === 'Preparing'
    ).length;

    const deliveredOrders = orders.filter(
        (order) => order.status === 'Delivered'
    ).length;

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">
                Order Management
            </h1>
            {success && (
                <p className="mb-4 rounded-lg bg-green-100 p-3 text-green-700">
                    {success}
                </p>
            )}

            {loading ? (
                <p className="text-gray-600">Loading orders...</p>
            ) : error && orders.length === 0 ? (
                <p className="text-red-600">{error}</p>
            ) : (
                <div className="space-y-8">

                    {/* Dashboard Statistics */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

                        <div className="bg-white p-5 rounded-xl shadow-sm">
                            <p className="text-gray-500 text-sm">
                                Total Orders
                            </p>
                            <h2 className="text-3xl font-bold mt-2">
                                {totalOrders}
                            </h2>
                        </div>

                        <div className="bg-white p-5 rounded-xl shadow-sm">
                            <p className="text-gray-500 text-sm">
                                Pending Orders
                            </p>
                            <h2 className="text-3xl font-bold text-yellow-600 mt-2">
                                {pendingOrders}
                            </h2>
                        </div>

                        <div className="bg-white p-5 rounded-xl shadow-sm">
                            <p className="text-gray-500 text-sm">
                                Preparing Orders
                            </p>
                            <h2 className="text-3xl font-bold text-blue-600 mt-2">
                                {preparingOrders}
                            </h2>
                        </div>

                        <div className="bg-white p-5 rounded-xl shadow-sm">
                            <p className="text-gray-500 text-sm">
                                Delivered Orders
                            </p>
                            <h2 className="text-3xl font-bold text-green-600 mt-2">
                                {deliveredOrders}
                            </h2>
                        </div>

                    </div>

                    {/* Recent Orders */}
                    <div className="bg-white rounded-xl shadow-sm overflow-hidden">

                        <div className="p-5 border-b">
                            <h2 className="text-lg font-bold text-gray-800">
                                Recent Orders
                            </h2>
                            <p className="text-sm text-gray-500 mt-1">
                                Manage and monitor customer orders.
                            </p>
                        </div>

                        {error && (
                            <p className="p-4 text-red-600">{error}</p>
                        )}

                        {orders.length === 0 ? (
                            <p className="p-6 text-center text-gray-500">
                                No orders found.
                            </p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[1000px] text-left">                                    <thead className="bg-gray-50 text-gray-600 text-sm">
                                    <tr>
                                        <th className="p-4">Order ID</th>
                                        <th className="p-4">Customer</th>
                                        <th className="p-4">Delivery Address</th>
                                        <th className="p-4">Phone</th>
                                        <th className="p-4">Total</th>
                                        <th className="p-4">Payment</th>
                                        <th className="p-4">Date</th>
                                        <th className="p-4">Status</th>
                                        <th className="p-4">Actions</th>
                                    </tr>
                                </thead>
                                    <tbody>
                                        {orders.map((order) => (
                                            <tr
                                                key={order.id}
                                                className="border-t text-sm hover:bg-gray-50"
                                            >
                                                <td className="p-4 font-medium">
                                                    #{order.id.slice(0, 8)}
                                                </td>

                                                <td className="p-4">
                                                    <p className="font-semibold text-gray-800">
                                                        {order.customer_name}
                                                    </p>
                                                    <p className="text-gray-500">
                                                        {order.email}
                                                    </p>
                                                </td>
                                                <td className="p-4 text-gray-600 max-w-xs">
                                                    {order.delivery_address || 'No address provided'}
                                                </td>

                                                <td className="p-4 text-gray-600 whitespace-nowrap">
                                                    {order.phone || 'No phone provided'}
                                                </td>

                                                <td className="p-4 font-semibold whitespace-nowrap">
                                                    D{Number(order.total_amount).toFixed(2)}
                                                </td>

                                                <td className="p-4 whitespace-nowrap">
                                                    {order.payment_method}
                                                </td>

                                                <td className="p-4 text-gray-600 whitespace-nowrap">
                                                    {new Date(order.created_at).toLocaleDateString()}
                                                </td>

                                                <td className="p-4">
                                                    <select
                                                        value={order.status}
                                                        onChange={(e) =>
                                                            handleStatusChange(
                                                                order.id,
                                                                e.target.value
                                                            )
                                                        }
                                                        disabled={updatingOrder === order.id}
                                                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 disabled:opacity-50"
                                                    >
                                                        <option value="Pending">Pending</option>
                                                        <option value="Confirmed">Confirmed</option>
                                                        <option value="Preparing">Preparing</option>
                                                        <option value="Delivered">Delivered</option>
                                                        <option value="Cancelled">Cancelled</option>
                                                    </select>

                                                    {updatingOrder === order.id && (
                                                        <p className="text-xs text-gray-500 mt-1">
                                                            Updating...
                                                        </p>
                                                    )}

                                                </td>
                                                <td className="p-4">
                                                    {order.status === 'Cancelled' && (
                                                        <button
                                                            onClick={() => handleDeleteOrder(order.id)}
                                                            disabled={deletingOrder === order.id}
                                                            className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                                                        >
                                                            {deletingOrder === order.id ? 'Deleting...' : 'Delete'}
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                </div>
            )}
        </div>
    );
}

export default AdminOrdersPage;
