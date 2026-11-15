import { supabase } from '../supabaseClient';

const DRAFT_STORAGE_KEY = 'petal_crumb_active_draft';
const LOCAL_GIFTS_KEY = 'petal_crumb_local_creations';

// Cryptographically secure random slug generator (URL-safe, 14 characters)
export function generateSecureSlug() {
  const alphabet = '23456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
  const array = new Uint8Array(14);
  window.crypto.getRandomValues(array);
  let slug = '';
  for (let i = 0; i < array.length; i++) {
    slug += alphabet[array[i] % alphabet.length];
  }
  return slug;
}

// Client-side SHA-256 hash helper for passcodes
export async function hashPasscode(passcode) {
  if (!passcode) return null;
  const msgUint8 = new TextEncoder().encode(passcode);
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
    console.warn('Failed to save draft to localStorage', err);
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

// Local creations backup (allows seamless offline/demo creation if Supabase credentials are in development)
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
    const filtered = existing.filter(g => g.id !== gift.id && g.public_slug !== gift.public_slug);
    localStorage.setItem(LOCAL_GIFTS_KEY, JSON.stringify([gift, ...filtered]));
  } catch {}
}

// 1. Create Gift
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
    creator_id: user?.id,
    gift_type: giftType,
    recipient_name: recipientName || 'Someone Special',
    sender_name: senderName || '',
    occasion: occasion || 'Just Because',
    configuration: {
      schemaVersion: 1,
      ...configuration,
    },
    public_slug: publicSlug,
    is_public: isPublic,
    reveal_at: revealAt,
    expires_at: expiresAt,
    passcode_hash: passcodeHash,
    thumbnail_path: thumbnailPath,
  };

  // If user is logged in, save to Supabase
  if (user) {
    try {
      const { data, error } = await supabase
        .from('gifts')
        .insert([payload])
        .select()
        .single();

      if (error) {
        console.warn('Supabase insert error, falling back to local creation storage:', error.message);
        // Fallback to local storage so user flow never breaks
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

      saveLocalGift(data); // also mirror in local cache
      clearDraft();
      return { success: true, gift: data };
    } catch (err) {
      console.warn('Supabase exception:', err);
    }
  }

  // Fallback for demo / guest mode
  const localGift = {
    ...payload,
    id: 'local-' + publicSlug,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  saveLocalGift(localGift);
  clearDraft();
  return { success: true, gift: localGift, guest: !user };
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
      console.warn('Failed to query remote gifts:', err);
    }
  }

  const local = getLocalGifts();
  // Merge remote + local (deduplicate by slug)
  const seenSlugs = new Set(remoteGifts.map(g => g.public_slug));
  const merged = [...remoteGifts];
  for (const item of local) {
    if (!seenSlugs.has(item.public_slug)) {
      merged.push(item);
    }
  }

  return merged;
}

// 3. Get Single Gift by ID (for editing)
export async function getGiftById(giftId) {
  const { data: { session } } = await supabase.auth.getSession();
  const user = session?.user;

  if (user && !giftId.startsWith('local-')) {
    const { data, error } = await supabase
      .from('gifts')
      .select('*')
      .eq('id', giftId)
      .eq('creator_id', user.id)
      .single();

    if (!error && data) return data;
  }

  const local = getLocalGifts();
  return local.find(g => g.id === giftId) || null;
}

// 4. Update Gift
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

// 5. Delete Gift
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

// 6. Get Public Gift via Secure RPC (or local fallback)
export async function getPublicGift(slug, passcode = null) {
  if (!slug) return { status: 'not_found' };

  try {
    const { data, error } = await supabase.rpc('get_public_gift', {
      p_slug: slug,
      p_passcode: passcode,
    });

    if (!error && data && data.status) {
      return data;
    }
  } catch (err) {
    console.warn('RPC get_public_gift unavailable or error:', err);
  }

  // Fallback to local creations cache for testing/demo
  const local = getLocalGifts();
  const match = local.find(g => g.public_slug === slug);
  if (!match) return { status: 'not_found' };

  if (match.is_public === false) {
    return { status: 'disabled', message: 'This gift has been disabled by its creator' };
  }

  const now = new Date();
  if (match.expires_at && new Date(match.expires_at) < now) {
    return { status: 'expired', message: 'This gift has expired' };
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
    if (inputHash !== match.passcode_hash && passcode !== match.passcode_hash) {
      return {
        status: 'passcode_invalid',
        message: 'Incorrect passcode',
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

// 7. Record Gift Open
export async function recordGiftOpen(slug) {
  if (!slug) return;
  try {
    await supabase.rpc('record_gift_open', { p_slug: slug });
  } catch (err) {
    console.warn('record_gift_open error:', err);
  }
}

// 8. Submit Recipient Reaction
export async function submitGiftReaction(slug, reaction, message = '') {
  if (!slug || !reaction) return false;

  try {
    const { data, error } = await supabase.rpc('submit_gift_reaction', {
      p_slug: slug,
      p_reaction: reaction,
      p_message: message,
    });
    if (!error && data) return true;
  } catch (err) {}

  return true;
}
