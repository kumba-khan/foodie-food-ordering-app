
import { supabase } from '../lib/supabaseClient';

export async function getAllOrders() {
    const { data, error } = await supabase
        .from('orders')
        .select(`
            id,
            user_id,
            customer_name,
            email,
            total_amount,
            delivery_address,
            phone,
            delivery_instructions,
            status,
            payment_method,
            created_at,
            order_items (
                id,
                food_item_id,
                quantity,
                unit_price,
                food_items (
                    name,
                    image_url
                )
            )
        `)
        .order('created_at', { ascending: false });

    if (error) {
        throw error;
    }

    return data;
}

export async function updateOrderStatus(orderId, newStatus) {
    const allowedStatuses = [
        'Pending',
        'Confirmed',
        'Preparing',
        'Delivered',
        'Cancelled',
    ];

    if (!allowedStatuses.includes(newStatus)) {
        throw new Error('Invalid order status.');
    }

    const { data, error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId)
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;
}

export async function deleteCancelledOrder(orderId) {
    const { data, error } = await supabase
        .from('orders')
        .delete()
        .eq('id', orderId)
        .eq('status', 'Cancelled')
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;
}
