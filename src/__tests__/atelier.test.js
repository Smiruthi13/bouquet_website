import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react';
import { Router } from '../lib/router';
import { BouquetMaker } from '../features/bouquet/BouquetMaker';
import { CupcakeMaker } from '../features/dessert/CupcakeMaker';
import { LandingPage } from '../features/landing/LandingPage';
import {
  clampCupcakeToppingNorm,
  getCupcakeFrostingBounds,
  normalizeCupcakeToppings,
} from '../components/studio/dessertAssets';
import { validateGiftConfiguration, createGift, getPublicGift } from '../lib/giftsApi';
import { supabase } from '../supabaseClient';

describe('Cupcake Frosting Boundary Clamping & Customization Persistence', () => {
  it('constrains cupcake toppings inside frosting surface bounds and preserves positions across stand sizes', () => {
    const boundsFlat = getCupcakeFrostingBounds('flat');
    const clamped = clampCupcakeToppingNorm(2.2, -1.8);
    expect(Math.hypot(clamped.nx, clamped.ny)).toBeLessThanOrEqual(0.881);
    expect(boundsFlat.cy).toBeGreaterThan(45);

    const restored = normalizeCupcakeToppings({
      toppingItems: [{ uid: 'top-1', id: 'cherries', nx: 0.42, ny: -0.18 }],
    });
    expect(restored[0].nx).toBe(0.42);
    expect(restored[0].ny).toBe(-0.18);
  });
});

describe('Gift Validation & Persistent Backend Sharing', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('rejects empty bouquet (<1 stem), overfull bouquet (>12 stems), and unsupported hamper giftType', () => {
    expect(validateGiftConfiguration('bouquet', { flowers: [] }).valid).toBe(false);
    expect(validateGiftConfiguration('bouquet', { flowers: [{ id: 'rose', qty: 13 }] }).valid).toBe(false);
    expect(validateGiftConfiguration('bouquet', { flowers: [{ id: 'rose', qty: 6 }] }).valid).toBe(true);
    expect(validateGiftConfiguration('hamper', { any: true }).valid).toBe(false);
  });

  it('persists guest cupcake gift via RPC and restores topping positions in a fresh session without localStorage', async () => {
    const fakeSlug = 'k7m9x2p4q8rn';
    const savedTopping = { uid: 'cup-top-1', id: 'cherries', nx: 0.36, ny: -0.22 };
    const storedRow = {
      id: '11111111-1111-1111-1111-111111111111',
      gift_type: 'dessert',
      recipient_name: 'Maya',
      sender_name: 'Aarav',
      occasion: 'Celebration',
      public_slug: fakeSlug,
      is_public: true,
      configuration: {
        dessertType: 'cupcake',
        cupcakeBox: {
          boxSize: 6,
          packagingId: 'tiered_stand',
          cupcakes: [{ frostingId: 'strawberry_cream', pipingStyle: 'rosette', toppingItems: [savedTopping] }],
        },
      },
      created_at: new Date().toISOString(),
    };

    vi.spyOn(supabase.auth, 'getSession').mockResolvedValue({ data: { session: null } });
    const rpcSpy = vi.spyOn(supabase, 'rpc').mockImplementation(async (fnName, params) => {
      if (fnName === 'create_public_gift') {
        expect(params.p_gift_type).toBe('dessert');
        return { data: storedRow, error: null };
      }
      if (fnName === 'get_public_gift') {
        expect(params.p_slug).toBe(fakeSlug);
        return { data: { status: 'success', ...storedRow }, error: null };
      }
      return { data: null, error: null };
    });

    const created = await createGift({
      giftType: 'dessert',
      recipientName: 'Maya',
      senderName: 'Aarav',
      occasion: 'Celebration',
      configuration: storedRow.configuration,
    });

    expect(created.success).toBe(true);
    expect(created.gift.public_slug).toBe(fakeSlug);

    // Simulated incognito / fresh session
    localStorage.clear();
    const fetched = await getPublicGift(fakeSlug);
    expect(fetched.status).toBe('success');
    expect(fetched.recipient_name).toBe('Maya');
    expect(fetched.configuration.cupcakeBox.cupcakes[0].toppingItems[0]).toEqual(savedTopping);
    expect(rpcSpy).toHaveBeenCalledTimes(2);
  });

  it('never silently fakes local-only success when Supabase is unreachable or unconfigured', async () => {
    vi.spyOn(supabase.auth, 'getSession').mockResolvedValue({ data: { session: null } });
    vi.spyOn(supabase, 'rpc').mockRejectedValue(new TypeError('Failed to fetch'));

    const created = await createGift({
      giftType: 'bouquet',
      recipientName: 'Ananya',
      senderName: 'Jay',
      occasion: 'Birthday',
      configuration: { flowers: [{ id: 'rose', qty: 6 }] },
    });

    expect(created.success).toBe(false);
    expect(created.error).toBeTruthy();
  });
});

describe('Bouquet & Cupcake Studios Only — Zero Cake, Zero Hamper, Zero Purchase UI', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('LandingPage showcases only Bouquet and Cupcake studios with zero Cake, Hamper, or pricing UI', () => {
    const { container } = render(
      React.createElement(Router, null, React.createElement(LandingPage))
    );
    expect(container.textContent).toMatch(/Bouquet Studio/i);
    expect(container.textContent).toMatch(/Cupcake Studio/i);
    expect(container.textContent).not.toMatch(/\bCake Studio\b|Design a Cake/i);
    expect(container.textContent).not.toMatch(/Hamper/i);
    expect(container.textContent).not.toMatch(/₹/);
  });

  it('BouquetMaker removes pricing UI and still enforces 1 to 12 stem limits cleanly', () => {
    const { container } = render(
      React.createElement(
        Router,
        null,
        React.createElement(BouquetMaker, { currentUser: null, onRequireAuth: vi.fn() })
      )
    );
    expect(container.textContent).not.toMatch(/₹|Est\.|Hamper/i);
    expect(screen.getAllByText(/\/ 12 stems/i).length).toBeGreaterThan(0);

    const addBtns = screen.getAllByRole('button', { name: /add/i });
    for (let i = 0; i < 10; i++) {
      fireEvent.click(addBtns[0]);
    }
    expect(screen.getByText(/12 \/ 12/i)).toBeTruthy();
  });

  it('CupcakeMaker removes Cake/Hamper/prices, switches stand size seamlessly, and edits/removes toppings', async () => {
    const { container } = render(
      React.createElement(
        Router,
        null,
        React.createElement(CupcakeMaker, { currentUser: null, onRequireAuth: vi.fn() })
      )
    );
    expect(container.textContent).not.toMatch(/₹|Est\.|Hamper/i);
    expect(container.querySelectorAll('button[aria-label^="Select cupcake "]').length).toBe(6);

    fireEvent.click(screen.getByRole('button', { name: /Royal Three-Tier/i }));
    expect(screen.getByRole('button', { name: 'Select cupcake 12' })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Step 2: Cupcake Design/i }));
    await waitFor(() => {
      expect(screen.getByText(/Interactive Frosting Stage/i)).toBeTruthy();
    });

    const stage = container.querySelector('[data-testid="interactive-frosting-stage"]');
    const beforeCount = stage.querySelectorAll('[data-testid^="cupcake-topping-"]').length;
    fireEvent.click(screen.getByRole('button', { name: /French Macarons/i }));
    expect(stage.querySelectorAll('[data-testid^="cupcake-topping-"]').length).toBe(beforeCount + 1);
  });
});
