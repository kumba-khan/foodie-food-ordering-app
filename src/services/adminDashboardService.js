
import { supabase } from '../lib/supabaseClient';

export async function getAdminDashboardStats() {
    const [foodResult, orderResult] = await Promise.all([
        supabase
            .from('food_items')
            .select('id, is_available'),

        supabase
            .from('orders')
            .select('id, status, total_amount'),
    ]);

    if (foodResult.error) throw foodResult.error;
    if (orderResult.error) throw orderResult.error;

    const foodItems = foodResult.data || [];
    const orders = orderResult.data || [];

    return {
        totalFoodItems: foodItems.length,

        availableFoodItems: foodItems.filter(
            (food) => food.is_available
        ).length,

        unavailableFoodItems: foodItems.filter(
            (food) => !food.is_available
        ).length,

        totalOrders: orders.length,

        pendingOrders: orders.filter(
            (order) => order.status === 'Pending'
        ).length,

        preparingOrders: orders.filter(
            (order) => order.status === 'Preparing'
        ).length,

        deliveredOrders: orders.filter(
            (order) => order.status === 'Delivered'
        ).length,

        totalRevenue: orders
            .filter((order) => order.status === 'Delivered')
            .reduce(
                (total, order) => total + Number(order.total_amount || 0),
                0
            ),
    };
}
