import { supabase, isSupabaseConfigured, getSupabaseDiagnostics } from '../supabaseClient';

const DRAFT_STORAGE_KEY = 'petal_crumb_active_draft';

// Cryptographically secure lowercase URL-safe fallback slug (used if legacy insert fallback runs)
export function generateSecureSlug() {
  const chars = '23456789abcdefghjkmnpqrstuvwxyz';
  const array = new Uint8Array(12);
  window.crypto.getRandomValues(array);
  let slug = '';
  for (let i = 0; i < array.length; i++) {
    slug += chars[array[i] % chars.length];
  }
  return slug;
}

// Client-side SHA-256 hash helper for passcodes
export async function hashPasscode(passcode) {
  if (!passcode || !passcode.trim()) return null;
  const msgUint8 = new TextEncoder().encode(passcode.trim());
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Local draft management
export function saveDraft(giftType, configuration) {
  try {
    const draft = {
      giftType,
      configuration,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    return true;
  } catch (err) {
    console.warn('[Petal & Crumb] Failed to save draft:', err);
    return false;
  }
}

export function getDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {}
}

// Validate gift payload before sending to DB
export function validateGiftConfiguration(giftType, configuration) {
  if (!['bouquet', 'dessert'].includes(giftType)) {
    return { valid: false, error: 'Unsupported gift type. Only bouquet and dessert gifts are supported.' };
  }
  if (!configuration || typeof configuration !== 'object') {
    return { valid: false, error: 'Gift configuration is missing.' };
  }
  if (giftType === 'bouquet') {
    const flowers = Array.isArray(configuration.flowers) ? configuration.flowers : [];
    const total = flowers.reduce((sum, item) => sum + (Number(item?.qty) || 0), 0);
    if (total < 1 || total > 12) {
      return { valid: false, error: 'Bouquets must include between 1 and 12 stems.' };
    }
  }
  return { valid: true };
}

function buildBackendErrorMessage(rawMessage) {
  const diag = getSupabaseDiagnostics();
  const detail = rawMessage ? ` (${rawMessage})` : '';
  if (!diag.configured) {
    return 'Backend database is not configured. Set valid VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment and apply the Supabase SQL migrations.';
  }
  if (
    /failed to fetch|network|enotfound|err_name_not_resolved|load failed/i.test(rawMessage || '')
  ) {
    return `Unable to reach Supabase host "${diag.urlHost || 'unknown'}". Check your internet connection, verify that the Supabase project is active in Vercel/local env vars, and retry.${detail}`;
  }
  if (/create_public_gift|does not exist|pgrst202|relation .* does not exist/i.test(rawMessage || '')) {
    return `Database schema or RPC function is missing on "${diag.urlHost}". Run the latest SQL migration in supabase/migrations/ on your Supabase project.${detail}`;
  }
  return `Unable to save gift to Supabase${detail}.`;
}

// 1. Create Gift (Requires persistent Supabase backend save; never silently fakes success with localStorage)
export async function createGift({
  giftType,
  recipientName,
  senderName,
  occasion,
  configuration,
  isPublic = true,
  revealAt = null,
  expiresAt = null,
  passcode = null,
  thumbnailPath = null,
}) {
  const validation = validateGiftConfiguration(giftType, configuration);
  if (!validation.valid) {
    return { success: false, error: validation.error };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      error: buildBackendErrorMessage(''),
    };
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();
  const user = session?.user;

  const passcodeHash = passcode ? await hashPasscode(passcode) : null;
  const cleanRecipient = (recipientName || 'Someone Special').trim();
  const cleanSender = (senderName || '').trim();
  const cleanOccasion = (occasion || 'Just Because').trim();
  const normalizedConfig = {
    schemaVersion: 4,
    ...configuration,
  };
  const isoReveal = revealAt ? new Date(revealAt).toISOString() : null;
  const isoExpires = expiresAt ? new Date(expiresAt).toISOString() : null;

  let lastErrorMsg = '';

  // Attempt 1: SECURITY DEFINER RPC (works for both guests and signed-in users, server generates cryptographic slug)
  try {
    const { data: rpcData, error: rpcError } = await supabase.rpc('create_public_gift', {
      p_gift_type: giftType,
      p_recipient_name: cleanRecipient,
      p_sender_name: cleanSender,
      p_occasion: cleanOccasion,
      p_configuration: normalizedConfig,
      p_is_public: isPublic,
      p_reveal_at: isoReveal,
      p_expires_at: isoExpires,
      p_passcode_hash: passcodeHash,
      p_thumbnail_path: thumbnailPath,
    });

    if (!rpcError && rpcData?.public_slug) {
      clearDraft();
      return { success: true, gift: rpcData };
    }

    lastErrorMsg = rpcError?.message || '';

    // Attempt 2: Direct insert fallback when only base gifts table migration (without create_public_gift RPC) is present.
    // Note: anonymous guests cannot call .select() due to RLS (no broad public SELECT policy), so only return metadata locally after insert succeeds.
    const isMissingRpc =
      /create_public_gift|could not find the function|pgrst202/i.test(lastErrorMsg) ||
      rpcError?.code === 'PGRST202' ||
      rpcError?.code === '42883';

    if (isMissingRpc) {
      const fallbackSlug = generateSecureSlug();
      const rowPayload = {
        creator_id: user?.id || null,
        gift_type: giftType,
        recipient_name: cleanRecipient,
        sender_name: cleanSender,
        occasion: cleanOccasion,
        configuration: normalizedConfig,
        public_slug: fallbackSlug,
        is_public: isPublic,
        reveal_at: isoReveal,
        expires_at: isoExpires,
        passcode_hash: passcodeHash,
        thumbnail_path: thumbnailPath,
      };

      const insertQuery = supabase.from('gifts').insert([rowPayload]);
      const { data: insertData, error: insertError } = user
        ? await insertQuery.select().single()
        : await insertQuery;

      if (!insertError) {
        clearDraft();
        return {
          success: true,
          gift: insertData || {
            ...rowPayload,
            id: null,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        };
      }
      lastErrorMsg = insertError?.message || lastErrorMsg;
    }
  } catch (err) {
    lastErrorMsg = err?.message || 'Network request failed';
  }

  return {
    success: false,
    error: buildBackendErrorMessage(lastErrorMsg),
  };
}

// 2. Fetch Single Gift for Editing (?edit=<id>)
export async function getGiftById(giftId) {
  if (!giftId || !isSupabaseConfigured()) return null;

  try {
    const { data, error } = await supabase.from('gifts').select('*').eq('id', giftId).maybeSingle();
    if (!error && data) return data;
  } catch (err) {
    console.warn('[Petal & Crumb] Failed loading gift by id:', err);
  }
  return null;
}

// 3. List Creator's Gifts
export async function listMyGifts() {
  if (!isSupabaseConfigured()) return [];

  const {
    data: { session },
  } = await supabase.auth.getSession();
  const user = session?.user;
  if (!user) return [];

  const { data, error } = await supabase
    .from('gifts')
    .select('*')
    .eq('creator_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.warn('[Petal & Crumb] Failed to fetch user gifts from DB:', error.message);
    throw new Error(buildBackendErrorMessage(error.message));
  }
  return data || [];
}

// 4. Get Public Gift via RPC with Distinct Diagnostic States (works across devices & incognito, zero login required)
export async function getPublicGift(rawSlug, passcode = null) {
  if (!rawSlug || typeof rawSlug !== 'string' || !rawSlug.trim()) {
    return { status: 'invalid_link', message: 'No gift link was provided.' };
  }

  if (!isSupabaseConfigured()) {
    return {
      status: 'network_error',
      message: buildBackendErrorMessage(''),
    };
  }

  const slug = decodeURIComponent(rawSlug).trim().toLowerCase();

  try {
    const { data, error } = await supabase.rpc('get_public_gift', {
      p_slug: slug,
      p_passcode: passcode ? passcode.trim() : null,
    });

    if (error) {
      return {
        status: 'network_error',
        message: buildBackendErrorMessage(error.message),
      };
    }

    if (data && typeof data === 'object') {
      return data;
    }

    return {
      status: 'not_found',
      message: 'This gift link does not exist. Please check the URL or ask the creator for a fresh link.',
    };
  } catch (err) {
    return {
      status: 'network_error',
      message: buildBackendErrorMessage(err?.message || 'Network request failed'),
    };
  }
}

// 5. Record Gift Open
export async function recordGiftOpen(slug) {
  if (!slug) return;
  try {
    await supabase.rpc('record_gift_open', { p_slug: slug.trim().toLowerCase() });
  } catch {}
}

// 6. Submit Recipient Reaction
export async function submitGiftReaction(slug, reaction, message = '') {
  if (!slug || !reaction) return false;
  try {
    const { data, error } = await supabase.rpc('submit_gift_reaction', {
      p_slug: slug.trim().toLowerCase(),
      p_reaction: reaction.trim(),
      p_message: message.trim(),
    });
    if (!error && data) return true;
  } catch {}
  return false;
}

// 7. Update Gift
export async function updateGift(giftId, updates) {
  if (!isSupabaseConfigured() || !giftId) {
    return { success: false, error: buildBackendErrorMessage('') };
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();
  const user = session?.user;
  if (!user) {
    return { success: false, error: 'Please sign in to update saved gifts.' };
  }

  const cleanUpdates = { ...updates };
  if (cleanUpdates.passcode) {
    cleanUpdates.passcode_hash = await hashPasscode(cleanUpdates.passcode);
    delete cleanUpdates.passcode;
  }

  try {
    const { data, error } = await supabase
      .from('gifts')
      .update(cleanUpdates)
      .eq('id', giftId)
      .eq('creator_id', user.id)
      .select()
      .single();

    if (!error && data) {
      return { success: true, gift: data };
    }
    return { success: false, error: buildBackendErrorMessage(error?.message) };
  } catch (err) {
    return { success: false, error: buildBackendErrorMessage(err?.message) };
  }
}

// 8. Delete Gift
export async function deleteGift(giftId) {
  if (!isSupabaseConfigured() || !giftId) {
    return { success: false, error: buildBackendErrorMessage('') };
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();
  const user = session?.user;
  if (!user) {
    return { success: false, error: 'Please sign in to delete gifts.' };
  }

  const { error } = await supabase.from('gifts').delete().eq('id', giftId).eq('creator_id', user.id);
  if (error) {
    return { success: false, error: buildBackendErrorMessage(error.message) };
  }
  return { success: true };
}
