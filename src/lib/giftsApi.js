import { encodeGift, GIFT_LINK_PATH } from './giftLink';

const DRAFT_STORAGE_KEY = 'petal_crumb_active_draft';

// Local draft management
export function saveDraft(giftType, configuration) {
  try {
    localStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({ giftType, configuration, savedAt: new Date().toISOString() })
    );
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

// Builds the shareable link. Everything the recipient needs is inside the returned path.
export async function createGift({
  giftType,
  recipientName,
  senderName,
  occasion,
  configuration,
  revealAt = null,
  passcode = null,
}) {
  const validation = validateGiftConfiguration(giftType, configuration);
  if (!validation.valid) return { success: false, error: validation.error };

  try {
    const token = await encodeGift(
      {
        giftType,
        recipientName: (recipientName || '').trim() || 'Someone Special',
        senderName: (senderName || '').trim(),
        occasion: (occasion || '').trim() || 'Just Because',
        revealAt: revealAt ? new Date(revealAt).toISOString() : null,
        configuration,
      },
      passcode
    );
    return { success: true, gift: { path: `${GIFT_LINK_PATH}#${token}` } };
  } catch (err) {
    return { success: false, error: `Could not create the gift link (${err?.message || 'unknown error'}).` };
  }
}
