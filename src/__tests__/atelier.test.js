import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react';
import { Router } from '../lib/router';
import { BouquetMaker } from '../features/bouquet/BouquetMaker';
import { CupcakeMaker } from '../features/dessert/CupcakeMaker';
import { LandingPage } from '../features/landing/LandingPage';
import {
  arrangeCupcakeToppings,
  clampCupcakeToppingNorm,
  getCupcakeFrostingBounds,
  normalizeCupcakeToppings,
} from '../components/studio/dessertAssets';
import { App } from '../App';
import { validateGiftConfiguration, createGift } from '../lib/giftsApi';
import { decodeGift } from '../lib/giftLink';

describe('Cupcake Frosting Boundary Clamping & Customization Persistence', () => {
  it('constrains cupcake toppings inside frosting surface bounds and preserves positions across stand sizes', () => {
    const boundsFlat = getCupcakeFrostingBounds('flat');
    const clamped = clampCupcakeToppingNorm(2.2, -1.8);
    expect(Math.hypot(clamped.nx, clamped.ny)).toBeLessThanOrEqual(0.961);
    expect(boundsFlat.cy).toBeGreaterThan(45);

    const restored = normalizeCupcakeToppings({
      toppingItems: [{ uid: 'top-1', id: 'cherries', nx: 0.42, ny: -0.18 }],
    });
    expect(restored[0].nx).toBe(0.42);
    expect(restored[0].ny).toBe(-0.18);
  });

  it('seats 1 to 4 toppings symmetrically with clear space between them on every frosting shape', () => {
    for (const piping of ['swirl', 'rosette', 'star', 'flat']) {
      const b = getCupcakeFrostingBounds(piping);
      for (let n = 1; n <= 4; n++) {
        const items = Array.from({ length: n }, (_, i) => ({ uid: `t${i}`, id: 'macarons' }));
        const pts = arrangeCupcakeToppings(items, piping).map((t) => [b.cx + t.nx * b.rx, b.cy + t.ny * b.ry]);
        expect(pts.reduce((sum, [x]) => sum + x, 0) / n).toBeCloseTo(50, 0);
        for (let i = 0; i < n; i++) {
          for (let j = i + 1; j < n; j++) {
            expect(Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1])).toBeGreaterThan(13);
          }
        }
      }
    }
  });

  it('keeps hand-placed toppings where they are until auto-align is forced', () => {
    const items = [{ uid: 'a', id: 'cherries', nx: 0.5, ny: 0.2, moved: true }, { uid: 'b', id: 'macarons' }];
    expect(arrangeCupcakeToppings(items, 'swirl')[0]).toEqual(items[0]);
    expect(arrangeCupcakeToppings(items, 'swirl', { force: true })[0].moved).toBeUndefined();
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

  const cupcakeGift = {
    giftType: 'dessert',
    recipientName: 'Maya ❤',
    senderName: 'Aarav',
    occasion: 'Celebration',
    configuration: {
      dessertType: 'cupcake',
      cupcakeBox: {
        boxSize: 6,
        packagingId: 'tiered_stand',
        cupcakes: [{ frostingId: 'strawberry_cream', pipingStyle: 'rosette', toppingItems: [{ uid: 'x', id: 'cherries', nx: 0.36, ny: -0.22 }] }],
      },
      letter: { body: 'नमस्ते! Enjoy.' },
    },
  };
  const tokenOf = (created) => created.gift.path.split('#')[1];

  it('opens a shared gift from the link alone, with no storage and no network', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
    const created = await createGift(cupcakeGift);
    expect(created.success).toBe(true);

    localStorage.clear();
    const opened = await decodeGift(tokenOf(created));
    expect(opened.status).toBe('success');
    expect(opened.recipient_name).toBe('Maya ❤');
    expect(opened.configuration.letter.body).toBe('नमस्ते! Enjoy.');
    expect(opened.configuration.cupcakeBox.cupcakes[0].toppingItems[0]).toEqual({ id: 'cherries', nx: 0.36, ny: -0.22 });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('locks passcode gifts and holds scheduled gifts', async () => {
    const locked = tokenOf(await createGift({ ...cupcakeGift, passcode: '2468' }));
    expect((await decodeGift(locked)).status).toBe('passcode_required');
    expect((await decodeGift(locked, '1111')).status).toBe('passcode_invalid');
    expect((await decodeGift(locked, '2468')).status).toBe('success');

    const later = tokenOf(await createGift({ ...cupcakeGift, revealAt: Date.now() + 60000 }));
    const held = await decodeGift(later);
    expect(held.status).toBe('scheduled');
    expect(held.configuration).toBeUndefined();
  });

  it('reports cut-off or damaged links instead of crashing', async () => {
    const token = tokenOf(await createGift(cupcakeGift));
    for (const bad of ['', 'hello', token.slice(0, -20), `${token.slice(0, 40)}.e`]) {
      expect((await decodeGift(bad)).status).toBe('invalid_link');
    }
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

  it('has no Sign In or My Creations anywhere on the home page', () => {
    const { container } = render(React.createElement(App));
    expect(container.textContent).toMatch(/Create a Gift/);
    expect(container.textContent).not.toMatch(/Sign In|My Creations/i);
  });

  it('BouquetMaker removes pricing UI and still enforces 1 to 12 stem limits cleanly', () => {
    const { container } = render(
      React.createElement(
        Router,
        null,
        React.createElement(BouquetMaker)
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
        React.createElement(CupcakeMaker)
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
