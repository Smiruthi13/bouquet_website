import React, { useId, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SPONGES_CONFIG, CREAMS_CONFIG } from '../../config/dessert.config';
import { FlowerVector, RibbonBow } from './floralAssets';

const INK = '#2A1E1B';

// w/h: drawn size at scale 1. anchorY: the point (0 top, 1 bottom) that touches the frosting.
const TOPPING_META = {
  strawberries: { w: 30, h: 33, anchorY: 0.84 },
  cherries: { w: 32, h: 35, anchorY: 0.84 },
  blueberries: { w: 22, h: 22, anchorY: 0.74 },
  chocolate_chips: { w: 20, h: 20, anchorY: 0.8 },
  chocolate_shavings: { w: 28, h: 17, anchorY: 0.7 },
  sprinkles: { w: 38, h: 22, anchorY: 0.5, flat: true },
  macarons: { w: 34, h: 26, anchorY: 0.78 },
  edible_flowers: { w: 26, h: 26, anchorY: 0.62 },
  oreo_pieces: { w: 24, h: 24, anchorY: 0.76 },
  gold_leaf: { w: 22, h: 20, anchorY: 0.6 },
  decorative_pearls: { w: 16, h: 16, anchorY: 0.7 },
};

// Frosting area toppings can rest on, inside CupcakeIllustration's 100x116 viewBox
const FROSTING_BOUNDS = {
  swirl: { cx: 50, cy: 41, rx: 21, ry: 21 },
  star: { cx: 50, cy: 43, rx: 19, ry: 20 },
  rosette: { cx: 50, cy: 49, rx: 23, ry: 12 },
  flat: { cx: 50, cy: 51, rx: 25, ry: 8 },
};

// Hand-placed resting points per piping shape for 1, 2, 3 and 4 toppings, in viewBox units
const TOPPING_SLOTS = {
  swirl: [
    [[50, 24]],
    [[40, 43], [60, 43]],
    [[50, 24], [38, 49], [62, 49]],
    [[50, 24], [34, 47], [66, 47], [50, 52]],
  ],
  star: [
    [[50, 27]],
    [[41, 46], [59, 46]],
    [[50, 27], [39, 52], [61, 52]],
    [[50, 27], [36, 51], [64, 51], [50, 55]],
  ],
  rosette: [
    [[50, 45]],
    [[39, 48], [61, 48]],
    [[50, 41], [38, 54], [62, 54]],
    [[50, 40], [33, 49], [67, 49], [50, 58]],
  ],
  flat: [
    [[50, 49]],
    [[39, 50], [61, 50]],
    [[33, 51], [50, 47], [67, 51]],
    [[29, 52], [43, 48], [57, 48], [71, 52]],
  ],
};

// Longest side of a topping by how many share the cupcake, so neighbours never overlap
const TOPPING_SIZE = { 1: 31, 2: 24, 3: 22, 4: 18.5 };

export function getCupcakeFrostingBounds(pipingStyle = 'swirl') {
  return FROSTING_BOUNDS[pipingStyle] || FROSTING_BOUNDS.swirl;
}

// Places toppings on their resting points. Ones the user dragged stay put unless `force` is set.
export function arrangeCupcakeToppings(items, pipingStyle = 'swirl', { force = false } = {}) {
  const b = getCupcakeFrostingBounds(pipingStyle);
  const layouts = TOPPING_SLOTS[pipingStyle] || TOPPING_SLOTS.swirl;
  const slots = (layouts[Math.min(items.length, 4) - 1] || []).map(([x, y]) =>
    clampCupcakeToppingNorm((x - b.cx) / b.rx, (y - b.cy) / b.ry)
  );
  const free = [...slots];
  const distance = (slot, t) => Math.hypot((slot.nx - t.nx) * b.rx, (slot.ny - t.ny) * b.ry);
  if (!force) {
    // A dragged topping uses up the slot it sits closest to
    items.filter((t) => t.moved).forEach((t) => {
      free.sort((a, c) => distance(a, t) - distance(c, t)).shift();
    });
    free.sort((a, c) => slots.indexOf(a) - slots.indexOf(c));
  }
  return items.map((t) => (t.moved && !force ? t : { uid: t.uid, id: t.id, ...(free.shift() || slots[0]) }));
}

