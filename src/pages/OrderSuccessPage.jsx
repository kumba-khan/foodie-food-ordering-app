
import { Link, useParams } from 'react-router-dom';

function OrderSuccessPage() {
  const { orderId } = useParams();

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-lg w-full text-center">
        <div className="text-6xl mb-5">🎉</div>

        <h1 className="text-3xl font-bold text-green-600">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-600 mt-4">
          Thank you for ordering with Foodie. Your order has been received.
        </p>

        <div className="bg-gray-50 rounded-lg p-4 mt-6">
          <p className="text-sm text-gray-500">Your Order ID</p>
          <p className="font-semibold text-gray-800 mt-2 break-all">
            #{orderId.slice(0, 8)}
          </p>
        </div>

        <p className="text-gray-500 text-sm mt-5">
          You can check your order history to follow your orders.
        </p>

        <Link
          to="/"
          className="inline-block mt-7 bg-orange-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-600"
        >
          Continue Shopping
        </Link>

        <Link
          to="/orders"
          className="inline-block mt-4 text-orange-600 font-semibold hover:text-orange-700"
        >
          View My Orders
        </Link>

      </div>
    </main>
  );
}

export default OrderSuccessPage;
