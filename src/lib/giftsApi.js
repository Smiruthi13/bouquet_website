import { supabase } from '../supabaseClient';

const DRAFT_STORAGE_KEY = 'petal_crumb_active_draft';
const LOCAL_GIFTS_KEY = 'petal_crumb_local_creations';

// Cryptographically secure lowercase URL-safe fallback slug (only used if offline)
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
    if (!gift?.public_slug) return;
    const existing = getLocalGifts();
    const cleanSlug = gift.public_slug.toLowerCase().trim();
    const filtered = existing.filter(
      (g) => g.id !== gift.id && g.public_slug?.toLowerCase().trim() !== cleanSlug
    );
    localStorage.setItem(LOCAL_GIFTS_KEY, JSON.stringify([{ ...gift, public_slug: cleanSlug }, ...filtered]));
  } catch {}
}

// Validate gift payload before sending to DB
export function validateGiftConfiguration(giftType, configuration) {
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

// 1. Create Gift (Prefers SECURITY DEFINER create_public_gift RPC so anon & auth both succeed cleanly)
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

  const {
    data: { session },
  } = await supabase.auth.getSession();
  const user = session?.user;

  const passcodeHash = passcode ? await hashPasscode(passcode) : null;
  const cleanRecipient = (recipientName || 'Someone Special').trim();
  const cleanSender = (senderName || '').trim();
  const cleanOccasion = (occasion || 'Just Because').trim();
  const normalizedConfig = {
    schemaVersion: 3,
    ...configuration,
  };
  const isoReveal = revealAt ? new Date(revealAt).toISOString() : null;
  const isoExpires = expiresAt ? new Date(expiresAt).toISOString() : null;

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
      saveLocalGift({ ...rpcData, localOnly: false });
      clearDraft();
      return { success: true, gift: rpcData, localOnly: false };
    }

    // Attempt 2: Authenticated table insert fallback if older migration is present without create_public_gift RPC
    if (user && rpcError) {
      const fallbackSlug = generateSecureSlug();
      const { data: insertData, error: insertError } = await supabase
        .from('gifts')
        .insert([
          {
            creator_id: user.id,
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
          },
        ])
        .select()
        .single();

      if (!insertError && insertData) {
        saveLocalGift({ ...insertData, localOnly: false });
        clearDraft();
        return { success: true, gift: insertData, localOnly: false };
      }
    }

    console.warn('[Petal & Crumb] Remote Supabase save failed:', rpcError?.message);
  } catch (err) {
    console.warn('[Petal & Crumb] Network exception saving gift:', err);
  }

  // Fallback ONLY for local preview — flagged transparently via `localOnly: true` so Share UI warns the user
  const localSlug = generateSecureSlug();
  const localGift = {
    id: `local-${localSlug}`,
    creator_id: user?.id || null,
    gift_type: giftType,
    recipient_name: cleanRecipient,
    sender_name: cleanSender,
    occasion: cleanOccasion,
    configuration: normalizedConfig,
    public_slug: localSlug,
    is_public: isPublic,
    reveal_at: isoReveal,
    expires_at: isoExpires,
    passcode_hash: passcodeHash,
    thumbnail_path: thumbnailPath,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    localOnly: true,
  };
  saveLocalGift(localGift);
  clearDraft();
  return {
    success: true,
    gift: localGift,
    localOnly: true,
    error: 'Remote database unavailable — saved to local browser cache only.',
  };
}

// 2. Fetch Single Gift for Editing (?edit=<id>)
export async function getGiftById(giftId) {
  if (!giftId) return null;

  if (!String(giftId).startsWith('local-')) {
    try {
      const { data, error } = await supabase.from('gifts').select('*').eq('id', giftId).maybeSingle();
      if (!error && data) return data;
    } catch (err) {
      console.warn('[Petal & Crumb] Failed loading gift by id:', err);
    }
  }

  const local = getLocalGifts();
  return local.find((g) => g.id === giftId) || null;
}

// 3. List Creator's Gifts
export async function listMyGifts() {
  const {
    data: { session },
  } = await supabase.auth.getSession();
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
  const seenSlugs = new Set(remoteGifts.map((g) => g.public_slug?.toLowerCase().trim()));
  const merged = [...remoteGifts];
  for (const item of local) {
    if (!seenSlugs.has(item.public_slug?.toLowerCase().trim())) {
      merged.push(item);
    }
  }
  return merged;
}

// 4. Get Public Gift via RPC with Distinct Diagnostic States
export async function getPublicGift(rawSlug, passcode = null) {
  if (!rawSlug || typeof rawSlug !== 'string' || !rawSlug.trim()) {
    return { status: 'invalid_link', message: 'No gift link was provided.' };
  }

  const slug = decodeURIComponent(rawSlug).trim().toLowerCase();

  let rpcFailed = false;
  try {
    const { data, error } = await supabase.rpc('get_public_gift', {
      p_slug: slug,
      p_passcode: passcode ? passcode.trim() : null,
    });

    if (error) {
      if (import.meta.env.DEV) {
        console.warn('[Petal & Crumb] RPC get_public_gift error:', error);
      }
      rpcFailed = true;
    } else if (data) {
      return data;
    }
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn('[Petal & Crumb] Network error on get_public_gift:', err);
    }
    rpcFailed = true;
  }

  // Local dev/preview cache fallback (for local-only testing)
  const local = getLocalGifts();
  const match = local.find((g) => g.public_slug?.toLowerCase().trim() === slug);

  if (match) {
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

  if (rpcFailed) {
    return {
      status: 'network_error',
      message:
        'Unable to reach the gifting server. Verify VITE_SUPABASE_URL and ensure the Supabase SQL migrations are applied.',
    };
  }

  return {
    status: 'not_found',
    message: 'This gift link does not exist. Please check the URL or ask the creator for a fresh link.',
  };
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
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const user = session?.user;

  const cleanUpdates = { ...updates };
  if (cleanUpdates.passcode) {
    cleanUpdates.passcode_hash = await hashPasscode(cleanUpdates.passcode);
    delete cleanUpdates.passcode;
  }

  if (user && giftId && !String(giftId).startsWith('local-')) {
    try {
      const { data, error } = await supabase
        .from('gifts')
        .update(cleanUpdates)
        .eq('id', giftId)
        .eq('creator_id', user.id)
        .select()
        .single();

      if (!error && data) {
        saveLocalGift({ ...data, localOnly: false });
        return { success: true, gift: data, localOnly: false };
      }
    } catch (err) {
      console.warn('[Petal & Crumb] Failed updating remote gift:', err);
    }
  }

  const local = getLocalGifts();
  const idx = local.findIndex((g) => g.id === giftId);
  if (idx !== -1) {
    local[idx] = { ...local[idx], ...cleanUpdates, updated_at: new Date().toISOString() };
    localStorage.setItem(LOCAL_GIFTS_KEY, JSON.stringify(local));
    return { success: true, gift: local[idx], localOnly: true };
  }

  return { success: false, error: 'Gift not found or permission denied.' };
}

// 8. Delete Gift
export async function deleteGift(giftId) {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const user = session?.user;

  if (user && giftId && !String(giftId).startsWith('local-')) {
    await supabase.from('gifts').delete().eq('id', giftId).eq('creator_id', user.id);
  }

  const local = getLocalGifts().filter((g) => g.id !== giftId);
  localStorage.setItem(LOCAL_GIFTS_KEY, JSON.stringify(local));
  return { success: true };
}
