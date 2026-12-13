
import { useEffect, useState } from 'react'; import { Link, useNavigate } from 'react-router-dom';

import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { placeOrder } from '../services/orderService';

function CheckoutPage() {
  const {
    cartItems,
    subtotal,
    deliveryFee,
    totalPrice,
    clearCart,
  } = useCart();

  const { user, profile } = useAuth();
  const navigate = useNavigate();

  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (profile) {
      setDeliveryAddress(profile.delivery_address || '');
      setPhone(profile.phone || '');
    }
  }, [profile]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    // Validate delivery address
    if (!deliveryAddress.trim()) {
      setError('Please enter your delivery address.');
      return;
    }

    if (!/^\d{9}$/.test(phone)) {
      setError('Please enter a valid 9-digit phone number.');
      return;
    }

    if (!user) {
      navigate('/login');
      return;
    }

    if (cartItems.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    setLoading(true);

    try {
      const orderId = await placeOrder({
        deliveryAddress,
        phone,
        deliveryInstructions,
        paymentMethod,
        cartItems,
      });

      clearCart();

      navigate(`/order-success/${orderId}`);
    } catch (err) {
      console.error('Order placement failed:', err);
      setError(err.message || 'Unable to place your order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md w-full">
          <h2 className="text-2xl font-bold text-gray-800">
            Your cart is empty
          </h2>

          <p className="text-gray-500 mt-3">
            Add some delicious meals before checking out.
          </p>

          <Link
            to="/"
            className="inline-block mt-6 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600"
          >
            Browse Meals
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Checkout
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Delivery information */}
            <section className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">
                Delivery Information
              </h2>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="deliveryAddress"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Delivery Address
                  </label>

                  <textarea
                    id="deliveryAddress"
                    value={deliveryAddress}
                    onChange={(event) => setDeliveryAddress(event.target.value)}
                    placeholder="Enter your complete delivery address"
                    required
                    rows={3}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(event) =>
                      setPhone(event.target.value.replace(/\D/g, '').slice(0, 9))
                    }
                    placeholder="Enter your 9-digit phone number"
                    maxLength={9}
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="instructions"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Delivery Instructions (Optional)
                  </label>

                  <textarea
                    id="instructions"
                    value={deliveryInstructions}
                    onChange={(event) => setDeliveryInstructions(event.target.value)}
                    placeholder="Any special delivery instructions?"
                    rows={3}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>

              <h2 className="text-xl font-bold text-gray-800 mt-8 mb-4">
                Payment Method
              </h2>

              <label className="flex items-center gap-3 border border-gray-300 rounded-lg p-4 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Cash on Delivery"
                  checked={paymentMethod === 'Cash on Delivery'}
                  onChange={(event) => setPaymentMethod(event.target.value)}
                  className="accent-orange-500"
                />

                <span className="text-gray-700">
                  Cash on Delivery
                </span>
              </label>

              <p className="text-sm text-gray-500 mt-3">
                Pay for your order when it arrives.
              </p>
            </section>

            {/* Order summary */}
            <aside className="bg-white rounded-2xl shadow-sm p-6 h-fit">
              <h2 className="text-xl font-bold text-gray-800 mb-6">
                Order Summary
              </h2>

              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between gap-3 text-sm"
                  >
                    <span className="text-gray-600">
                      {item.name} × {item.quantity}
                    </span>

                    <span className="font-medium text-gray-800">
                      {(Number(item.price) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 mt-6 pt-5 space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-lg font-bold text-gray-800 border-t pt-4">
                  <span>Total</span>
                  <span>{totalPrice.toFixed(2)}</span>
                </div>
              </div>

              {error && (
                <p className="bg-red-100 text-red-700 p-3 rounded-lg text-sm mt-5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 text-white font-semibold py-3 rounded-lg hover:bg-orange-600 disabled:opacity-60 mt-6"
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>

              <Link
                to="/"
                className="block text-center text-gray-500 hover:text-orange-600 mt-4 text-sm"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        </form>
      </div>
    </main>
  );
}

export default CheckoutPage;
