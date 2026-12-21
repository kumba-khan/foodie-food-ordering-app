
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    deliveryFee,
    totalPrice,
  } = useCart();

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  if (!isCartOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50">

      {/* Background overlay */}
      <button
        onClick={closeCart}
        aria-label="Close shopping cart"
        className="absolute inset-0 bg-black/40 w-full h-full cursor-default"
      />

      {/* Cart panel */}
      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">

        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">
            Your Cart
          </h2>

          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="text-2xl text-gray-500 hover:text-red-500"
          >
            &times;
          </button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto p-6">

          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">
                Your cart is empty.
              </p>

              <button
                onClick={() => {
                  closeCart();
                  navigate('/menu');
                }}
                className="mt-5 bg-orange-500 text-white px-5 py-2 rounded-lg"
              >
                Explore Meals
              </button>
            </div>
          ) : (
            <div className="space-y-6">

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 border-b pb-5"
                >

                  <img
                    src={`${item.image_url}?auto=format&fit=crop&w=200&q=70`}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />

                  <div className="flex-1">

                    <h3 className="font-semibold text-gray-800">
                      {item.name}
                    </h3>

                    <p className="text-orange-600 font-bold mt-1">
                      {Number(item.price).toFixed(2)}
                    </p>

                    <div className="flex items-center gap-3 mt-3">

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        aria-label={`Decrease ${item.name} quantity`}
                        className="bg-gray-200 px-3 py-1 rounded"
                      >
                        -
                      </button>

                      <span className="font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label={`Increase ${item.name} quantity`}
                        className="bg-gray-200 px-3 py-1 rounded"
                      >
                        +
                      </button>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 text-sm ml-auto hover:underline"
                      >
                        Remove
                      </button>

                    </div>
                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

        {/* Cart footer */}
        {cartItems.length > 0 && (
          <div className="border-t p-6">

            {/* Cost breakdown */}
            <div className="space-y-3 mb-5">

              <div className="flex justify-between text-gray-600">
                <span>Subtotal:</span>
                <span>{subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee:</span>
                <span>{deliveryFee.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-lg font-bold border-t pt-3">
                <span>Final Total:</span>
                <span className="text-orange-600">
                  {totalPrice.toFixed(2)}
                </span>
              </div>

            </div>

            <button
              onClick={clearCart}
              className="w-full border border-red-500 text-red-500 py-3 rounded-lg hover:bg-red-50 mb-3"
            >
              Clear Cart
            </button>

            <button
              onClick={handleCheckout}
              className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition"
            >
              Proceed to Checkout
            </button>

          </div>
        )}

      </aside>
    </div>
  );
}

export default Cart;
