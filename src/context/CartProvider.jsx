
import { useEffect, useState } from 'react';
import { CartContext } from './CartContext';

const CART_STORAGE_KEY = 'foodie-cart';

export function CartProvider({ children }) {
  // Restore previously saved cart items
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('Failed to load saved cart:', error);
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Save cart items whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cartItems)
      );
    } catch (error) {
      console.error('Failed to save cart:', error);
    }
  }, [cartItems]);

 // Add a meal to the cart with a selected quantity
const addToCart = (food, quantity = 1) => {
  const selectedQuantity = Math.max(1, Math.floor(Number(quantity) || 1));

  setCartItems((currentItems) => {
    const existingItem = currentItems.find(
      (item) => item.id === food.id
    );

    if (existingItem) {
      return currentItems.map((item) =>
        item.id === food.id
          ? {
              ...item,
              quantity: item.quantity + selectedQuantity,
            }
          : item
      );
    }

    return [
      ...currentItems,
      { ...food, quantity: selectedQuantity },
    ];
  });
};

  // Remove a meal completely
  const removeFromCart = (foodId) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== foodId)
    );
  };

  // Update meal quantity
  const updateQuantity = (foodId, newQuantity) => {
  const quantity = Math.floor(Number(newQuantity));

  if (!Number.isFinite(quantity) || quantity < 1) {
    removeFromCart(foodId);
    return;
  }

  setCartItems((currentItems) =>
    currentItems.map((item) =>
      item.id === foodId
        ? { ...item, quantity }
        : item
    )
  );
};

  // Remove everything from the cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Calculate total number of meals
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  // Fixed delivery fee
  const deliveryFee = cartItems.length > 0 ? 50 : 0;

  // Calculate final total
  const totalPrice = subtotal + deliveryFee;

  const toggleCart = () => {
    setIsCartOpen((current) => !current);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        deliveryFee,
        totalPrice,
        isCartOpen,
        toggleCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
