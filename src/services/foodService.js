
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

// Fetch a single food item by its ID
export const getFoodItemById = async (id) => {
  const { data, error } = await supabase 
     .from('food_items')
     .select('*')
     .eq('id', id)
     .single();

  if (error) {
    throw error;
  }

  return data;
}


// Fetch all food items for the admin dashboard
export const getAllFoodItems = async () => {
  const { data, error } = await supabase
    .from('food_items')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data;
};


export const uploadFoodImage = async (file) => {
    if (!file) {
        throw new Error('Please select a food image.');
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

    if (!allowedTypes.includes(file.type)) {
        throw new Error('Only JPG, PNG and WEBP images are allowed.');
    }

    if (file.size > 5 * 1024 * 1024) {
        throw new Error('Image size must not exceed 5 MB.');
    }

    const extension = file.type.split('/')[1];
    const fileName = `${crypto.randomUUID()}.${extension}`;
    const filePath = `food/${fileName}`;

    const { error } = await supabase.storage
        .from('food-images')
        .upload(filePath, file, {
            contentType: file.type,
            upsert: false,
        });

    if (error) {
        throw error;
    }

    const { data } = supabase.storage
        .from('food-images')
        .getPublicUrl(filePath);

    return {
        imageUrl: data.publicUrl,
        imagePath: filePath,
    };
};



export const createFoodItem = async (foodData) => {
    const { data, error } = await supabase
        .from('food_items')
        .insert([foodData])
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;
};


// Update an existing food item
export const updateFoodItem = async (id, foodData) => {
    const { data, error } = await supabase
        .from('food_items')
        .update(foodData)
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;

    return data;
};

// Delete an image from Supabase Storage.
// External image URLs are left untouched.
export const deleteFoodImage = async (imageUrl) => {
    if (!imageUrl) return;

    try {
        const url = new URL(imageUrl);
        const marker = '/food-images/';
        const markerIndex = url.pathname.indexOf(marker);

        if (markerIndex === -1) return;

        const imagePath = decodeURIComponent(
            url.pathname.substring(markerIndex + marker.length)
        );

        if (!imagePath) return;

        const { error } = await supabase.storage
            .from('food-images')
            .remove([imagePath]);

        if (error) throw error;
    } catch (error) {
        console.error('Could not delete food image:', error);
    }
};

// Delete a food item, or make it unavailable if it is used in an order.
export const deleteFoodItem = async (id) => {
    const { error } = await supabase
        .from('food_items')
        .delete()
        .eq('id', id);

    if (!error) {
        return { deleted: true };
    }

    // PostgreSQL error 23503 means a foreign-key constraint prevents deletion.
    if (error.code === '23503') {
        const { error: updateError } = await supabase
            .from('food_items')
            .update({ is_available: false })
            .eq('id', id);

        if (updateError) throw updateError;

        return { deleted: false, archived: true };
    }

    throw error;
};


