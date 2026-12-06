
import { supabase } from '../lib/supabaseClient';

// Fetch all available food items from Supabase
export const getFoodItems = async () => {
  const { data, error } = await supabase
    .from('food_items')
    .select('*')
    .eq('is_available', true)
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data;
};
