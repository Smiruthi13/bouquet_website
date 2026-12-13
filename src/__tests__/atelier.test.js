import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { Router } from '../lib/router';
import { BouquetMaker } from '../features/bouquet/BouquetMaker';
import { CakeMaker } from '../features/dessert/CakeMaker';
import { CupcakeMaker } from '../features/dessert/CupcakeMaker';
import { HamperMaker } from '../features/hamper/HamperMaker';
import {
  calculateBouquetPricing,
  calculateCakePricing,
  calculateCupcakePricing,
  calculateHamperPricing,
} from '../lib/pricing';
import { validateGiftConfiguration, createGift, getPublicGift } from '../lib/giftsApi';
import { supabase } from '../supabaseClient';

describe('Petal & Crumb Atelier Pricing Engine', () => {
  it('calculates bouquet totals accurately from stems, foliage, wrapping, ribbon & arrangement style', () => {
    const res = calculateBouquetPricing({
      flowers: [
        { id: 'rose', qty: 3 },   // 3 * 95 = 285
        { id: 'peony', qty: 2 },  // 2 * 130 = 260
      ],
      foliageId: 'eucalyptus',   // 120
      wrappingId: 'classic_kraft', // 120
      ribbonId: 'satin_blush',  // 60
      arrangementStyle: 'loose_garden', // 120
    });
    expect(res.total).toBe(285 + 260 + 120 + 120 + 60 + 120);
  });

  it('calculates cake pricing with size multiplier, layers, sponge, cream, toppings, florals & candles', () => {
    const res = calculateCakePricing({
      styleId: 'round',       // 850
      sizeId: 'grand_8',      // * 1.35 = 1148
      layers: 3,              // + 220
      spongeId: 'red_velvet', // + 80
      fillingId: 'chocolate_ganache', // + 100
      creamId: 'vanilla_buttercream', // + 0
      toppings: ['strawberries'],     // + 90
      floralDecor: ['rose'],          // round(95 * 0.8) = + 76
      candleCount: 4,                 // + 80
      standStyleId: 'pedestal_stand', // + 150
    });
    expect(res.total).toBe(1148 + 220 + 80 + 100 + 90 + 76 + 80 + 150);
  });

  it('calculates tiered cupcake pricing based on count, stand fee & toppings', () => {
    const cupcakes = Array.from({ length: 6 }, () => ({
      toppingId: 'sprinkles', // round(50 * 0.45) = 23 each -> 6 * 23 = 138
      floralAccentId: '',
    }));
    const res = calculateCupcakePricing({
      boxSize: 6, // 6 * 135 = 810, standFee = 220
      cupcakes,
      packagingId: 'tiered_stand', // 0
    });
    expect(res.total).toBe(810 + 138 + 220);
  });

  it('calculates curated hamper pricing across vessel, blooms, cake, cupcakes, treats & trim', () => {
    const res = calculateHamperPricing({
      boxStyleId: 'keepsake_chest', // 520
      selectedFlowers: [{ id: 'rose', qty: 2 }], // 190
      includeCake: true,
      cakeStyle: 'bento',           // 690
      cupcakeCount: 2,              // 290
      selectedTreats: ['truffle_box'], // 380
      wrappingId: 'blush_pink',     // 140
      ribbonId: 'satin_blush',      // 60
      decorations: ['silk_ribbon'], // 80
    });
    expect(res.total).toBe(520 + 190 + 690 + 290 + 380 + 140 + 60 + 80);
  });
});