export function clampCupcakeToppingNorm(nx, ny) {
  let x = Number.isFinite(nx) ? nx : 0;
  let y = Number.isFinite(ny) ? ny : 0;
  const mag = Math.hypot(x, y);
  if (mag > 0.96) {
    const f = 0.96 / mag;
    x *= f;
    y *= f;
  }
  return {
    nx: Math.round(x * 1000) / 1000,
    ny: Math.round(y * 1000) / 1000,
  };
}

export function normalizeCupcakeToppings(cupcake = {}) {
  if (Array.isArray(cupcake?.toppingItems)) {
    return cupcake.toppingItems
      .filter((t) => t && t.id && t.id !== 'chocolate_drizzle' && t.id !== 'candles')
      .map((t, idx) => {
        const clamped = clampCupcakeToppingNorm(t.nx ?? 0, t.ny ?? -0.25);
        return {
          uid: t.uid || `${t.id}-${idx}`,
          id: t.id,
          nx: clamped.nx,
          ny: clamped.ny,
          ...(t.moved ? { moved: true } : {}),
        };
      });
  }
  if (cupcake?.toppingId) {
    return arrangeCupcakeToppings(
      [{ uid: `cup-init-${cupcake.toppingId}`, id: cupcake.toppingId }],
      cupcake.pipingStyle
    );
  }
  return [];
}

/**
 * Hand-Inked Watercolour Patisserie Topping Illustrations
 */
