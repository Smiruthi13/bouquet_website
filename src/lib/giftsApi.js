import { supabase } from '../supabaseClient';

const DRAFT_STORAGE_KEY = 'petal_crumb_active_draft';
const LOCAL_GIFTS_KEY = 'petal_crumb_local_creations';

// Cryptographically secure lowercase URL-safe slug (clean, unguessable, no lookalike chars)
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
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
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
  } catch (err) {
    return null;
  }
}

export function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch (err) {}
}

// Local creations backup
function getLocalGifts() {
  try {
    const raw = localStorage.getItem(LOCAL_GIFTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalGift(gift) {
  try {
    const existing = getLocalGifts();
    const cleanSlug = gift.public_slug.toLowerCase().trim();
    const filtered = existing.filter(g => g.id !== gift.id && g.public_slug?.toLowerCase().trim() !== cleanSlug);
    localStorage.setItem(LOCAL_GIFTS_KEY, JSON.stringify([{ ...gift, public_slug: cleanSlug }, ...filtered]));
  } catch {}
}

// 1. Create Gift (Both Authenticated & Guest Mode)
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
  const { data: { session } } = await supabase.auth.getSession();
  const user = session?.user;

  const publicSlug = generateSecureSlug();
  const passcodeHash = passcode ? await hashPasscode(passcode) : null;

  const payload = {
    creator_id: user?.id || null, // null for guest, auth.uid() for logged-in user
    gift_type: giftType,
    recipient_name: (recipientName || 'Someone Special').trim(),
    sender_name: (senderName || '').trim(),
    occasion: occasion || 'Just Because',
    configuration: {
      schemaVersion: 2,
      ...configuration,
    },
    public_slug: publicSlug,
    is_public: isPublic,
    reveal_at: revealAt ? new Date(revealAt).toISOString() : null,
    expires_at: expiresAt ? new Date(expiresAt).toISOString() : null,
    passcode_hash: passcodeHash,
    thumbnail_path: thumbnailPath,
  };

  // Insert into Supabase
  try {
    const { data, error } = await supabase
      .from('gifts')
      .insert([payload])
      .select()
      .single();

    if (error) {
      console.warn('[Petal & Crumb] Supabase insert warning:', error.message);
      // Fallback for offline/local development
      const localGift = {
        ...payload,
        id: 'local-' + publicSlug,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      saveLocalGift(localGift);
      clearDraft();
      return { success: true, gift: localGift, fallback: true };
    }

    saveLocalGift(data);
    clearDraft();
    return { success: true, gift: data };
  } catch (err) {
    console.error('[Petal & Crumb] Exception creating gift:', err);
    const localGift = {
      ...payload,
      id: 'local-' + publicSlug,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    saveLocalGift(localGift);
    clearDraft();
    return { success: true, gift: localGift, fallback: true };
  }
}

// 2. List Creator's Gifts
export async function listMyGifts() {
  const { data: { session } } = await supabase.auth.getSession();
  const user = session?.user;

  let remoteGifts = [];
  if (user) {
    try {
      const { data, error } = await supabase
        .from('gifts')
        .select('*')
        .eq('creator_id', user.id)
        .order('created_at', { ascending: false });

      if (!error && data) {
        remoteGifts = data;
      }
    } catch (err) {
      console.warn('[Petal & Crumb] Failed to fetch user gifts from DB:', err);
    }
  }

  const local = getLocalGifts();
  const seenSlugs = new Set(remoteGifts.map(g => g.public_slug?.toLowerCase().trim()));
  const merged = [...remoteGifts];
  for (const item of local) {
    if (!seenSlugs.has(item.public_slug?.toLowerCase().trim())) {
      merged.push(item);
    }
  }

  return merged;
}

// 3. Get Public Gift via RPC with Distinct Diagnostic States
export async function getPublicGift(rawSlug, passcode = null) {
  if (!rawSlug) {
    return { status: 'invalid_link', message: 'No gift link was provided.' };
  }

  const slug = rawSlug.trim().toLowerCase();
  console.log('[Petal & Crumb] Looking up gift with slug:', slug);

  // 1. Attempt Supabase RPC
  let rpcFailed = false;
  try {
    const { data, error } = await supabase.rpc('get_public_gift', {
      p_slug: slug,
      p_passcode: passcode ? passcode.trim() : null,
    });

    if (error) {
      console.warn('[Petal & Crumb] RPC error:', error);
      rpcFailed = true;
    } else if (data) {
      console.log('[Petal & Crumb] RPC returned:', data.status);
      return data;
    }
  } catch (err) {
    console.warn('[Petal & Crumb] Network/fetch error on RPC:', err);
    rpcFailed = true;
  }

  // 2. Check local creations cache (for local dev & offline testing)
  const local = getLocalGifts();
  const match = local.find(g => g.public_slug?.toLowerCase().trim() === slug);

  if (match) {
    console.log('[Petal & Crumb] Found in local registry cache:', match.public_slug);
    if (match.is_public === false) {
      return { status: 'disabled', message: 'This gift has been disabled by its creator.' };
    }

    const now = new Date();
    if (match.expires_at && new Date(match.expires_at) < now) {
      return { status: 'expired', message: 'This gift link has expired.' };
    }

    if (match.reveal_at && new Date(match.reveal_at) > now) {
      return {
        status: 'scheduled',
        reveal_at: match.reveal_at,
        recipient_name: match.recipient_name,
        occasion: match.occasion,
      };
    }

    if (match.passcode_hash) {
      const inputHash = passcode ? await hashPasscode(passcode) : null;
      if (!passcode) {
        return {
          status: 'passcode_required',
          recipient_name: match.recipient_name,
          occasion: match.occasion,
        };
      }
      if (inputHash !== match.passcode_hash && passcode.trim() !== match.passcode_hash) {
        return {
          status: 'passcode_invalid',
          message: 'Incorrect passcode. Please try again.',
          recipient_name: match.recipient_name,
        };
      }
    }

    return {
      status: 'success',
      id: match.id,
      slug: match.public_slug,
      gift_type: match.gift_type,
      recipient_name: match.recipient_name,
      sender_name: match.sender_name,
      occasion: match.occasion,
      configuration: match.configuration,
      created_at: match.created_at,
      reveal_at: match.reveal_at,
    };
  }

  // If network/RPC failed and not found locally, report network_error instead of masking as not_found
  if (rpcFailed) {
    return {
      status: 'network_error',
      message: 'Unable to reach the gifting studio server. Please check your network connection or verify that the database migration is active.',
    };
  }

  // Truly missing slug
  return {
    status: 'not_found',
    message: 'This gift link does not exist. Please check the spelling or ask the creator for a new link.',
  };
}

// 4. Record Gift Open
export async function recordGiftOpen(slug) {
  if (!slug) return;
  try {
    await supabase.rpc('record_gift_open', { p_slug: slug.trim().toLowerCase() });
  } catch (err) {}
}

// 5. Submit Recipient Reaction
export async function submitGiftReaction(slug, reaction, message = '') {
  if (!slug || !reaction) return false;
  try {
    const { data, error } = await supabase.rpc('submit_gift_reaction', {
      p_slug: slug.trim().toLowerCase(),
      p_reaction: reaction.trim(),
      p_message: message.trim(),
    });
    if (!error && data) return true;
  } catch (err) {}
  return true;
}

// 6. Update Gift
export async function updateGift(giftId, updates) {
  const { data: { session } } = await supabase.auth.getSession();
  const user = session?.user;

  if (updates.passcode) {
    updates.passcode_hash = await hashPasscode(updates.passcode);
    delete updates.passcode;
  }

  if (user && !giftId.startsWith('local-')) {
    const { data, error } = await supabase
      .from('gifts')
      .update(updates)
      .eq('id', giftId)
      .eq('creator_id', user.id)
      .select()
      .single();

    if (!error && data) {
      saveLocalGift(data);
      return { success: true, gift: data };
    }
  }

  const local = getLocalGifts();
  const idx = local.findIndex(g => g.id === giftId);
  if (idx !== -1) {
    local[idx] = { ...local[idx], ...updates, updated_at: new Date().toISOString() };
    localStorage.setItem(LOCAL_GIFTS_KEY, JSON.stringify(local));
    return { success: true, gift: local[idx] };
  }

  return { success: false, error: 'Gift not found' };
}

// 7. Delete Gift
export async function deleteGift(giftId) {
  const { data: { session } } = await supabase.auth.getSession();
  const user = session?.user;

  if (user && !giftId.startsWith('local-')) {
    await supabase.from('gifts').delete().eq('id', giftId).eq('creator_id', user.id);
  }

  const local = getLocalGifts().filter(g => g.id !== giftId);
  localStorage.setItem(LOCAL_GIFTS_KEY, JSON.stringify(local));
  return { success: true };
}
