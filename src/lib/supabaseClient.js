import { createClient } from '@supabase/supabase-js'

// Get Supabase credentials from environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// Check whether credentials exist
if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error('Supabase URL and Publishable Key must be provided in environment variables.')
}

// Create a Supabase client

export const supabase = createClient(
    supabaseUrl,
    supabasePublishableKey
);