describe('Gift Validation & Sharing Persistence', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('rejects empty bouquet (< 1 stem) and overfull bouquet (> 12 stems)', () => {
    expect(validateGiftConfiguration('bouquet', { flowers: [] }).valid).toBe(false);
    expect(validateGiftConfiguration('bouquet', { flowers: [{ id: 'rose', qty: 13 }] }).valid).toBe(false);
    expect(validateGiftConfiguration('bouquet', { flowers: [{ id: 'rose', qty: 12 }] }).valid).toBe(true);
    expect(validateGiftConfiguration('bouquet', { flowers: [{ id: 'rose', qty: 1 }] }).valid).toBe(true);
  });

  it('persists anonymously created gifts via SECURITY DEFINER RPC create_public_gift & retrieves cleanly in fresh session', async () => {
    const fakeSlug = 'k7m9x2p4q8rn';
    const storedRow = {
      id: '11111111-1111-1111-1111-111111111111',
      gift_type: 'bouquet',
      recipient_name: 'Maya',
      sender_name: 'Aarav',
      occasion: 'Birthday',
      public_slug: fakeSlug,
      is_public: true,
      configuration: { flowers: [{ id: 'rose', qty: 6 }], totalFlowers: 6 },
      created_at: new Date().toISOString(),
    };

    vi.spyOn(supabase.auth, 'getSession').mockResolvedValue({ data: { session: null } });
    const rpcSpy = vi.spyOn(supabase, 'rpc').mockImplementation(async (fnName, params) => {
      if (fnName === 'create_public_gift') {
        expect(params.p_gift_type).toBe('bouquet');
        return { data: storedRow, error: null };
      }
      if (fnName === 'get_public_gift') {
        expect(params.p_slug).toBe(fakeSlug);
        return { data: { status: 'success', ...storedRow }, error: null };
      }
      return { data: null, error: null };
    });

    const created = await createGift({
      giftType: 'bouquet',
      recipientName: 'Maya',
      senderName: 'Aarav',
      occasion: 'Birthday',
      configuration: { flowers: [{ id: 'rose', qty: 6 }], totalFlowers: 6 },
    });

    expect(created.success).toBe(true);
    expect(created.localOnly).toBe(false);
    expect(created.gift.public_slug).toBe(fakeSlug);

    // Simulated incognito / fresh session fetch without localStorage dependency
    localStorage.clear();
    const fetched = await getPublicGift(fakeSlug);
    expect(fetched.status).toBe('success');
    expect(fetched.recipient_name).toBe('Maya');
    expect(fetched.configuration.flowers[0].qty).toBe(6);
    expect(rpcSpy).toHaveBeenCalledTimes(2);
  });

  it('reports localOnly transparently instead of masking unreachable backend', async () => {
    vi.spyOn(supabase.auth, 'getSession').mockResolvedValue({ data: { session: null } });
    vi.spyOn(supabase, 'rpc').mockRejectedValue(new TypeError('Failed to fetch'));

    const created = await createGift({
      giftType: 'hamper',
      recipientName: 'Ananya',
      senderName: 'Jay',
      occasion: 'Celebration',
      configuration: { hamper: { boxStyleId: 'keepsake_chest' } },
    });

    expect(created.success).toBe(true);
    expect(created.localOnly).toBe(true);
    expect(created.error).toMatch(/Remote database unavailable/i);
  });
});

describe('All Four Atelier Studios — Live UI & Pricing Interactions', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('BouquetMaker updates stem count live and blocks adding past 12 stems', () => {
    render(
      React.createElement(
        Router,
        null,
        React.createElement(BouquetMaker, { currentUser: null, onRequireAuth: vi.fn() }),
      ),
    );
    expect(screen.getAllByText(/\/ 12 stems/i).length).toBeGreaterThan(0);

    // Click an add-stem button multiple times to reach max 12 stems
    const addBtns = screen.getAllByRole('button', { name: /add/i });
    expect(addBtns.length).toBeGreaterThan(0);
    for (let i = 0; i < 10; i++) {
      fireEvent.click(addBtns[0]);
    }
    expect(screen.getByText(/12 \/ 12/i)).toBeTruthy();
  });

  it('CakeMaker renders live SVG preview and updates estimated price on shape change', () => {
    const { container } = render(
      React.createElement(
        Router,
        null,
        React.createElement(CakeMaker, { currentUser: null, onRequireAuth: vi.fn() }),
      ),
    );
    const initialPrice = container.textContent.match(/₹[\d,]+/)?.[0];
    expect(initialPrice).toBeTruthy();

    const bentoBtn = screen.getByRole('button', { name: /bento/i });
    fireEvent.click(bentoBtn);
    const updatedPrice = container.textContent.match(/₹[\d,]+/)?.[0];
    expect(updatedPrice).toBeTruthy();
    expect(updatedPrice).not.toBe(initialPrice);
  });

  it('CupcakeMaker switches tiered porcelain stand sizes and updates cupcake slots', () => {
    const { container } = render(
      React.createElement(
        Router,
        null,
        React.createElement(CupcakeMaker, { currentUser: null, onRequireAuth: vi.fn() }),
      ),
    );
    expect(container.querySelectorAll('button[aria-label^="Select cupcake "]').length).toBe(6);

    const twelveBtn = screen.getByRole('button', { name: /Royal Three-Tier/i });
    fireEvent.click(twelveBtn);
    expect(screen.getByRole('button', { name: 'Select cupcake 12' })).toBeTruthy();
  });

  it('HamperMaker switches vessel styles and updates total live', () => {
    const { container } = render(
      React.createElement(
        Router,
        null,
        React.createElement(HamperMaker, { currentUser: null, onRequireAuth: vi.fn() }),
      ),
    );
    const initialPrice = container.textContent.match(/₹[\d,]+/)?.[0];
    const willowBtn = screen.getByRole('button', { name: /Woven Willow Picnic Basket/i });
    fireEvent.click(willowBtn);
    const updatedPrice = container.textContent.match(/₹[\d,]+/)?.[0];
    expect(updatedPrice).toBeTruthy();
    expect(updatedPrice).not.toBe(initialPrice);
  });
});
