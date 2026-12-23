import { deflateSync, inflateSync } from 'fflate';

/**
 * Self-contained gift links.
 *
 * The whole gift travels inside the link's #fragment, so a recipient needs no account, database
 * or server lookup to open it. Browsers never send the fragment to the web host.
 *
 *   g1.<payload>.e   compressed gift
 *   p1.<payload>.e   compressed gift, AES-GCM encrypted with the sender's passcode
 *
 * The trailing ".e" lets us tell a link that was cut off in transit from a damaged one, and stops
 * chat apps from trimming a trailing "-" or "_" off the payload.
 */
export const GIFT_LINK_PATH = '/gift/open';

const END_MARK = '.e';
const MAX_TOKEN_LENGTH = 60000;
const PBKDF2_ROUNDS = 250000;
const SALT_BYTES = 16;
const IV_BYTES = 12;

const str = (value, max) => (typeof value === 'string' ? value.slice(0, max) : '');
const num = (value, min, max, fallback) =>
  Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
const hex = (value) => (/^#[0-9a-f]{3,8}$/i.test(value || '') ? value : '');
const list = (value, max) => (Array.isArray(value) ? value.slice(0, max) : []);

// Links can be hand-edited by anyone, so only known fields of the right type ever reach the page.
export function sanitizeConfiguration(giftType, cfg = {}) {
  if (giftType === 'bouquet') {
    let room = 12;
    const flowers = list(cfg.flowers, 20).flatMap((f) => {
      const qty = Math.min(room, Math.floor(num(f?.qty, 0, 12, 0)));
      if (qty < 1) return [];
      room -= qty;
      const colorVariant = str(f.colorVariant, 40);
      return [{ id: str(f.id, 40), qty, ...(colorVariant ? { colorVariant } : {}) }];
    });
    return {
      flowers,
      totalFlowers: 12 - room,
      foliageId: str(cfg.foliageId, 40),
      arrangementStyle: str(cfg.arrangementStyle, 40),
      bouquetSize: num(cfg.bouquetSize, 0.5, 1.5, 1),
      wrappingId: str(cfg.wrappingId, 40),
      ribbonId: str(cfg.ribbonId, 40),
      seed: num(cfg.seed, 0, 1e9, 42),
      note: {
        text: str(cfg.note?.text, 2000),
        font: str(cfg.note?.font, 60),
        cardStyle: str(cfg.note?.cardStyle, 40),
      },
    };
  }

  const box = cfg.cupcakeBox || {};
  const letter = cfg.letter || {};
  const boxSize = [1, 3, 6, 12].includes(box.boxSize) ? box.boxSize : 6;
  const signature = str(letter.signatureSvg, 30000);
  return {
    dessertType: 'cupcake',
    cupcakeBox: {
      boxSize,
      packagingId: str(box.packagingId, 40),
      cupcakes: list(box.cupcakes, boxSize).map((c) => ({
        spongeId: str(c?.spongeId, 40),
        frostingId: str(c?.frostingId, 40),
        frostingColor: hex(c?.frostingColor),
        pipingStyle: str(c?.pipingStyle, 20),
        linerColor: hex(c?.linerColor),
        floralAccentId: str(c?.floralAccentId, 40),
        flagText: str(c?.flagText, 9),
        toppingItems: list(c?.toppingItems, 4).map((t) => ({
          id: str(t?.id, 40),
          nx: num(t?.nx, -1, 1, 0),
          ny: num(t?.ny, -1, 1, 0),
        })),
      })),
    },
    letter: {
      title: str(letter.title, 200),
      body: str(letter.body, 4000),
      senderName: str(letter.senderName, 120),
      paperId: str(letter.paperId, 40),
      font: str(letter.font, 60),
      waxSealId: str(letter.waxSealId, 40),
      signatureType: letter.signatureType === 'drawn' ? 'drawn' : 'typed',
      signatureSvg: signature.startsWith('data:image/') ? signature : '',
    },
  };
}

function toBase64Url(bytes) {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(text) {
  const binary = atob(text.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
}

async function deriveKey(passcode, salt) {
  const material = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(passcode.trim()),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PBKDF2_ROUNDS },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function encodeGift({ giftType, recipientName, senderName, occasion, revealAt, configuration }, passcode) {
  const compact = {
    t: giftType,
    r: recipientName,
    s: senderName,
    o: occasion,
    ...(revealAt ? { v: revealAt } : {}),
    c: sanitizeConfiguration(giftType, configuration),
  };
  const packed = deflateSync(new TextEncoder().encode(JSON.stringify(compact)), { level: 9 });

  if (!passcode?.trim()) return `g1.${toBase64Url(packed)}${END_MARK}`;

  const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
  const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES));
  const cipher = new Uint8Array(
    await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await deriveKey(passcode, salt), packed)
  );
  const sealed = new Uint8Array(SALT_BYTES + IV_BYTES + cipher.length);
  sealed.set(salt, 0);
  sealed.set(iv, SALT_BYTES);
  sealed.set(cipher, SALT_BYTES + IV_BYTES);
  return `p1.${toBase64Url(sealed)}${END_MARK}`;
}

const DAMAGED = {
  status: 'invalid_link',
  message: 'Part of this gift link is missing. Ask the sender to copy the full link and send it again.',
};

export async function decodeGift(token, passcode = null) {
  const kind = token?.slice(0, 3);
  if (!['g1.', 'p1.'].includes(kind) || !token.endsWith(END_MARK) || token.length > MAX_TOKEN_LENGTH) {
    return DAMAGED;
  }

  try {
    let packed = fromBase64Url(token.slice(3, -END_MARK.length));

    if (kind === 'p1.') {
      if (!passcode?.trim()) return { status: 'passcode_required' };
      const key = await deriveKey(passcode, packed.slice(0, SALT_BYTES));
      const iv = packed.slice(SALT_BYTES, SALT_BYTES + IV_BYTES);
      try {
        packed = new Uint8Array(
          await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, packed.slice(SALT_BYTES + IV_BYTES))
        );
      } catch {
        return { status: 'passcode_invalid', message: 'Incorrect passcode. Please try again.' };
      }
    }

    const gift = JSON.parse(new TextDecoder().decode(inflateSync(packed)));
    if (!['bouquet', 'dessert'].includes(gift.t)) return DAMAGED;

    const summary = {
      recipient_name: str(gift.r, 120),
      sender_name: str(gift.s, 120),
      occasion: str(gift.o, 80),
      reveal_at: gift.v || null,
    };
    if (gift.v && new Date(gift.v) > new Date()) return { status: 'scheduled', ...summary };

    return {
      status: 'success',
      gift_type: gift.t,
      ...summary,
      configuration: sanitizeConfiguration(gift.t, gift.c),
    };
  } catch {
    return DAMAGED;
  }
}
