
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
    const [selectedOrderId, setSelectedOrderId] = useState(null);
    const [viewOrder, setViewOrder] = useState(null);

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

    const handleDeleteOrder = async () => {
        if (!selectedOrderId) return;

        try {
            setDeletingOrder(selectedOrderId);
            setError('');
            setSuccess('');

            await deleteCancelledOrder(selectedOrderId);

            setOrders((currentOrders) =>
                currentOrders.filter((order) => order.id !== selectedOrderId)
            );

            setSelectedOrderId(null);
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
        <div className="min-h-screen bg-[#FAF6F0] px-4 py-8 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">
                    Order Management
                </h1>
                {success && (
                    <p className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">                    {success}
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

                            <div className="bg-white p-6 rounded-2xl border border-[#E7E1D8] shadow-sm hover:shadow-md transition duration-200">
                                <p className="text-gray-500 text-sm">
                                    Total Orders
                                </p>
                                <h2 className="text-3xl font-bold mt-2">
                                    {totalOrders}
                                </h2>
                            </div>

                            <div className="bg-white p-6 rounded-2xl border border-[#E7E1D8] shadow-sm hover:shadow-md transition duration-200">
                                <p className="text-gray-500 text-sm">
                                    Pending Orders
                                </p>
                                <h2 className="text-3xl font-bold text-yellow-600 mt-2">
                                    {pendingOrders}
                                </h2>
                            </div>

                            <div className="bg-white p-6 rounded-2xl border border-[#E7E1D8] shadow-sm hover:shadow-md transition duration-200">
                                <p className="text-gray-500 text-sm">
                                    Preparing Orders
                                </p>
                                <h2 className="text-3xl font-bold text-blue-600 mt-2">
                                    {preparingOrders}
                                </h2>
                            </div>

                            <div className="bg-white p-6 rounded-2xl border border-[#E7E1D8] shadow-sm hover:shadow-md transition duration-200">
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
                                    <table className="w-full min-w-[1000px] text-left">
                                        <thead className="bg-[#F5EEE5] text-gray-700 text-sm">                                    <tr>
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
                                                    className="border-t text-sm hover:bg-[#FAF6F0]"                                            >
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
    <div className="flex items-center gap-2">

        {/* View Order Details */}
        <button
            onClick={() => setViewOrder(order)}
            className="rounded-lg bg-orange-500 px-3 py-2 text-sm font-medium text-white hover:bg-orange-600"
        >
            View Details
        </button>

        {/* Delete Cancelled Order */}
        {order.status === 'Cancelled' && (
            <button
                onClick={() => setSelectedOrderId(order.id)}
                disabled={deletingOrder === order.id}
                className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
                Delete
            </button>
        )}

    </div>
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


{/* Order Details Modal */}
{viewOrder && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6">

        <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b pb-4">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">
                        Order Details
                    </h2>

                    <p className="text-sm text-gray-500">
                        Order #{viewOrder.id.slice(0, 8)}
                    </p>
                </div>

                <button
                    onClick={() => setViewOrder(null)}
                    className="text-2xl text-gray-500 hover:text-gray-900"
                >
                    &times;
                </button>
            </div>

            {/* Customer Information */}
            <div className="mt-5">
                <h3 className="font-bold text-gray-800 mb-3">
                    Customer Information
                </h3>

                <div className="space-y-2 text-sm text-gray-600">
                    <p>
                        <strong>Customer:</strong> {viewOrder.customer_name}
                    </p>

                    <p>
                        <strong>Email:</strong> {viewOrder.email}
                    </p>

                    <p>
                        <strong>Phone:</strong> {viewOrder.phone || 'Not provided'}
                    </p>

                    <p>
                        <strong>Delivery Address:</strong> {viewOrder.delivery_address || 'Not provided'}
                    </p>

                    <p>
                        <strong>Delivery Instructions:</strong> {viewOrder.delivery_instructions || 'None'}
                    </p>
                </div>
            </div>

            {/* Ordered Food Items */}
            <div className="mt-6">
                <h3 className="font-bold text-gray-800 mb-3">
                    Ordered Food Items
                </h3>

                <div className="space-y-3">

                    {viewOrder.order_items?.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center gap-4 rounded-xl border border-gray-200 p-3"
                        >

                            {/* Food Image */}
                            {item.food_items?.image_url ? (
                                <img
                                    src={item.food_items.image_url}
                                    alt={item.food_items.name}
                                    className="h-16 w-16 rounded-lg object-cover"
                                />
                            ) : (
                                <div className="h-16 w-16 rounded-lg bg-gray-100 flex items-center justify-center text-xs text-gray-400">
                                    No image
                                </div>
                            )}

                            {/* Food Information */}
                            <div className="flex-1">
                                <p className="font-semibold text-gray-800">
                                    {item.food_items?.name || 'Food item unavailable'}
                                </p>

                                <p className="text-sm text-gray-500">
                                    Quantity: {item.quantity}
                                </p>

                                <p className="text-sm text-gray-500">
                                    Unit Price: D{Number(item.unit_price).toFixed(2)}
                                </p>
                            </div>

                            {/* Item Subtotal */}
                            <p className="font-bold text-gray-800 whitespace-nowrap">
                                D{(
                                    Number(item.quantity) *
                                    Number(item.unit_price)
                                ).toFixed(2)}
                            </p>

                        </div>
                    ))}

                    {(!viewOrder.order_items ||
                        viewOrder.order_items.length === 0) && (
                        <p className="text-sm text-gray-500">
                            No food items found for this order.
                        </p>
                    )}

                </div>
            </div>

            {/* Order Summary */}
            <div className="mt-6 border-t pt-4 space-y-3">

                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                        Payment Method
                    </span>

                    <span className="font-medium">
                        {viewOrder.payment_method}
                    </span>
                </div>

                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                        Order Date
                    </span>

                    <span className="font-medium">
                        {new Date(viewOrder.created_at).toLocaleString()}
                    </span>
                </div>

                <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                        Order Status
                    </span>

                    <span className="font-semibold">
                        {viewOrder.status}
                    </span>
                </div>

                <div className="flex justify-between text-lg font-bold border-t pt-3">
                    <span>Total Amount</span>

                    <span className="text-orange-600">
                        D{Number(viewOrder.total_amount).toFixed(2)}
                    </span>
                </div>

            </div>

            {/* Close Button */}
            <button
                onClick={() => setViewOrder(null)}
                className="mt-6 w-full rounded-xl bg-gray-900 py-3 font-semibold text-white hover:bg-gray-800"
            >
                Close Details
            </button>

        </div>
    </div>
)}


                {/* Delete Confirmation Modal */}
                {selectedOrderId && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
                        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">

                            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
                                <span className="text-2xl text-red-600">!</span>
                            </div>

                            <h2 className="text-xl font-bold text-gray-900">
                                Delete Cancelled Order?
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-gray-600">
                                Are you sure you want to permanently delete this cancelled order?
                                This action cannot be undone.
                            </p>

                            <div className="mt-7 flex justify-end gap-3">
                                <button
                                    onClick={() => setSelectedOrderId(null)}
                                    disabled={deletingOrder !== null}
                                    className="rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 transition disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleDeleteOrder}
                                    disabled={deletingOrder !== null}
                                    className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {deletingOrder !== null ? 'Deleting...' : 'Delete Order'}
                                </button>
                            </div>

                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminOrdersPage;
