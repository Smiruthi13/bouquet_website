import React, { useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SPONGES_CONFIG, CREAMS_CONFIG } from '../../config/dessert.config';
import { FlowerVector } from './floralAssets';

const INK = '#2A1E1B';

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
        <svg viewBox="0 0 32 32" width={24 * scale} height={24 * scale} style={style}>
          <rect x="4" y="7" width="9" height="3.2" rx="1.6" fill="#D9648B" stroke={INK} strokeWidth="0.6" transform="rotate(24 4 7)" />
          <rect x="17" y="10" width="9" height="3.2" rx="1.6" fill="#8BA18B" stroke={INK} strokeWidth="0.6" transform="rotate(-32 17 10)" />
          <rect x="10" y="20" width="9" height="3.2" rx="1.6" fill="#F0B95A" stroke={INK} strokeWidth="0.6" transform="rotate(40 10 20)" />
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

/**
 * 1. Layered Cake Scene Renderer — distinct silhouettes for all 6 cake styles, aligned candles, botanical florals & stand presentation
 */
export const LayeredCakeScene = ({
  styleId = 'round',
  sizeId = 'classic_6',
  layers = 2,
  spongeId = 'chocolate',
  fillingId = 'vanilla_buttercream',
  creamId = 'vanilla_buttercream',
  toppings = ['strawberries'],
  floralDecor = [],
  cakeMessage = { text: 'Happy Birthday!', font: 'Caveat, cursive', color: '#8A1C24', curved: true },
  candleCount = 3,
  candlesLit = true,
  onBlowCandles,
  glassDome = false,
  onToggleGlassDome,
  scale = 1,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const sponge = SPONGES_CONFIG.find((s) => s.id === spongeId) || SPONGES_CONFIG[0];
  const filling = CREAMS_CONFIG.find((c) => c.id === (fillingId || creamId)) || CREAMS_CONFIG[0];
  const cream = CREAMS_CONFIG.find((c) => c.id === creamId) || CREAMS_CONFIG[0];

  const isHeart = styleId === 'heart';
  const isBento = styleId === 'bento';
  const isVintage = styleId === 'vintage';
  const isMinimal = styleId === 'minimal';
  const isTiered = styleId === 'tiered';

  const sizeScale = sizeId === 'petite_4' ? 0.9 : sizeId === 'grand_8' ? 1.07 : 1;
  const effScale = scale;
  const hasDrip = isMinimal || toppings.includes('chocolate_drizzle');
  const activeToppings = toppings.filter((t) => t !== 'chocolate_drizzle' && t !== 'candles');

  const candleTopBaseY = isTiered ? 104 : isHeart ? 128 : 162;

  return (
    <div
      className={`layered-cake-scene ${className}`}
      style={{
        position: 'relative',
        width: `${360 * effScale}px`,
        maxWidth: '100%',
        margin: '0 auto',
        userSelect: 'none',
      }}
    >
      <svg
        viewBox="0 0 360 420"
        width={360 * effScale}
        height={420 * effScale}
        style={{ display: 'block', margin: '0 auto', overflow: 'visible', maxWidth: '100%', height: 'auto' }}
      >
        <defs>
          <filter id={`cakeShad-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#2C1A14" floodOpacity="0.18" />
          </filter>
          <radialGradient id={`plateGrad-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="82%" stopColor="#F5EFE5" />
            <stop offset="100%" stopColor="#D7C8B3" />
          </radialGradient>
          <linearGradient id={`pedestalGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#DED1BE" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CEBCA4" />
          </linearGradient>
          <linearGradient id={`goldTrim-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#BE9430" />
            <stop offset="50%" stopColor="#F4DC94" />
            <stop offset="100%" stopColor="#A67A1E" />
          </linearGradient>
          <linearGradient id={`cakeShade-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.06" />
            <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.1" />
          </linearGradient>
          <path id={`cakeTextCurve-${uid}`} d="M 102 162 Q 180 192 258 162" fill="none" />
          <path id={`cakeTextStraight-${uid}`} d="M 96 168 L 264 168" fill="none" />
          <path id={`tierTextCurve-${uid}`} d="M 122 106 Q 180 126 238 106" fill="none" />
        </defs>

        {/* 1. PORCELAIN PEDESTAL CAKE STAND */}
        <g id="cake-pedestal-stand" filter={`url(#cakeShad-${uid})`}>
          <ellipse cx="180" cy="388" rx="84" ry="16" fill={`url(#pedestalGrad-${uid})`} stroke={INK} strokeWidth="1.2" />
          <path
            d="M 166 322 C 166 346 158 360 160 385 L 200 385 C 202 360 194 346 194 322 Z"
            fill={`url(#pedestalGrad-${uid})`}
            stroke={INK}
            strokeWidth="1.2"
          />
          <ellipse cx="180" cy="352" rx="19" ry="5.5" fill={`url(#goldTrim-${uid})`} stroke={INK} strokeWidth="0.9" />
          <ellipse cx="180" cy="324" rx="154" ry="30" fill={`url(#goldTrim-${uid})`} stroke={INK} strokeWidth="1.2" />
          <ellipse cx="180" cy="321" rx="150" ry="27" fill={`url(#plateGrad-${uid})`} />
          <ellipse cx="180" cy="318" rx="138" ry="23" fill="#FCF9F3" stroke="#DFD4C3" strokeWidth="1" />
        </g>

        {/* Bento Parchment Sheet Base (when Bento style selected) */}
        {isBento && (
          <path
            d="M 76 306 L 104 282 L 260 282 L 284 314 L 240 332 L 95 330 Z"
            fill="#E3CFAF"
            stroke={INK}
            strokeWidth="1.1"
            opacity="0.92"
          />
        )}

        {/* 2. CAKE GEOMETRY GROUP */}
        <g transform={`translate(180, 290) scale(${sizeScale}) translate(-180, -290)`}>
          {isHeart ? (
            /* HEART-SHAPED KOREAN VINTAGE CAKE */
            <g filter={`url(#cakeShad-${uid})`}>
              {/* Lower heart side wall */}
              <path
                d="M 180 318 C 110 268 68 220 76 168 L 76 218 C 76 258 124 294 180 326 C 236 294 284 258 284 218 L 284 168 C 292 220 250 268 180 318 Z"
                fill={cream.color}
                stroke={INK}
                strokeWidth="1.4"
              />
              {/* Top heart frosting face */}
              <path
                d="M 180 262 C 118 214 70 176 84 134 C 98 98 148 106 180 144 C 212 106 262 98 276 134 C 290 176 242 214 180 262 Z"
                fill={cream.color}
                stroke={INK}
                strokeWidth="1.4"
              />
              {/* Scalloped inner border */}
              <path
                d="M 180 250 C 128 210 86 176 96 140 C 108 110 150 118 180 150 C 210 118 252 110 264 140 C 274 176 232 210 180 250 Z"
                fill="none"
                stroke={cream.border || '#D9C7B6'}
                strokeWidth="2.5"
                strokeDasharray="4,5"
              />
            </g>
          ) : (
            /* CYLINDRICAL / BENTO / VINTAGE / MINIMAL / TIERED BASE */
            <g filter={`url(#cakeShad-${uid})`}>
              {/* Main cylinder coat */}
              <path
                d={`M ${isBento ? 94 : 74} ${isBento ? 210 : 186} A ${isBento ? 86 : 106} ${isBento ? 34 : 42} 0 0 0 ${isBento ? 266 : 286} ${isBento ? 210 : 186} L ${isBento ? 266 : 286} 282 A ${isBento ? 86 : 106} ${isBento ? 34 : 42} 0 0 1 ${isBento ? 94 : 74} 282 Z`}
                fill={cream.color}
                stroke={INK}
                strokeWidth="1.4"
              />
              <path
                d={`M ${isBento ? 94 : 74} ${isBento ? 210 : 186} A ${isBento ? 86 : 106} ${isBento ? 34 : 42} 0 0 0 ${isBento ? 266 : 286} ${isBento ? 210 : 186} L ${isBento ? 266 : 286} 282 A ${isBento ? 86 : 106} ${isBento ? 34 : 42} 0 0 1 ${isBento ? 94 : 74} 282 Z`}
                fill={`url(#cakeShade-${uid})`}
              />

              {/* Subtle Patisserie Layer Cut-away Window on Right Front to showcase Sponge + Filling Layers */}
              <g>
                <path
                  d="M 222 222 L 266 206 L 266 286 L 222 302 Z"
                  fill={sponge.crumb}
                  stroke={INK}
                  strokeWidth="1.15"
                />
                {/* Filling bands inside cut-away based on chosen layers (2 or 3 tiers) */}
                <path d="M 222 252 L 266 236 L 266 244 L 222 260 Z" fill={filling.color} stroke={INK} strokeWidth="0.6" />
                {layers >= 3 && (
                  <path d="M 222 276 L 266 260 L 266 267 L 222 283 Z" fill={filling.color} stroke={INK} strokeWidth="0.6" />
                )}
              </g>

              {/* Top frosted deck */}
              <ellipse
                cx="180"
                cy={isBento ? 210 : 186}
                rx={isBento ? 86 : 106}
                ry={isBento ? 34 : 42}
                fill={cream.color}
                stroke={INK}
                strokeWidth="1.4"
              />

              {/* Vintage Lambeth Piped Swags & Pearls */}
              {isVintage && (
                <g>
                  <path
                    d="M 76 206 Q 108 242 142 218 Q 180 256 218 218 Q 252 242 284 206"
                    fill="none"
                    stroke={cream.border || '#D8B4BE'}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 76 206 Q 108 242 142 218 Q 180 256 218 218 Q 252 242 284 206"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="1,6"
                  />
                  {/* Scalloped top shell border */}
                  <ellipse
                    cx="180"
                    cy="186"
                    rx="102"
                    ry="39"
                    fill="none"
                    stroke={cream.border || '#E2C6CE'}
                    strokeWidth="5"
                    strokeDasharray="3,8"
                  />
                </g>
              )}

              {/* Minimal / Ganache Drip Glaze */}
              {hasDrip && (
                <path
                  d={`M ${isBento ? 94 : 74} ${isBento ? 210 : 186}
                      C ${isBento ? 96 : 82} 226, 108 246, 114 236
                      C 120 226, 126 264, 136 254
                      C 144 244, 152 240, 160 266
                      C 168 282, 178 248, 188 250
                      C 198 252, 206 272, 214 252
                      C 222 232, 240 248, 250 232
                      C 262 218, ${isBento ? 264 : 284} 222, ${isBento ? 266 : 286} ${isBento ? 210 : 186}
                      A ${isBento ? 86 : 106} ${isBento ? 34 : 42} 0 0 1 ${isBento ? 94 : 74} ${isBento ? 210 : 186} Z`}
                  fill="#4A271B"
                  stroke={INK}
                  strokeWidth="1"
                  opacity="0.92"
                />
              )}
            </g>
          )}

          {/* SECOND TIER (when Two-Tier selected) */}
          {isTiered && (
            <g filter={`url(#cakeShad-${uid})`}>
              <path
                d="M 110 120 A 70 28 0 0 0 250 120 L 250 184 A 70 28 0 0 1 110 184 Z"
                fill={cream.color}
                stroke={INK}
                strokeWidth="1.4"
              />
              <ellipse cx="180" cy="120" rx="70" ry="28" fill={cream.color} stroke={INK} strokeWidth="1.4" />
              <ellipse cx="180" cy="184" rx="72" ry="28" fill="none" stroke={cream.border || '#D4C3AF'} strokeWidth="4" strokeDasharray="3,6" />
            </g>
          )}

          {/* PIPED ICING MESSAGE ON CAKE TOP */}
          {cakeMessage?.text && (
            <text
              fontFamily={cakeMessage.font || 'Caveat, cursive'}
              fontSize={isTiered ? '17' : isBento ? '18' : '21'}
              fontWeight="700"
              fill={cakeMessage.color || '#8A1C24'}
              dy={isBento ? 24 : 0}
            >
              <textPath
                href={
                  isTiered
                    ? `#tierTextCurve-${uid}`
                    : cakeMessage.curved
                    ? `#cakeTextCurve-${uid}`
                    : `#cakeTextStraight-${uid}`
                }
                startOffset="50%"
                textAnchor="middle"
              >
                {cakeMessage.text}
              </textPath>
            </text>
          )}

          {/* 3. TOPPINGS DISTRIBUTED ACROSS CAKE RIM */}
          <g id="cake-toppings">
            <AnimatePresence>
              {activeToppings.map((topId, idx) => {
                const angle = (idx / Math.max(activeToppings.length, 1)) * Math.PI * 2 - Math.PI / 4;
                const rx = isTiered ? 52 : isBento ? 58 : isHeart ? 54 : 74;
                const ry = isTiered ? 18 : isBento ? 22 : isHeart ? 24 : 28;
                const cx = 180 + Math.cos(angle) * rx;
                const cy = (isTiered ? 116 : isBento ? 202 : isHeart ? 168 : 180) + Math.sin(angle) * ry;

                return (
                  <g key={topId} transform={`translate(${cx - 14}, ${cy - 16})`}>
                    <motion.g
                      initial={{ opacity: 0, scale: 0.4 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.3 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    >
                      <ToppingVector id={topId} scale={0.9} />
                    </motion.g>
                  </g>
                );
              })}
            </AnimatePresence>
          </g>

          {/* 4. BOTANICAL FLORAL CAKE DECORATIONS (Mini Ink & Watercolour Blooms) */}
          {floralDecor && floralDecor.length > 0 && (
            <g id="cake-botanical-florals">
              {floralDecor.slice(0, 4).map((flId, idx) => {
                const spots = [
                  { x: 108, y: isTiered ? 172 : 168, rot: -18 },
                  { x: 222, y: isTiered ? 172 : 172, rot: 22 },
                  { x: 122, y: isTiered ? 105 : 196, rot: -12 },
                  { x: 208, y: isTiered ? 105 : 194, rot: 14 },
                ];
                const pos = spots[idx % spots.length];
                return (
                  <g key={`${flId}-${idx}`} transform={`translate(${pos.x}, ${pos.y}) rotate(${pos.rot})`}>
                    <FlowerVector id={flId} withStem={false} scale={0.42} />
                  </g>
                );
              })}
            </g>
          )}

          {/* 5. CANDLES (Properly seated ON cake top with flame anchored AT wick!) */}
          <g id="cake-candles">
            {[...Array(candleCount)].map((_, i) => {
              const spacing = candleCount === 1 ? 0 : (i - (candleCount - 1) / 2) * 18;
              const candleX = 180 + spacing;
              const baseY = candleTopBaseY;

              return (
                <g
                  key={i}
                  transform={`translate(${candleX - 5}, ${baseY - 40})`}
                  onClick={onBlowCandles}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Soft wax shadow collar at base */}
                  <ellipse cx="5" cy="40" rx="5.5" ry="2.2" fill="rgba(86, 29, 43, 0.22)" />
                  {/* Tapered Beeswax Candle Body */}
                  <rect x="2" y="10" width="6" height="30" rx="2" fill="#F4D378" stroke={INK} strokeWidth="0.9" />
                  <line x1="2.5" y1="18" x2="7.5" y2="21" stroke="#E0B046" strokeWidth="1" />
                  <line x1="2.5" y1="27" x2="7.5" y2="30" stroke="#E0B046" strokeWidth="1" />
                  {/* Wick anchored flush into wax */}
                  <line x1="5" y1="10" x2="5" y2="5" stroke={INK} strokeWidth="1.2" />
                  {candlesLit ? (
                    <g className="candle-flame-flicker">
                      <circle cx="5" cy="0" r="8" fill="#FFB703" opacity="0.28" />
                      <path d="M 5 -7 Q 8.5 -1 5 5 Q 1.5 -1 5 -7 Z" fill="#F9690E" stroke="#C94A00" strokeWidth="0.4" />
                      <ellipse cx="5" cy="1" rx="1.6" ry="2.6" fill="#FFF8CE" />
                    </g>
                  ) : (
                    <path d="M 5 5 Q 2 0 6 -6" stroke="#9A908E" strokeWidth="1.2" fill="none" strokeDasharray="2,2" />
                  )}
                </g>
              );
            })}
          </g>
        </g>

        {/* 6. OPTIONAL CRYSTAL GLASS DOME CLOCHE */}
        {glassDome && (
          <g id="glass-dome-cloche" style={{ pointerEvents: 'none' }}>
            <path
              d="M 62 318 C 62 128 96 62 180 62 C 264 62 298 128 298 318 Z"
              fill="rgba(232, 245, 252, 0.22)"
              stroke="rgba(255, 255, 255, 0.85)"
              strokeWidth="2.4"
            />
            <path
              d="M 88 286 C 84 156 112 94 156 76"
              fill="none"
              stroke="rgba(255, 255, 255, 0.82)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="180" cy="50" r="10" fill="rgba(255, 255, 255, 0.78)" stroke={INK} strokeWidth="1.2" />
          </g>
        )}
      </svg>

      {/* Interactive Controls Underneath */}
      {(candleCount > 0 || onToggleGlassDome) && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '4px', flexWrap: 'wrap' }}>
          {candleCount > 0 && onBlowCandles && (
            <button
              type="button"
              onClick={onBlowCandles}
              style={{
                background: candlesLit ? '#FBF2E3' : '#ECF2EC',
                border: `1px solid ${candlesLit ? '#DFB36B' : '#89A389'}`,
                color: candlesLit ? '#7B4712' : '#355338',
                padding: '7px 14px',
                borderRadius: '9999px',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
                minHeight: '36px',
              }}
            >
              {candlesLit ? 'Blow Out Candles' : 'Relight Candles'}
            </button>
          )}
          {onToggleGlassDome && (
            <button
              type="button"
              onClick={onToggleGlassDome}
              style={{
                background: glassDome ? '#FAF5EE' : '#FFFFFF',
                border: '1px solid #DFD5C6',
                color: '#561D2B',
                padding: '7px 14px',
                borderRadius: '9999px',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                minHeight: '36px',
              }}
            >
              {glassDome ? 'Lift Glass Dome' : 'Add Glass Cloche'}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * Single Hand-Inked Watercolour Cupcake Vector (renders inside stands & hampers)
 */
export const CupcakeIllustration = ({
  cupcake = {},
  index = 0,
  scale = 1,
}) => {
  const uid = useId().replace(/:/g, '');
  const cream = CREAMS_CONFIG.find((c) => c.id === cupcake?.frostingId) || CREAMS_CONFIG[1];
  const sponge = SPONGES_CONFIG.find((s) => s.id === cupcake?.spongeId) || SPONGES_CONFIG[1];
  const piping = cupcake?.pipingStyle || 'swirl';
  const liner = cupcake?.linerColor || '#EBBEBF';
  const customColor = cupcake?.frostingColor || cream.color;

  return (
    <svg viewBox="0 0 100 116" width={82 * scale} height={95 * scale} style={{ display: 'block', overflow: 'visible' }}>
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

      {/* Optional Botanical Flower Garnish */}
      {cupcake?.floralAccentId && (
        <g transform="translate(56, 28) rotate(14)">
          <FlowerVector id={cupcake.floralAccentId} withStem={false} scale={0.34} />
        </g>
      )}

      {/* Topping Crown */}
      {cupcake?.toppingId && (
        <g transform="translate(36, 4)">
          <ToppingVector id={cupcake.toppingId} scale={0.78} />
        </g>
      )}

      {/* Optional Flag Topper Message */}
      {cupcake?.flagText && (
        <g transform="translate(26, 2)">
          <line x1="6" y1="0" x2="10" y2="34" stroke="#8C6D46" strokeWidth="1.4" />
          <rect x="0" y="-2" width="38" height="14" rx="4" fill="#FAF5EC" stroke={INK} strokeWidth="0.9" />
          <text x="19" y="8" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#561D2B">
            {cupcake.flagText.slice(0, 9)}
          </text>
        </g>
      )}
    </svg>
  );
};

/**
 * 2. Tiered Porcelain Cupcake Stand Scene — Fixed SVG coordinate mapping (no floating cupcakes!)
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

  // Exact SVG coordinates (inside 380 x 440 viewBox)
  const topPlateY = isTwelve ? 122 : 168;
  const midPlateY = 236;
  const basePlateY = 352;

  // Slots expressed directly in SVG coordinates where each cupcake's bottom rests flush on its plate
  const slots = isSingle
    ? [{ svgX: 190, svgY: basePlateY + 4, itemScale: 1.25 }]
    : isTrio
    ? [
        { svgX: 190, svgY: topPlateY + 2, itemScale: 0.94 },
        { svgX: 120, svgY: basePlateY + 5, itemScale: 1.0 },
        { svgX: 260, svgY: basePlateY + 5, itemScale: 1.0 },
      ]
    : isSix
    ? [
        { svgX: 142, svgY: topPlateY + 3, itemScale: 0.88 },
        { svgX: 238, svgY: topPlateY + 3, itemScale: 0.88 },
        { svgX: 78, svgY: basePlateY + 3, itemScale: 0.95 },
        { svgX: 152, svgY: basePlateY + 8, itemScale: 0.95 },
        { svgX: 228, svgY: basePlateY + 8, itemScale: 0.95 },
        { svgX: 302, svgY: basePlateY + 3, itemScale: 0.95 },
      ]
    : [
        { svgX: 150, svgY: topPlateY + 2, itemScale: 0.72 },
        { svgX: 230, svgY: topPlateY + 2, itemScale: 0.72 },
        { svgX: 100, svgY: midPlateY + 2, itemScale: 0.78 },
        { svgX: 158, svgY: midPlateY + 5, itemScale: 0.78 },
        { svgX: 222, svgY: midPlateY + 5, itemScale: 0.78 },
        { svgX: 280, svgY: midPlateY + 2, itemScale: 0.78 },
        { svgX: 62, svgY: basePlateY + 2, itemScale: 0.82 },
        { svgX: 112, svgY: basePlateY + 6, itemScale: 0.82 },
        { svgX: 162, svgY: basePlateY + 8, itemScale: 0.82 },
        { svgX: 218, svgY: basePlateY + 8, itemScale: 0.82 },
        { svgX: 268, svgY: basePlateY + 6, itemScale: 0.82 },
        { svgX: 318, svgY: basePlateY + 2, itemScale: 0.82 },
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
        <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#B8596E', letterSpacing: '0.09em', fontWeight: 700 }}>
          {isSingle
            ? 'Single Porcelain Pedestal'
            : isTrio
            ? 'Trio Two-Tier Stand'
            : isSix
            ? 'Grand Two-Tier Stand'
            : 'Royal Three-Tier Stand (12)'}
        </span>
      </div>

      {/* Shared Aspect Ratio Box so SVG and overlaid HTML cupcakes align 1:1 at every width */}
      <div style={{ position: 'relative', width: '100%', aspectRatio: '380 / 440' }}>
        <svg
          viewBox="0 0 380 440"
          style={{ width: '100%', height: '100%', display: 'block', overflow: 'visible' }}
        >
          <defs>
            <filter id={`standShad-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#261710" floodOpacity="0.18" />
            </filter>
            <linearGradient id={`brass-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#BE9430" />
              <stop offset="50%" stopColor="#F5DDA0" />
              <stop offset="100%" stopColor="#997118" />
            </linearGradient>
            <radialGradient id={`porcelain-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="85%" stopColor="#F5ECE2" />
              <stop offset="100%" stopColor="#E0D2C0" />
            </radialGradient>
          </defs>

          {/* Center Brass Handle Spindle */}
          {!isSingle && (
            <g id="stand-spindle">
              <circle cx="190" cy={isTwelve ? 24 : 58} r="13" fill="none" stroke={`url(#brass-${uid})`} strokeWidth="4.2" />
              <rect
                x="186.5"
                y={isTwelve ? 37 : 71}
                width="7"
                height={isTwelve ? 320 : 286}
                rx="3"
                fill={`url(#brass-${uid})`}
              />
            </g>
          )}

          {/* Base Pedestal Foot */}
          <g filter={`url(#standShad-${uid})`}>
            <ellipse cx="190" cy="410" rx="82" ry="15" fill={`url(#porcelain-${uid})`} stroke={INK} strokeWidth="1.15" />
            <path d="M 176 364 C 176 382 166 394 168 408 L 212 408 C 214 394 204 382 204 364 Z" fill={`url(#porcelain-${uid})`} stroke={INK} strokeWidth="1.15" />
          </g>

          {/* Bottom Tier Plate */}
          <g filter={`url(#standShad-${uid})`}>
            <ellipse cx="190" cy={basePlateY + 4} rx={isSingle ? 114 : 164} ry="25" fill={`url(#brass-${uid})`} stroke={INK} strokeWidth="1.15" />
            <ellipse cx="190" cy={basePlateY} rx={isSingle ? 108 : 158} ry="21" fill={`url(#porcelain-${uid})`} />
            <ellipse cx="190" cy={basePlateY - 2} rx={isSingle ? 98 : 146} ry="17" fill="#FCF9F3" stroke="#E2D6C5" strokeWidth="1" />
          </g>

          {/* Middle Tier Plate (12 count) */}
          {isTwelve && (
            <g filter={`url(#standShad-${uid})`}>
              <ellipse cx="190" cy={midPlateY + 3} rx="126" ry="20" fill={`url(#brass-${uid})`} stroke={INK} strokeWidth="1.1" />
              <ellipse cx="190" cy={midPlateY} rx="120" ry="16" fill={`url(#porcelain-${uid})`} />
              <ellipse cx="190" cy={midPlateY - 2} rx="110" ry="13" fill="#FCF9F3" stroke="#E2D6C5" strokeWidth="0.9" />
            </g>
          )}

          {/* Top Tier Plate (3, 6, 12 count) — Properly expressed JSX `cy`! */}
          {!isSingle && (
            <g filter={`url(#standShad-${uid})`}>
              <ellipse cx="190" cy={topPlateY + 3} rx={isTwelve ? 88 : 108} ry="16" fill={`url(#brass-${uid})`} stroke={INK} strokeWidth="1.1" />
              <ellipse cx="190" cy={topPlateY} rx={isTwelve ? 82 : 102} ry="13" fill={`url(#porcelain-${uid})`} />
              <ellipse cx="190" cy={topPlateY - 1.5} rx={isTwelve ? 74 : 92} ry="10.5" fill="#FCF9F3" stroke="#E2D6C5" strokeWidth="0.9" />
            </g>
          )}

          {/* Optional Glass Cloche */}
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

        {/* Overlaid Cupcakes Aligned Flush onto Plates */}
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
                    transform: 'translate(-50%, -94%)',
                    zIndex: 20 + Math.round(slot.svgY),
                    pointerEvents: 'none',
                  }}
                >
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, scale: 0.6, y: -12 }}
                    animate={{ opacity: 1, scale: slot.itemScale, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22, delay: idx * 0.03 }}
                    onClick={() => onSelectCupcake && onSelectCupcake(idx)}
                    aria-label={`Select cupcake ${idx + 1}`}
                    style={{
                      position: 'relative',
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
                    <CupcakeIllustration cupcake={cupcake} index={idx} scale={1} />
                  </motion.button>
                </div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
