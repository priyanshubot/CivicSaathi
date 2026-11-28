import { createClient } from '@supabase/supabase-js';

const envUrl = import.meta.env.SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL;
const envAnonKey = import.meta.env.SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = (): boolean => {
  return (
    Boolean(envUrl) &&
    Boolean(envAnonKey) &&
    envUrl !== 'https://your-project.supabase.co' &&
    envUrl !== 'https://placeholder.supabase.co' &&
    envAnonKey !== 'your-anon-key-here' &&
    envAnonKey !== 'placeholder-key'
  );
};

// Safe fallback for compilation and offline demo
const supabaseUrl = envUrl || 'https://placeholder.supabase.co';
const supabaseAnonKey = envAnonKey || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

const MISSING_TABLE_PATTERN =
  /schema cache|PGRST205|42P01|Could not find the table|relation .* does not exist/i;

const TECHNICAL_ERROR_PATTERN =
  /PGRST\d+|42P\d+|schema cache|relation .* does not exist|postgres|postgrest|bucket not found|violates row-level security|JWT|Failed to fetch|NetworkError/i;

/**
 * Returns true when a Supabase/PostgREST error indicates an uninitialized table
 * or missing relation in the schema cache.
 */
export const isMissingTableError = (error: unknown): boolean => {
  if (!error || typeof error !== 'object') return false;
  const err = error as { code?: string; message?: string; details?: string; hint?: string };
  if (err.code === 'PGRST205' || err.code === '42P01') return true;
  const combined = `${err.message || ''} ${err.details || ''} ${err.hint || ''}`;
  return MISSING_TABLE_PATTERN.test(combined);
};

/**
 * Sanitizes technical Supabase/PostgREST errors so raw database internals
 * are never exposed in user-facing UI banners.
 */
export const getFriendlySupabaseError = (error: unknown, fallbackMessage: string): string => {
  if (!error) return fallbackMessage;
  const message =
    typeof error === 'string'
      ? error
      : typeof error === 'object' && 'message' in error
      ? String((error as { message?: unknown }).message || '')
      : '';

  if (!message || isMissingTableError(error) || TECHNICAL_ERROR_PATTERN.test(message)) {
    return fallbackMessage;
  }

  return message;
};
