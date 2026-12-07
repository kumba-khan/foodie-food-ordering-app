
import { supabase } from '../lib/supabaseClient';

export const placeOrder = async ({
  deliveryAddress,
  phone,
  deliveryInstructions,
  paymentMethod,
  cartItems,
}) => {
  const items = cartItems.map((item) => ({
    food_item_id: item.id,
    quantity: item.quantity,
  }));

  const { data, error } = await supabase.rpc('place_order', {
    p_delivery_address: deliveryAddress,
    p_phone: phone,
    p_delivery_instructions: deliveryInstructions,
    p_payment_method: paymentMethod,
    p_items: items,
  });

  if (error) {
    throw error;
  }

  return data;
};