export const ToppingVector = ({ id, scale = 1, style = {} }) => {
  const uid = useId().replace(/:/g, '');
  switch (id) {
    case 'strawberries':
      return (
        <svg viewBox="0 0 40 44" width={30 * scale} height={33 * scale} style={style}>
          <defs>
            <radialGradient id={`berry-${uid}`} cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FF7A88" />
              <stop offset="65%" stopColor="#D62839" />
              <stop offset="100%" stopColor="#850E1A" />
            </radialGradient>
          </defs>
          <path d="M 20 9 C 32 9 35 23 20 40 C 5 23 8 9 20 9 Z" fill={`url(#berry-${uid})`} stroke={INK} strokeWidth="1.2" />
          <circle cx="15" cy="18" r="1" fill="#FBE69A" />
          <circle cx="24" cy="18" r="1" fill="#FBE69A" />
          <circle cx="20" cy="25" r="1" fill="#FBE69A" />
          <circle cx="16" cy="30" r="0.9" fill="#FBE69A" />
          <circle cx="24" cy="30" r="0.9" fill="#FBE69A" />
          <path d="M 11 9 Q 20 3 29 9 Q 24 14 20 11 Q 16 14 11 9 Z" fill="#467647" stroke={INK} strokeWidth="0.9" />
        </svg>
      );

    case 'cherries':
      return (
        <svg viewBox="0 0 44 48" width={32 * scale} height={35 * scale} style={style}>
          <path d="M 15 24 Q 24 5 35 3" stroke="#597244" strokeWidth="1.7" fill="none" strokeLinecap="round" />
          <path d="M 29 25 Q 32 12 35 3" stroke="#597244" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <circle cx="15" cy="31" r="9.5" fill="#9E1126" stroke={INK} strokeWidth="1.15" />
          <ellipse cx="12" cy="27" rx="3" ry="1.8" fill="#FFFFFF" opacity="0.45" transform="rotate(-25 12 27)" />
          <circle cx="29" cy="33" r="9" fill="#8C0D20" stroke={INK} strokeWidth="1.15" />
          <ellipse cx="26" cy="29" rx="2.6" ry="1.6" fill="#FFFFFF" opacity="0.4" transform="rotate(-25 26 29)" />
        </svg>
      );

    case 'blueberries':
      return (
        <svg viewBox="0 0 32 32" width={22 * scale} height={22 * scale} style={style}>
          <circle cx="16" cy="16" r="10.5" fill="#323B60" stroke={INK} strokeWidth="1.15" />
          <path d="M 13 11 L 16 14 L 19 11 L 17 16 L 19 19 L 15 17 L 12 19 L 14 15 Z" fill="#1C223D" />
          <ellipse cx="11" cy="11" rx="2.8" ry="1.5" fill="#8E9CCF" opacity="0.45" />
        </svg>
      );

    case 'chocolate_chips':
      return (
        <svg viewBox="0 0 30 30" width={20 * scale} height={20 * scale} style={style}>
          <path d="M 15 4 C 23 12 24 23 15 26 C 6 23 7 12 15 4 Z" fill="#3D2216" stroke={INK} strokeWidth="1.1" />
          <path d="M 12 12 Q 11 18 13 21" stroke="#754835" strokeWidth="1.2" fill="none" opacity="0.6" />
        </svg>
      );

    case 'chocolate_shavings':
      return (
        <svg viewBox="0 0 42 26" width={28 * scale} height={17 * scale} style={style}>
          <path d="M 4 15 Q 21 3 38 13 Q 22 23 4 15 Z" fill="#4E2A1D" stroke={INK} strokeWidth="1.05" />
          <path d="M 10 13 Q 22 8 32 13" stroke="#85513E" strokeWidth="1" fill="none" />
        </svg>
      );

    case 'sprinkles':
      return (
        <svg viewBox="0 0 44 26" width={38 * scale} height={22 * scale} style={style}>
          {[
            [6, 14, 30, '#D9648B'], [13, 7, -35, '#F0B95A'], [14, 19, 12, '#7FA8C9'], [21, 12, 62, '#8BA18B'],
            [24, 21, -28, '#D9648B'], [28, 5, 18, '#7FA8C9'], [31, 15, -50, '#F0B95A'], [38, 11, 34, '#D9648B'],
            [36, 20, 8, '#8BA18B'], [21, 4, -12, '#C4A0DB'],
          ].map(([x, y, turn, fill]) => (
            <rect key={`${x}-${y}`} x={x - 3} y={y - 1.2} width="6" height="2.4" rx="1.2" fill={fill} stroke={INK} strokeWidth="0.45" transform={`rotate(${turn} ${x} ${y})`} />
          ))}
        </svg>
      );

    case 'macarons':
      return (
        <svg viewBox="0 0 46 36" width={34 * scale} height={26 * scale} style={style}>
          <path d="M 6 15 C 6 6 40 6 40 15 Z" fill="#ECAA96" stroke={INK} strokeWidth="1.15" />
          <rect x="7" y="15" width="32" height="5" rx="2" fill="#FFF2E8" stroke={INK} strokeWidth="1" />
          <path d="M 6 20 C 6 29 40 29 40 20 Z" fill="#E39782" stroke={INK} strokeWidth="1.15" />
        </svg>
      );

    case 'edible_flowers':
      return (
        <svg viewBox="0 0 36 36" width={26 * scale} height={26 * scale} style={style}>
          <ellipse cx="18" cy="10" rx="6.5" ry="6" fill="#C29FD8" stroke={INK} strokeWidth="0.9" />
          <ellipse cx="11" cy="20" rx="6.5" ry="6" fill="#D8BEE8" stroke={INK} strokeWidth="0.9" />
          <ellipse cx="25" cy="20" rx="6.5" ry="6" fill="#D8BEE8" stroke={INK} strokeWidth="0.9" />
          <circle cx="18" cy="17" r="3" fill="#F5C754" stroke={INK} strokeWidth="0.7" />
        </svg>
      );

    case 'oreo_pieces':
      return (
        <svg viewBox="0 0 36 36" width={24 * scale} height={24 * scale} style={style}>
          <circle cx="18" cy="18" r="12" fill="#2A2625" stroke={INK} strokeWidth="1.1" />
          <circle cx="18" cy="18" r="7.5" fill="#FAF6EE" stroke={INK} strokeWidth="0.8" />
          <circle cx="18" cy="18" r="5" fill="#2A2625" />
        </svg>
      );

    case 'gold_leaf':
      return (
        <svg viewBox="0 0 30 28" width={22 * scale} height={20 * scale} style={style}>
          <path d="M 6 18 L 12 6 L 24 9 L 20 22 L 10 23 Z" fill="#D4AF37" stroke="#8F6A1A" strokeWidth="0.8" opacity="0.9" />
          <path d="M 11 10 L 19 14" stroke="#FFF4C2" strokeWidth="1.2" opacity="0.75" />
        </svg>
      );

    case 'chocolate_drizzle':
      return (
        <svg viewBox="0 0 36 26" width={24 * scale} height={18 * scale} style={style}>
          <path d="M 3 10 Q 12 4 18 12 Q 24 20 33 10" stroke="#4D2B1E" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'decorative_pearls':
    default:
      return (
        <svg viewBox="0 0 24 24" width={16 * scale} height={16 * scale} style={style}>
          <circle cx="12" cy="12" r="7.5" fill="#F6F1E7" stroke="#A69A88" strokeWidth="0.9" />
          <circle cx="9.5" cy="9.5" r="2.2" fill="#FFFFFF" />
        </svg>
      );
  }
};

function clientToSvgPoint(svgEl, clientX, clientY, viewWidth, viewHeight) {
  if (!svgEl) return null;
  if (typeof svgEl.getScreenCTM === 'function') {
    const ctm = svgEl.getScreenCTM();
    if (ctm && typeof DOMPoint !== 'undefined') {
      try {
        const pt = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
        return { x: pt.x, y: pt.y };
      } catch {
        // Fallback below
      }
    }
  }
  const rect = svgEl.getBoundingClientRect();
  if (!rect || !rect.width || !rect.height) return null;
  return {
    x: ((clientX - rect.left) / rect.width) * viewWidth,
    y: ((clientY - rect.top) / rect.height) * viewHeight,
  };
}

/**
 * Single Hand-Inked Watercolour Cupcake Vector
 * - Fixes floating toppings across swirl / rosette / star / flat frostings
 * - Supports multiple independently normalized toppings (survives stand size changes cleanly)
 * - Supports instant pointer + touch drag-to-reposition inside frosting boundary via draggingUidRef
 */
export const CupcakeIllustration = ({
  cupcake = {},
  index = 0,
  scale = 1,
  onChangeToppings = null,
  selectedToppingUid = null,
  onSelectTopping = null,
  fluid = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const svgRef = useRef(null);
  const draggingUidRef = useRef(null);
  const [draggingUid, setDraggingUid] = useState(null);

  const cream = CREAMS_CONFIG.find((c) => c.id === cupcake?.frostingId) || CREAMS_CONFIG[1];
  const sponge = SPONGES_CONFIG.find((s) => s.id === cupcake?.spongeId) || SPONGES_CONFIG[1];
  const piping = cupcake?.pipingStyle || 'swirl';
  const liner = cupcake?.linerColor || '#EBBEBF';
  const customColor = cupcake?.frostingColor || cream.color;

  const bounds = getCupcakeFrostingBounds(piping);
  const toppingsList = normalizeCupcakeToppings(cupcake);
  const isInteractive = typeof onChangeToppings === 'function';

  const handlePointerDown = (e, topUid) => {
    if (!isInteractive) return;
    e.stopPropagation();
    if (svgRef.current?.setPointerCapture) {
      try {
        svgRef.current.setPointerCapture(e.pointerId);
      } catch {
        // Ignore in synthetic jsdom tests
      }
    }
    draggingUidRef.current = topUid;
    setDraggingUid(topUid);
    if (onSelectTopping) onSelectTopping(topUid);
  };

  const handlePointerMove = (e) => {
    const activeUid = draggingUidRef.current;
    if (!isInteractive || !activeUid || !svgRef.current) return;
    e.preventDefault();
    const pt = clientToSvgPoint(svgRef.current, e.clientX, e.clientY, 100, 116);
    if (!pt) return;

    const rawNx = (pt.x - bounds.cx) / bounds.rx;
    const rawNy = (pt.y - bounds.cy) / bounds.ry;
    const clamped = clampCupcakeToppingNorm(rawNx, rawNy);

    onChangeToppings(
      toppingsList.map((t) => (t.uid === activeUid ? { ...t, nx: clamped.nx, ny: clamped.ny, moved: true } : t))
    );
  };

  const handlePointerUp = (e) => {
    if (!draggingUidRef.current) return;
    if (e.currentTarget?.releasePointerCapture) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }
    draggingUidRef.current = null;
    setDraggingUid(null);
  };

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 100 116"
      width={fluid ? '100%' : 82 * scale}
      height={fluid ? undefined : 95 * scale}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{ display: 'block', overflow: 'visible', touchAction: isInteractive ? 'none' : 'auto' }}
    >
      <defs>
        <linearGradient id={`linerShade-${uid}-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.12" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.14" />
        </linearGradient>
      </defs>

      {/* Contact shadow under cupcake */}
      <ellipse cx="50" cy="110" rx="22" ry="4" fill="rgba(36, 24, 20, 0.22)" />

      {/* Fluted Paper Liner */}
      <polygon points="24,64 76,64 66,110 34,110" fill={liner} stroke={INK} strokeWidth="1.25" strokeLinejoin="round" />
      <polygon points="24,64 76,64 66,110 34,110" fill={`url(#linerShade-${uid}-${index})`} />
      {[32, 41, 50, 59, 68].map((px, i) => (
        <line
          key={i}
          x1={px}
          y1="65"
          x2={34 + ((px - 24) / 52) * 32}
          y2="109"
          stroke={INK}
          strokeWidth="0.7"
          opacity="0.35"
        />
      ))}

      {/* Domed Baked Sponge */}
      <path d="M 23 64 Q 50 51 77 64 Q 50 70 23 64 Z" fill={sponge.crumb || '#F9EDC0'} stroke={INK} strokeWidth="1.15" />

      {/* Custom Frosting Piping Style */}
      {piping === 'flat' ? (
        <path
          d="M 22 61 C 22 44 35 42 50 42 C 65 42 78 44 78 61 C 74 68 26 68 22 61 Z"
          fill={customColor}
          stroke={INK}
          strokeWidth="1.25"
        />
      ) : piping === 'rosette' ? (
        <g>
          <path d="M 22 61 C 18 46 32 34 50 34 C 68 34 82 46 78 61 C 74 68 26 68 22 61 Z" fill={customColor} stroke={INK} strokeWidth="1.25" />
          <path d="M 35 49 C 35 39 65 39 65 49 C 65 59 35 59 35 49 Z" fill={customColor} stroke={INK} strokeWidth="1.15" />
          <path d="M 44 46 C 44 41 56 41 56 47 C 56 52 46 53 45 48" fill="none" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
        </g>
      ) : piping === 'star' ? (
        <g>
          <path d="M 22 62 C 20 45 36 28 50 18 C 64 28 80 45 78 62 Z" fill={customColor} stroke={INK} strokeWidth="1.25" />
          <path d="M 34 62 L 46 28 M 50 64 L 50 20 M 66 62 L 54 28" stroke={INK} strokeWidth="0.95" opacity="0.5" fill="none" />
        </g>
      ) : (
        /* Classic High Swirl */
        <g>
          <path
            d="M 22 60 C 18 48 34 42 50 42 C 66 42 82 48 78 60 C 74 67 26 67 22 60 Z"
            fill={customColor}
            stroke={INK}
            strokeWidth="1.25"
          />
          <path
            d="M 27 48 C 25 36 39 30 50 30 C 61 30 75 36 73 48 C 69 54 31 54 27 48 Z"
            fill={customColor}
            stroke={INK}
            strokeWidth="1.2"
          />
          <path
            d="M 35 36 C 35 23 48 16 51 13 C 54 16 65 25 64 36 C 60 41 40 41 35 36 Z"
            fill={customColor}
            stroke={INK}
            strokeWidth="1.2"
          />
        </g>
      )}

      {/* Subtle Frosting Drag Area Guide when actively editing a cupcake */}
      {isInteractive && (
        <ellipse
          cx={bounds.cx}
          cy={bounds.cy}
          rx={bounds.rx}
          ry={bounds.ry}
          fill="none"
          stroke="rgba(184, 89, 110, 0.28)"
          strokeWidth="0.9"
          strokeDasharray="2.5,2.5"
          style={{ pointerEvents: 'none' }}
        />
      )}

      {/* Flag pick, planted behind the toppings and leaning away from them */}
      {cupcake?.flagText && (
        <g transform={`translate(0, ${bounds.cy - bounds.ry})`} style={{ pointerEvents: 'none' }}>
          <line x1="35" y1={bounds.ry} x2="27" y2="-22" stroke="#8C6D46" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="3" y="-33" width="42" height="14" rx="4" fill="#FAF5EC" stroke={INK} strokeWidth="0.9" />
          <text x="24" y="-23.6" textAnchor="middle" fontSize="6.8" fontWeight="700" fill="#561D2B">
            {cupcake.flagText.slice(0, 9)}
          </text>
        </g>
      )}

      {/* Botanical garnish tucked on the frosting's lower right rim, clear of the toppings */}
      {cupcake?.floralAccentId && (
        <g transform="translate(75, 61) rotate(14) translate(-13, -13)" style={{ pointerEvents: 'none' }}>
          <FlowerVector id={cupcake.floralAccentId} withStem={false} scale={0.33} />
        </g>
      )}

      {/* Toppings rest on the frosting, front ones drawn over back ones */}
      {[...toppingsList].sort((a, b) => a.ny - b.ny).map((item) => {
        const tx = bounds.cx + item.nx * bounds.rx;
        const ty = bounds.cy + item.ny * bounds.ry;
        const meta = TOPPING_META[item.id] || { w: 24, h: 24, anchorY: 0.6 };
        const topScale = Math.min(1.1, TOPPING_SIZE[Math.min(toppingsList.length, 4)] / Math.max(meta.w, meta.h));
        const offX = -(meta.w * topScale) / 2;
        const offY = -(meta.h * topScale) * meta.anchorY;
        const isSel = isInteractive && selectedToppingUid === item.uid;
        const isDrag = draggingUid === item.uid;

        return (
          <g
            key={item.uid}
            data-testid={`cupcake-topping-${item.uid}`}
            transform={`translate(${tx}, ${ty})`}
            onPointerDown={(e) => handlePointerDown(e, item.uid)}
            style={{
              cursor: isInteractive ? (isDrag ? 'grabbing' : 'grab') : 'inherit',
              touchAction: isInteractive ? 'none' : 'auto',
            }}
          >
            {/* Generous touch & pointer hit target around topping */}
            {isInteractive && (
              <circle
                cx="0"
                cy={offY + (meta.h * topScale) / 2}
                r={14}
                fill="transparent"
                pointerEvents="all"
              />
            )}
            {!meta.flat && (
              <ellipse cx="0" cy="0.6" rx={meta.w * topScale * 0.3} ry="1.8" fill="rgba(42, 30, 27, 0.2)" />
            )}
            {isSel && (
              <circle
                cx="0"
                cy={offY + (meta.h * topScale) / 2}
                r={12}
                fill="rgba(184, 89, 110, 0.12)"
                stroke="#B8596E"
                strokeWidth="1.1"
                strokeDasharray="2,2"
              />
            )}
            <g transform={`translate(${offX}, ${offY})`}>
              <ToppingVector id={item.id} scale={topScale} />
            </g>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * 2. Tiered Porcelain Cupcake Stand Scene — Fixed SVG coordinate mapping & flush plate alignment
 */
export const LayeredCupcakeScene = ({
  boxSize = 6,
  standSize,
  cupcakes = [],
  selectedIndex = 0,
  onSelectCupcake,
  packagingId = 'tiered_stand',
  scale = 1,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const count = standSize || boxSize || 6;
  const isSingle = count === 1;
  const isTrio = count === 3;
  const isSix = count === 6;
  const isTwelve = count === 12;

  const topPlateY = isTwelve ? 122 : 168;
  const midPlateY = 236;
  const basePlateY = 352;

  const slots = isSingle
    ? [{ svgX: 190, svgY: basePlateY + 4, itemScale: 2 }]
    : isTrio
    ? [
        { svgX: 190, svgY: topPlateY + 2, itemScale: 1.4 },
        { svgX: 120, svgY: basePlateY + 5, itemScale: 1.5 },
        { svgX: 260, svgY: basePlateY + 5, itemScale: 1.5 },
      ]
    : isSix
    ? [
        { svgX: 142, svgY: topPlateY + 3, itemScale: 1.28 },
        { svgX: 238, svgY: topPlateY + 3, itemScale: 1.28 },
        { svgX: 78, svgY: basePlateY + 3, itemScale: 1.24 },
        { svgX: 152, svgY: basePlateY + 8, itemScale: 1.24 },
        { svgX: 228, svgY: basePlateY + 8, itemScale: 1.24 },
        { svgX: 302, svgY: basePlateY + 3, itemScale: 1.24 },
      ]
    : [
        { svgX: 150, svgY: topPlateY + 2, itemScale: 1.08 },
        { svgX: 230, svgY: topPlateY + 2, itemScale: 1.08 },
        { svgX: 100, svgY: midPlateY + 2, itemScale: 1.02 },
        { svgX: 158, svgY: midPlateY + 5, itemScale: 1.02 },
        { svgX: 222, svgY: midPlateY + 5, itemScale: 1.02 },
        { svgX: 280, svgY: midPlateY + 2, itemScale: 1.02 },
        { svgX: 62, svgY: basePlateY + 2, itemScale: 0.94 },
        { svgX: 112, svgY: basePlateY + 6, itemScale: 0.94 },
        { svgX: 162, svgY: basePlateY + 8, itemScale: 0.94 },
        { svgX: 218, svgY: basePlateY + 8, itemScale: 0.94 },
        { svgX: 268, svgY: basePlateY + 6, itemScale: 0.94 },
        { svgX: 318, svgY: basePlateY + 2, itemScale: 0.94 },
      ];

  const hasCloche = packagingId === 'floral_cloche';

  return (
    <div
      className={`tiered-cupcake-stand-scene ${className}`}
      style={{
        width: '100%',
        maxWidth: `${400 * scale}px`,
        margin: '0 auto',
        userSelect: 'none',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '6px' }}>
        <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#B8596E' }}>
          {isSingle
            ? 'Single Porcelain Pedestal'
            : isTrio
            ? 'Trio Two-Tier Stand'
            : isSix
            ? 'Grand Two-Tier Stand'
            : 'Royal Three-Tier Stand (12)'}
        </span>
      </div>

      <div style={{ position: 'relative', width: '100%', aspectRatio: '380 / 440' }}>
        <svg viewBox="0 0 380 440" style={{ width: '100%', height: '100%', display: 'block', overflow: 'visible' }}>
          <defs>
            <filter id={`standShad-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#2C1A14" floodOpacity="0.16" />
            </filter>
            <linearGradient id={`brass-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9E7722" />
              <stop offset="40%" stopColor="#F2D98D" />
              <stop offset="70%" stopColor="#D3A947" />
              <stop offset="100%" stopColor="#8C671A" />
            </linearGradient>
            <radialGradient id={`porcelain-${uid}`} cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="80%" stopColor="#F6EFE5" />
              <stop offset="100%" stopColor="#DDD0BE" />
            </radialGradient>
          </defs>

          {!isSingle && (
            <g>
              <circle cx="190" cy={topPlateY - 72} r="10.5" fill="none" stroke={`url(#brass-${uid})`} strokeWidth="3.5" />
              <rect
                x="187"
                y={topPlateY - 61}
                width="6"
                height={basePlateY - (topPlateY - 61) + 4}
                rx="3"
                fill={`url(#brass-${uid})`}
                stroke={INK}
                strokeWidth="0.6"
              />
            </g>
          )}

          <g filter={`url(#standShad-${uid})`}>
            <ellipse cx="190" cy="410" rx="82" ry="15" fill={`url(#porcelain-${uid})`} stroke={INK} strokeWidth="1.15" />
            <path d="M 176 364 C 176 382 166 394 168 408 L 212 408 C 214 394 204 382 204 364 Z" fill={`url(#porcelain-${uid})`} stroke={INK} strokeWidth="1.15" />
          </g>

          <g filter={`url(#standShad-${uid})`}>
            <ellipse cx="190" cy={basePlateY + 4} rx={isSingle ? 114 : 164} ry="25" fill={`url(#brass-${uid})`} stroke={INK} strokeWidth="1.15" />
            <ellipse cx="190" cy={basePlateY} rx={isSingle ? 108 : 158} ry="21" fill={`url(#porcelain-${uid})`} />
            <ellipse cx="190" cy={basePlateY - 2} rx={isSingle ? 98 : 146} ry="17" fill="#FCF9F3" stroke="#E2D6C5" strokeWidth="1" />
          </g>

          {isTwelve && (
            <g filter={`url(#standShad-${uid})`}>
              <ellipse cx="190" cy={midPlateY + 3} rx="126" ry="20" fill={`url(#brass-${uid})`} stroke={INK} strokeWidth="1.1" />
              <ellipse cx="190" cy={midPlateY} rx="120" ry="16" fill={`url(#porcelain-${uid})`} />
              <ellipse cx="190" cy={midPlateY - 2} rx="110" ry="13" fill="#FCF9F3" stroke="#E2D6C5" strokeWidth="0.9" />
            </g>
          )}

          {!isSingle && (
            <g filter={`url(#standShad-${uid})`}>
              <ellipse cx="190" cy={topPlateY + 3} rx={isTwelve ? 88 : 108} ry="16" fill={`url(#brass-${uid})`} stroke={INK} strokeWidth="1.1" />
              <ellipse cx="190" cy={topPlateY} rx={isTwelve ? 82 : 102} ry="13" fill={`url(#porcelain-${uid})`} />
              <ellipse cx="190" cy={topPlateY - 1.5} rx={isTwelve ? 74 : 92} ry="10.5" fill="#FCF9F3" stroke="#E2D6C5" strokeWidth="0.9" />
            </g>
          )}

          {packagingId === 'ribbon_tray' && (
            <g transform="translate(190, 392)">
              <g transform="translate(-54, -34)">
                <RibbonBow ribbonId="satin_blush" scale={0.75} />
              </g>
            </g>
          )}

          {hasCloche && (
            <path
              d="M 24 358 C 24 110 72 34 190 34 C 308 34 356 110 356 358 Z"
              fill="rgba(232, 245, 252, 0.16)"
              stroke="rgba(255, 255, 255, 0.8)"
              strokeWidth="2.2"
              style={{ pointerEvents: 'none' }}
            />
          )}
        </svg>

        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <AnimatePresence>
            {slots.slice(0, count).map((slot, idx) => {
              const cupcake = cupcakes[idx] || {};
              const isSelected = selectedIndex === idx && Boolean(onSelectCupcake);
              const leftPct = (slot.svgX / 380) * 100;
              const topPct = (slot.svgY / 440) * 100;

              return (
                <div
                  key={`${count}-${idx}`}
                  style={{
                    position: 'absolute',
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    width: `${((82 * slot.itemScale) / 380) * 100}%`,
                    transform: 'translate(-50%, -94%)',
                    zIndex: 20 + Math.round(slot.svgY),
                    pointerEvents: 'none',
                  }}
                >
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, scale: 0.6, y: -12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22, delay: idx * 0.03 }}
                    onClick={() => onSelectCupcake && onSelectCupcake(idx)}
                    aria-label={`Select cupcake ${idx + 1}`}
                    style={{
                      position: 'relative',
                      width: '100%',
                      transformOrigin: '50% 94%',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: onSelectCupcake ? 'pointer' : 'default',
                      pointerEvents: onSelectCupcake ? 'auto' : 'none',
                      filter: isSelected
                        ? 'drop-shadow(0 0 10px rgba(184,89,110,0.85))'
                        : 'drop-shadow(0 4px 6px rgba(36,24,20,0.14))',
                    }}
                  >
                    {isSelected && (
                      <span
                        style={{
                          position: 'absolute',
                          top: '-14px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          background: '#561D2B',
                          color: '#FAF7F0',
                          fontSize: '0.62rem',
                          fontWeight: 700,
                          padding: '2px 7px',
                          borderRadius: '9999px',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        #{idx + 1}
                      </span>
                    )}
                    <CupcakeIllustration cupcake={cupcake} index={idx} fluid />
                  </motion.button>
                </div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {onSelectCupcake && (
        <p style={{ textAlign: 'center', fontSize: '0.74rem', color: '#8E8384', marginTop: '6px' }}>
          Tap any cupcake on the stand to edit it individually (currently editing #{selectedIndex + 1}).
        </p>
      )}
    </div>
  );
};
