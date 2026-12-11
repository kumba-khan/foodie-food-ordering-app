
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';
import { getOrderHistory } from '../services/orderHistoryService';

function OrderHistoryPage() {
    const getStatusStyle = (status) => {
        switch (status) {
            case 'Pending':
                return 'bg-orange-100 text-orange-700';

            case 'Confirmed':
                return 'bg-blue-100 text-blue-700';

            case 'Preparing':
                return 'bg-purple-100 text-purple-700';

            case 'Delivered':
                return 'bg-green-100 text-green-700';

            case 'Cancelled':
                return 'bg-red-100 text-red-700';

            default:
                return 'bg-gray-100 text-gray-700';
        }
    };
    const { user } = useAuth();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [expandedOrder, setExpandedOrder] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await getOrderHistory(user.id);
                setOrders(data);
            } catch (err) {
                console.error('Error fetching order history:', err);
                setError('Unable to load your order history. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        if (user?.id) {
            fetchOrders();
        } else {
              setLoading(false);

        }
    }, [user]);

    if (loading) {
        return (
            <main className="min-h-screen flex items-center justify-center">
                <p className="text-gray-600">Loading your order history...</p>
            </main>
        );
    }

    if (error) {
        return (
            <main className="min-h-screen flex items-center justify-center px-4">
                <p className="text-red-600">{error}</p>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-100 px-4 py-10">
            <div className="max-w-5xl mx-auto">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        My Order History
                    </h1>
                    <p className="text-gray-500 mt-2">
                        View your previous orders and their details.
                    </p>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-sm p-8 text-center">
                        <p className="text-xl font-semibold text-gray-800">
                            No orders yet
                        </p>

                        <p className="text-gray-500 mt-2">
                            You haven't placed any orders yet.
                        </p>

                        <Link
                            to="/"
                            className="inline-block mt-5 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition"
                        >
                            Explore Menu
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div
                                key={order.id}
                                className="bg-white rounded-xl shadow-sm p-6"
                            >
                                <div className="flex flex-wrap justify-between gap-4 border-b pb-4 mb-4">

                                    <div>
                                        <h2 className="font-bold text-gray-800">
                                            Order ID: {order.id.slice(0, 8)}
                                        </h2>

                                        <p className="text-sm text-gray-500 mt-1">
                                            {new Date(order.created_at).toLocaleString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                                hour: 'numeric',
                                                minute: '2-digit',
                                                second: '2-digit',
                                            })}
                                        </p>
                                    </div>

                                    <div className="text-right">
                                        <span
                                            className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(order.status)}`}
                                        >
                                            {order.status}
                                        </span>

                                        <p className="font-bold text-gray-800 mt-2">
                                            Total Amount: D{Number(order.total_amount).toFixed(2)}
                                        </p>
                                    </div>
                                    <button
                                        onClick={() =>
                                            setExpandedOrder(
                                                expandedOrder === order.id ? null : order.id
                                            )
                                        }
                                        className="text-orange-600 font-medium text-sm hover:text-orange-700"
                                    >
                                        {expandedOrder === order.id ? 'Hide Details ▲' : 'View Details ▼'}
                                    </button>
                                </div>

                                {expandedOrder === order.id && (

                                    <div className="space-y-4">
                                        {order.order_items.map((item) => (
                                            <div
                                                key={item.id}
                                                className="flex items-center gap-4"
                                            >
                                                {item.food_items?.image_url && (
                                                    <img
                                                        src={item.food_items.image_url}
                                                        alt={item.food_items?.name || 'Food item'}
                                                        className="w-16 h-16 object-cover rounded-lg"
                                                    />
                                                )}

                                                <div className="flex-1">
                                                    <h3 className="font-semibold text-gray-800">
                                                        {item.food_items?.name || 'Unavailable meal'}
                                                    </h3>

                                                    <p className="text-sm text-gray-500">
                                                        Quantity: {item.quantity}
                                                    </p>
                                                </div>

                                                <p className="font-medium text-gray-700">
                                                    D{(Number(item.unit_price) * item.quantity).toFixed(2)}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <div className="border-t mt-5 pt-4 text-sm text-gray-600 space-y-1">
                                    <p>
                                        <strong>Payment:</strong> {order.payment_method}
                                    </p>

                                    <p>
                                        <strong>Delivery address:</strong> {order.delivery_address}
                                    </p>
                                </div>

                            </div>
                        ))}
                    </div>
                )}

            </div>
        </main>
    );
}

export default OrderHistoryPage;
