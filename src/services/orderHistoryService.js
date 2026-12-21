
import { supabase } from '../lib/supabaseClient';

export const getOrderHistory = async (userId) => {
    const { data, error } = await supabase
        .from('orders')
        .select(`
            id,
            total_amount,
            status,
            payment_method,
            delivery_address,
            created_at,
            order_items (
                id,
                quantity,
                unit_price,
                food_items (
                    id,
                    name,
                    image_url
                )
            )
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

    if (error) {
        throw error;
    }

    return data;
};

export const getOrderStatuses = async (userId) => {
    const { data, error } = await supabase
        .from('orders')
        .select('id, status')
        .eq('user_id', userId);

    if (error) {
        throw error;
    }

    return data;
};

export const cancelCustomerOrder = async (orderId) => {
    const { data, error } = await supabase.rpc(
        'cancel_customer_order',
        {
            p_order_id: orderId,
        }
    );

    if (error) {
        throw error;
    }

    return data;
};
