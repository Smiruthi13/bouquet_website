import { createClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const rawKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

const isPlaceholderUrl =
  !rawUrl ||
  rawUrl.includes('your_supabase_project_url') ||
  !/^https?:\/\/[^/]+\.[^/]+/i.test(rawUrl);

const isPlaceholderKey = !rawKey || rawKey.includes('your_supabase_anon_key');

export function isSupabaseConfigured() {
  return !isPlaceholderUrl && !isPlaceholderKey;
}

export function getSupabaseDiagnostics() {
  let urlHost = '';
  try {
    urlHost = rawUrl ? new URL(rawUrl).host : '';
  } catch {
    urlHost = rawUrl;
  }
  return {
    configured: isSupabaseConfigured(),
    urlHost,
    hasAnonKey: !isPlaceholderKey,
  };
}

// Use valid placeholder URL when unconfigured so createClient initializes safely without crashing UI boot;
// giftsApi checks isSupabaseConfigured() / handles network failures explicitly.
const clientUrl = isPlaceholderUrl ? 'https://invalid-unconfigured.supabase.co' : rawUrl;
const clientKey = isPlaceholderKey ? 'unconfigured-anon-key' : rawKey;

export const supabase = createClient(clientUrl, clientKey);
