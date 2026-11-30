import { createClient } from '@supabase/supabase-js';
import { supabaseUrl, supabaseAnonKey } from './supabaseEnv';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
