import React, { useState } from 'react';
import { SPONGES_CONFIG, CREAMS_CONFIG, TOPPINGS_CONFIG, CAKE_STYLES } from '../../config/dessert.config';

// Topping Vector Components with Watercolour Texture Highlights
export const ToppingVector = ({ id, scale = 1, style = {} }) => {
  switch (id) {
    case 'strawberries':
      return (
        <svg viewBox="0 0 40 45" width={32 * scale} height={36 * scale} style={style}>
          <defs>
            <radialGradient id="berryWash" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#FF7A88" />
              <stop offset="60%" stopColor="#DE2A3E" />
              <stop offset="100%" stopColor="#8A0C18" />
            </radialGradient>
          </defs>
          <path d="M20 8 C32 8 36 24 20 42 C4 24 8 8 20 8 Z" fill="url(#berryWash)" stroke="#9C1420" strokeWidth="0.8" />
          {/* Seeds */}
          <circle cx="16" cy="18" r="1.1" fill="#FFF2A3" />
          <circle cx="24" cy="18" r="1.1" fill="#FFF2A3" />
          <circle cx="20" cy="26" r="1" fill="#FFF2A3" />
          <circle cx="15" cy="30" r="0.8" fill="#FFF2A3" />
          <circle cx="25" cy="30" r="0.8" fill="#FFF2A3" />
          {/* Calyx leaves */}
          <path d="M12 8 Q20 3 28 8 Q24 13 20 10 Q16 13 12 8 Z" fill="#3E7D32" />
        </svg>
      );

    case 'cherries':
      return (
        <svg viewBox="0 0 42 48" width={34 * scale} height={38 * scale} style={style}>
          <defs>
            <radialGradient id="cherryWash" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#E63956" />
              <stop offset="65%" stopColor="#8E081F" />
              <stop offset="100%" stopColor="#4A000D" />
            </radialGradient>
          </defs>
          {/* Stem arch */}
          <path d="M16 22 Q24 4 36 2" stroke="#5D7344" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M28 22 Q32 10 36 2" stroke="#5D7344" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <circle cx="16" cy="30" r="11" fill="url(#cherryWash)" stroke="#5E000A" strokeWidth="0.8" />
          <ellipse cx="12" cy="25" rx="3.5" ry="2" fill="#FFFFFF" opacity="0.45" transform="rotate(-30 12 25)" />
          <circle cx="29" cy="32" r="10" fill="url(#cherryWash)" stroke="#5E000A" strokeWidth="0.8" />
          <ellipse cx="26" cy="28" rx="3" ry="1.8" fill="#FFFFFF" opacity="0.4" transform="rotate(-30 26 28)" />
        </svg>
      );

    case 'blueberries':
      return (
        <svg viewBox="0 0 30 30" width={24 * scale} height={24 * scale} style={style}>
          <circle cx="15" cy="15" r="11" fill="#2C3454" stroke="#1A2038" strokeWidth="0.8" />
          <circle cx="15" cy="15" r="3.5" fill="#141829" />
          <ellipse cx="11" cy="10" rx="3" ry="1.5" fill="#7582B3" opacity="0.45" />
        </svg>
      );

    case 'chocolate_chips':
      return (
        <svg viewBox="0 0 30 30" width={22 * scale} height={22 * scale} style={style}>
          <path d="M15 4 C24 10 24 24 15 26 C6 24 6 10 15 4 Z" fill="#3D2115" stroke="#25120A" strokeWidth="0.8" />
        </svg>
      );

    case 'chocolate_shavings':
      return (
        <svg viewBox="0 0 40 25" width={30 * scale} height={18 * scale} style={style}>
          <path d="M4 14 Q20 2 36 12 Q20 22 4 14 Z" fill="#4B281B" stroke="#2E160D" strokeWidth="0.8" />
        </svg>
      );

    case 'sprinkles':
      return (
        <svg viewBox="0 0 30 30" width={24 * scale} height={24 * scale} style={style}>
          <rect x="4" y="6" width="9" height="3" rx="1.5" fill="#F72585" transform="rotate(25 4 6)" />
          <rect x="18" y="10" width="9" height="3" rx="1.5" fill="#4CC9F0" transform="rotate(-35 18 10)" />
          <rect x="10" y="20" width="9" height="3" rx="1.5" fill="#FFD166" transform="rotate(45 10 20)" />
        </svg>
      );

    case 'macarons':
      return (
        <svg viewBox="0 0 45 35" width={34 * scale} height={26 * scale} style={style}>
          <ellipse cx="22" cy="10" rx="18" ry="7" fill="#F4A261" />
          <rect x="6" y="10" width="32" height="6" fill="#E76F51" rx="2" />
          <ellipse cx="22" cy="18" rx="18" ry="7" fill="#F4A261" />
        </svg>
      );

    case 'candles':
      return (
        <svg viewBox="0 0 24 60" width={18 * scale} height={45 * scale} style={style}>
          <rect x="8" y="18" width="8" height="38" rx="2" fill="#FFD166" stroke="#E5B23A" strokeWidth="0.6" />
          <line x1="12" y1="18" x2="12" y2="12" stroke="#333333" strokeWidth="1.2" />
          <path d="M12 2 Q17 8 12 13 Q7 8 12 2 Z" fill="#FF5722" className="candle-flame" />
          <circle cx="12" cy="9" r="2.5" fill="#FFF176" />
        </svg>
      );

    case 'edible_flowers':
      return (
        <svg viewBox="0 0 35 35" width={26 * scale} height={26 * scale} style={style}>
          <circle cx="17" cy="10" r="7" fill="#9D4EDD" />
          <circle cx="10" cy="20" r="7" fill="#C77DFF" />
          <circle cx="24" cy="20" r="7" fill="#C77DFF" />
          <circle cx="17" cy="17" r="3" fill="#FFD166" />
        </svg>
      );

    case 'oreo_pieces':
      return (
        <svg viewBox="0 0 35 35" width={26 * scale} height={26 * scale} style={style}>
          <circle cx="17" cy="17" r="13" fill="#1C1B1B" />
          <circle cx="17" cy="17" r="9" fill="#FFFFFF" />
          <circle cx="17" cy="17" r="7" fill="#1C1B1B" />
        </svg>
      );

    case 'decorative_pearls':
    default:
      return (
        <svg viewBox="0 0 24 24" width={18 * scale} height={18 * scale} style={style}>
          <circle cx="12" cy="12" r="8" fill="#F0ECE1" stroke="#D1C7B7" strokeWidth="0.8" />
          <circle cx="9" cy="9" r="2.5" fill="#FFFFFF" />
        </svg>
      );
  }
};

// 1. Layered Cake Scene Renderer with Pedestal Stand and Glass Dome
export const LayeredCakeScene = ({
  styleId = 'round',
  spongeId = 'chocolate',
  creamId = 'vanilla_buttercream',
  toppings = ['strawberries', 'candles'],
  cakeMessage = { text: 'Happy Birthday!', font: 'Caveat', color: '#8A1C24', curved: true },
  candleCount = 3,
  candlesLit = true,
  onBlowCandles,
  glassDome = false,
  onToggleGlassDome,
  scale = 1,
  className = '',
}) => {
  const sponge = SPONGES_CONFIG.find(s => s.id === spongeId) || SPONGES_CONFIG[0];
  const cream = CREAMS_CONFIG.find(c => c.id === creamId) || CREAMS_CONFIG[1];
  const isHeart = styleId === 'heart';
  const isTiered = styleId === 'tiered';

  return (
    <div
      className={`layered-cake-scene ${className}`}
      style={{
        position: 'relative',
        width: `${360 * scale}px`,
        height: `${420 * scale}px`,
        margin: '0 auto',
        userSelect: 'none',
      }}
    >
      <svg
        viewBox="0 0 360 420"
        width={360 * scale}
        height={420 * scale}
        style={{ display: 'block', overflow: 'visible' }}
      >
        <defs>
          <filter id="cakeDropShad" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#2C1A14" floodOpacity="0.22" />
          </filter>
          <filter id="glassReflect" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#607D8B" floodOpacity="0.18" />
          </filter>
          <radialGradient id="cakePlateGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="85%" stopColor="#F4EDE4" />
            <stop offset="100%" stopColor="#D5C5B0" />
          </radialGradient>
          <linearGradient id="pedestalStemGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#DFD2BE" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#D0BEA5" />
          </linearGradient>
          <linearGradient id="goldRimGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C59B27" />
            <stop offset="50%" stopColor="#F9E298" />
            <stop offset="100%" stopColor="#B38618" />
          </linearGradient>
          <linearGradient id="frostingShine" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.08" />
          </linearGradient>
          {/* Curved Text Path for Cake-Top Piping */}
          <path id="cakeTextCurve" d="M 105 162 Q 180 195 255 162" fill="none" />
          <path id="cakeTextStraight" d="M 90 165 L 270 165" fill="none" />
        </defs>

        {/* 1. SCULPTED PEDESTAL CAKE STAND (Stem & Flared Foot) */}
        <g id="cake-pedestal-stand" filter="url(#cakeDropShad)">
          {/* Flared Pedestal Foot Base */}
          <ellipse cx="180" cy="385" rx="88" ry="18" fill="url(#pedestalStemGrad)" />
          <ellipse cx="180" cy="382" rx="84" ry="14" fill="#F8F4EE" stroke="url(#goldRimGrad)" strokeWidth="2" />
          {/* Sculpted Baluster Stem */}
          <path
            d="M 166 310 C 166 335 158 350 160 380 L 200 380 C 202 350 194 335 194 310 Z"
            fill="url(#pedestalStemGrad)"
          />
          {/* Stem decorative collar ring */}
          <ellipse cx="180" cy="345" rx="20" ry="6" fill="url(#goldRimGrad)" />

          {/* Wide Porcelain Stand Plate with Gold Beveled Rim */}
          <ellipse cx="180" cy="315" rx="156" ry="32" fill="url(#goldRimGrad)" />
          <ellipse cx="180" cy="312" rx="152" ry="29" fill="url(#cakePlateGrad)" />
          <ellipse cx="180" cy="308" rx="142" ry="25" fill="#FAF6F0" stroke="#DFD5C6" strokeWidth="1" />
        </g>

        {/* 2. BOTTOM / MAIN CAKE TIER */}
        <g id="main-cake-tier" filter="url(#cakeDropShad)">
          {!isHeart ? (
            <>
              {/* Lower Sponge body & Side Frosting Coat */}
              <path
                d="M 70 180 C 70 225 120 280 180 280 C 240 280 290 225 290 180 L 290 265 C 290 295 240 315 180 315 C 120 315 70 295 70 265 Z"
                fill={cream.color}
              />
              <path
                d="M 70 180 C 70 225 120 280 180 280 C 240 280 290 225 290 180 L 290 265 C 290 295 240 315 180 315 C 120 315 70 295 70 265 Z"
                fill="url(#frostingShine)"
              />
              {/* Sponge cutaway texture hint */}
              <line x1="76" y1="230" x2="284" y2="230" stroke={sponge.crumb || '#8D5B4C'} strokeWidth="2.5" opacity="0.35" strokeDasharray="5,4" />
              
              {/* Flat Top Surface of Round Cake */}
              <ellipse cx="180" cy="180" rx="110" ry="46" fill={cream.color} stroke="#DFD4C2" strokeWidth="1" />
              {/* Cream Piping / Scalloped Borders */}
              <path
                d="M 70 180 Q 85 198 100 180 Q 120 205 140 180 Q 160 195 180 180 Q 200 205 220 180 Q 240 195 260 180 Q 275 200 290 180"
                fill="none"
                stroke={cream.color}
                strokeWidth="10"
                strokeLinecap="round"
              />
            </>
          ) : (
            // Heart Shaped Cake
            <>
              <path
                d="M 180 290 C 120 240 60 200 80 145 C 95 105 145 115 180 155 C 215 115 265 105 280 145 C 300 200 240 240 180 290 Z"
                fill={cream.color}
                transform="translate(0, 20)"
              />
              <path
                d="M 180 260 C 120 210 70 175 90 130 C 105 95 150 105 180 140 C 210 105 255 95 270 130 C 290 175 240 210 180 260 Z"
                fill={cream.color}
                stroke="#E2D6C5"
                strokeWidth="2"
              />
            </>
          )}

          {/* SECOND TIER (if Tiered style selected) */}
          {isTiered && (
            <g id="upper-tier" transform="translate(0, -60)">
              <path
                d="M 105 160 C 105 195 140 225 180 225 C 220 225 255 195 255 160 L 255 205 C 255 225 220 240 180 240 C 140 240 105 225 105 205 Z"
                fill={cream.color}
              />
              <ellipse cx="180" cy="160" rx="75" ry="30" fill={cream.color} stroke="#DFD4C2" strokeWidth="1" />
            </g>
          )}

          {/* CAKE TOP PIPED ICING MESSAGE */}
          {cakeMessage?.text && (
            <text
              fontFamily={cakeMessage.font || 'Caveat, cursive'}
              fontSize="22"
              fontWeight="700"
              fill={cakeMessage.color || '#8A1C24'}
              filter="drop-shadow(0 2px 2px rgba(0,0,0,0.18))"
            >
              <textPath
                href={cakeMessage.curved ? '#cakeTextCurve' : '#cakeTextStraight'}
                startOffset="50%"
                textAnchor="middle"
              >
                {cakeMessage.text}
              </textPath>
            </text>
          )}
        </g>

        {/* 3. TOPPINGS RENDERED ON TOP ZONES */}
        <g id="cake-toppings">
          {toppings.map((topId, idx) => {
            const angle = (idx / Math.max(toppings.length, 1)) * Math.PI * 2;
            const rx = isHeart ? 60 : 75;
            const ry = isHeart ? 26 : 30;
            const x = 180 + Math.cos(angle) * rx;
            const y = 168 + Math.sin(angle) * ry;

            return (
              <g key={idx} transform={`translate(${x - 14}, ${y - 16})`}>
                <ToppingVector id={topId} scale={0.9} />
              </g>
            );
          })}
        </g>

        {/* 4. CANDLES ON CAKE CENTER */}
        <g id="cake-candles">
          {[...Array(candleCount)].map((_, i) => {
            const spacing = candleCount === 1 ? 0 : (i - (candleCount - 1) / 2) * 22;
            const candleX = 180 + spacing;
            const candleY = 135;

            return (
              <g
                key={i}
                transform={`translate(${candleX - 12}, ${candleY - 45})`}
                onClick={onBlowCandles}
                style={{ cursor: 'pointer' }}
                title="Tap to make a wish & blow out the candles!"
              >
                <rect x="8" y="16" width="7" height="30" rx="2" fill="#FFD166" stroke="#E5B23A" strokeWidth="0.8" />
                <line x1="11.5" y1="16" x2="11.5" y2="10" stroke="#333" strokeWidth="1" />
                {candlesLit ? (
                  <g className="candle-flame-flicker">
                    <circle cx="11.5" cy="6" r="10" fill="#FFB703" opacity="0.3" filter="blur(3px)" />
                    <path d="M 11.5 0 Q 15 5 11.5 10 Q 8 5 11.5 0 Z" fill="#FF5400" />
                    <circle cx="11.5" cy="7" r="2" fill="#FFFBEA" />
                  </g>
                ) : (
                  <path d="M 11 10 Q 7 6 12 2" stroke="#999999" strokeWidth="1.2" fill="none" opacity="0.6" strokeDasharray="2,2" />
                )}
              </g>
            );
          })}
        </g>

        {/* 5. OPTIONAL GLASS DOME CLOCHE TOGGLE */}
        {glassDome && (
          <g id="glass-dome-cloche" filter="url(#glassReflect)" style={{ pointerEvents: 'none' }}>
            {/* Glass Cloche Bell Body */}
            <path
              d="M 64 305 C 64 135 95 65 180 65 C 265 65 296 135 296 305 Z"
              fill="rgba(235, 246, 255, 0.22)"
              stroke="rgba(255, 255, 255, 0.75)"
              strokeWidth="2.5"
            />
            {/* Subtle Glass Tint Gradient Wash */}
            <path
              d="M 68 300 C 68 140 98 72 180 72 C 262 72 292 140 292 300 Z"
              fill="rgba(200, 230, 250, 0.08)"
            />
            {/* Primary Curved Reflection Highlight */}
            <path
              d="M 90 280 C 85 155 110 95 155 78"
              fill="none"
              stroke="rgba(255, 255, 255, 0.85)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Secondary Highlight */}
            <path
              d="M 102 270 C 98 175 118 120 148 98"
              fill="none"
              stroke="rgba(255, 255, 255, 0.45)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Right Rim Subtle Edge Reflection */}
            <path
              d="M 285 280 C 290 190 270 120 235 85"
              fill="none"
              stroke="rgba(255, 255, 255, 0.4)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Glass Handle Knob at top */}
            <circle cx="180" cy="52" r="11" fill="rgba(255, 255, 255, 0.7)" stroke="rgba(255, 255, 255, 0.95)" strokeWidth="2" />
            <circle cx="177" cy="49" r="3.5" fill="#FFFFFF" />
          </g>
        )}
      </svg>

      {/* Interactive Controls Underneath (Blow Candles & Toggle Glass Dome) */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '-10px', flexWrap: 'wrap' }}>
        {candleCount > 0 && (
          <button
            type="button"
            onClick={onBlowCandles}
            className="blow-candles-btn"
            style={{
              background: candlesLit ? 'rgba(255, 235, 204, 0.95)' : '#EBF1EA',
              border: '1px solid ' + (candlesLit ? '#F4A261' : '#96A896'),
              color: candlesLit ? '#A04000' : '#4A5B4C',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
            }}
          >
            {candlesLit ? '💨 Blow Out Candles' : '✨ Wish Granted!'}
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
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
            }}
          >
            {glassDome ? '🔔 Lift Glass Dome' : '🔔 Add Glass Dome Cloche'}
          </button>
        )}
      </div>
    </div>
  );
};

// 2. Layered Cupcake Tiered Stand Renderer (Pedestal for 1, 2-Tier for 3/6, 3-Tier for 12. NO BOXES)
export const LayeredCupcakeScene = ({
  boxSize = 6, // 1, 3, 6, 12
  standSize,
  cupcakes = [],
  selectedIndex = 0,
  onSelectCupcake,
  scale = 1,
  className = '',
}) => {
  const effectiveSize = standSize || boxSize || 6;
  const count = effectiveSize;

  // Stand tier layout distribution
  // 1: single pedestal (1)
  // 3: 2-tier (top: 1, base: 2)
  // 6: 2-tier (top: 2, base: 4)
  // 12: 3-tier (top: 2, mid: 4, base: 6)
  const isSingle = count === 1;
  const isTrio = count === 3;
  const isSix = count === 6;
  const isTwelve = count === 12;

  return (
    <div
      className={`tiered-cupcake-stand-scene ${className}`}
      style={{
        width: '100%',
        maxWidth: `${440 * scale}px`,
        margin: '0 auto',
        padding: '16px 12px',
        userSelect: 'none',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '8px' }}>
        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1px', fontWeight: 700 }}>
          {isSingle
            ? 'Single Pedestal Cake Stand'
            : isTrio
            ? 'Trio 2-Tier Cupcake Pedestal'
            : isSix
            ? 'Grand 2-Tier Cupcake Stand'
            : 'Royal 3-Tier High-Tea Stand (12 Cupcakes)'}
        </span>
      </div>

      <svg
        viewBox="0 0 380 430"
        width={380 * scale}
        height={430 * scale}
        style={{ display: 'block', margin: '0 auto', overflow: 'visible' }}
      >
        <defs>
          <filter id="standShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#261710" floodOpacity="0.22" />
          </filter>
          <linearGradient id="brassSpindle" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C59B27" />
            <stop offset="50%" stopColor="#FDEAA8" />
            <stop offset="100%" stopColor="#9E7616" />
          </linearGradient>
          <radialGradient id="porcelainTierGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="85%" stopColor="#F5ECE2" />
            <stop offset="100%" stopColor="#E2D4C2" />
          </radialGradient>
        </defs>

        {/* 1. CENTRAL BRASS SPINDLE & LIFTING RING (For tiered stands) */}
        {!isSingle && (
          <g id="stand-center-spindle">
            {/* Top Loop Handle */}
            <circle cx="190" cy="24" r="14" fill="none" stroke="url(#brassSpindle)" strokeWidth="4.5" />
            <circle cx="190" cy="24" r="10" fill="none" stroke="#FFFFFF" opacity="0.4" strokeWidth="1" />
            {/* Brass Shaft */}
            <rect x="186" y="38" width="8" height="360" rx="3" fill="url(#brassSpindle)" />
            {/* Finials at tier joints */}
            <ellipse cx="190" cy="120" rx="10" ry="4" fill="url(#brassSpindle)" />
            <ellipse cx="190" cy="230" rx="12" ry="5" fill="url(#brassSpindle)" />
          </g>
        )}

        {/* 2. BASE PEDESTAL FOOT */}
        <g id="stand-base-foot" filter="url(#standShadow)">
          <ellipse cx="190" cy="405" rx="80" ry="16" fill="url(#porcelainTierGrad)" />
          <ellipse cx="190" cy="402" rx="76" ry="12" fill="#FBF8F2" stroke="url(#brassSpindle)" strokeWidth="2" />
          <path d="M 176 350 C 176 370 166 385 168 402 L 212 402 C 214 385 204 370 204 350 Z" fill="url(#porcelainTierGrad)" />
        </g>

        {/* 3. TIER PLATES */}
        {/* BOTTOM TIER PLATE */}
        <g id="tier-bottom-plate" filter="url(#standShadow)">
          <ellipse cx="190" cy="350" rx={isSingle ? 120 : 165} ry="26" fill="url(#brassSpindle)" />
          <ellipse cx="190" cy="347" rx={isSingle ? 116 : 161} ry="23" fill="url(#porcelainTierGrad)" />
          <ellipse cx="190" cy="344" rx={isSingle ? 106 : 150} ry="19" fill="#FAF6EE" stroke="#E6DAC8" strokeWidth="1" />
        </g>

        {/* MIDDLE TIER PLATE (For 12 count only) */}
        {isTwelve && (
          <g id="tier-mid-plate" filter="url(#standShadow)">
            <ellipse cx="190" cy="235" rx="125" ry="20" fill="url(#brassSpindle)" />
            <ellipse cx="190" cy="233" rx="121" ry="17" fill="url(#porcelainTierGrad)" />
            <ellipse cx="190" cy="230" rx="112" ry="14" fill="#FAF6EE" stroke="#E6DAC8" strokeWidth="1" />
          </g>
        )}

        {/* TOP TIER PLATE (For 3, 6, and 12 count) */}
        {!isSingle && (
          <g id="tier-top-plate" filter="url(#standShadow)">
            <ellipse cx="190" cy="isTwelve ? 125 : 170" rx={isTwelve ? 85 : 105} ry="16" fill="url(#brassSpindle)" />
            <ellipse cx="190" cy="isTwelve ? 123 : 168" rx={isTwelve ? 81 : 101} ry="14" fill="url(#porcelainTierGrad)" />
            <ellipse cx="190" cy="isTwelve ? 120 : 165" rx={isTwelve ? 74 : 92} ry="11" fill="#FAF6EE" stroke="#E6DAC8" strokeWidth="1" />
          </g>
        )}
      </svg>

      {/* 4. OVERLAID INDIVIDUALLY CLICKABLE CUPCAKES ON TIERS */}
      <div
        style={{
          position: 'relative',
          marginTop: '-395px',
          height: `${385 * scale}px`,
          pointerEvents: 'none',
        }}
      >
        {/* Tier Layout Slots based on count */}
        {(() => {
          let slots = [];
          if (isSingle) {
            // 1 cupcake centered on single plate
            slots = [{ x: 50, y: 70, scale: 1.15 }];
          } else if (isTrio) {
            // Top: 1, Base: 2
            slots = [
              { x: 50, y: 30, scale: 0.95 },   // Top tier
              { x: 32, y: 68, scale: 1.0 },    // Base left
              { x: 68, y: 68, scale: 1.0 },    // Base right
            ];
          } else if (isSix) {
            // Top: 2, Base: 4
            slots = [
              { x: 38, y: 30, scale: 0.88 },   // Top left
              { x: 62, y: 30, scale: 0.88 },   // Top right
              { x: 20, y: 68, scale: 0.95 },   // Base far left
              { x: 40, y: 70, scale: 0.95 },   // Base mid left
              { x: 60, y: 70, scale: 0.95 },   // Base mid right
              { x: 80, y: 68, scale: 0.95 },   // Base far right
            ];
          } else {
            // 12 Royal Stand (Top: 2, Mid: 4, Base: 6)
            slots = [
              { x: 40, y: 19, scale: 0.72 }, { x: 60, y: 19, scale: 0.72 }, // Top
              { x: 26, y: 44, scale: 0.80 }, { x: 42, y: 45, scale: 0.80 }, { x: 58, y: 45, scale: 0.80 }, { x: 74, y: 44, scale: 0.80 }, // Mid
              { x: 16, y: 70, scale: 0.85 }, { x: 30, y: 71, scale: 0.85 }, { x: 43, y: 72, scale: 0.85 }, { x: 57, y: 72, scale: 0.85 }, { x: 70, y: 71, scale: 0.85 }, { x: 84, y: 70, scale: 0.85 }, // Base
            ];
          }

          return slots.slice(0, count).map((slot, idx) => {
            const cupcake = cupcakes[idx] || {};
            const isSelected = selectedIndex === idx;
            const cream = CREAMS_CONFIG.find(c => c.id === cupcake?.frostingId) || CREAMS_CONFIG[1];
            const sponge = SPONGES_CONFIG.find(s => s.id === cupcake?.spongeId) || SPONGES_CONFIG[0];

            return (
              <div
                key={idx}
                onClick={() => onSelectCupcake && onSelectCupcake(idx)}
                style={{
                  position: 'absolute',
                  left: `${slot.x}%`,
                  top: `${slot.y}%`,
                  transform: `translate(-50%, -50%) scale(${slot.scale * scale})`,
                  cursor: 'pointer',
                  pointerEvents: 'auto',
                  transition: 'transform 0.2s ease, filter 0.2s ease',
                  filter: isSelected
                    ? 'drop-shadow(0 0 12px rgba(212,140,154,0.9)) drop-shadow(0 6px 8px rgba(0,0,0,0.2))'
                    : 'drop-shadow(0 4px 6px rgba(0,0,0,0.14))',
                  zIndex: 20 + Math.round(slot.y),
                }}
                title={`Cupcake #${idx + 1} (Tap to customize)`}
              >
                {/* Selection ring pill */}
                {isSelected && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '-10px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      background: '#561D2B',
                      color: '#FAF7F2',
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: '10px',
                      whiteSpace: 'nowrap',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                    }}
                  >
                    #{idx + 1} Editing
                  </div>
                )}

                {/* Watercolour Cupcake SVG */}
                <svg viewBox="0 0 100 120" width={78} height={94}>
                  <defs>
                    <linearGradient id={`cupWash-${idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#000000" stopOpacity="0.12" />
                    </linearGradient>
                  </defs>

                  {/* Pleated Fluted Liner */}
                  <polygon points="25,65 75,65 65,110 35,110" fill={cupcake?.linerColor || '#9C7A5B'} />
                  <polygon points="25,65 75,65 65,110 35,110" fill={`url(#cupWash-${idx})`} />
                  {[30, 40, 50, 60, 70].map((px, i) => (
                    <line
                      key={i}
                      x1={px}
                      y1="65"
                      x2={35 + (px - 25) * 0.6}
                      y2="110"
                      stroke="rgba(0,0,0,0.2)"
                      strokeWidth="1.2"
                    />
                  ))}

                  {/* Baked Sponge Crumb Rise */}
                  <ellipse cx="50" cy="65" rx="27" ry="10" fill={sponge.crumb || '#8E5A3C'} />

                  {/* Watercolour Swirl Frosting */}
                  <path
                    d="M 24 62 C 20 40 40 28 50 18 C 60 28 80 40 76 62 C 72 70 28 70 24 62 Z"
                    fill={cream.color}
                    stroke="#E8DCB8"
                    strokeWidth="0.8"
                  />
                  <ellipse cx="50" cy="52" rx="22" ry="7" fill={cream.color} />
                  <ellipse cx="50" cy="38" rx="16" ry="6" fill={cream.color} />
                  <path d="M 46 26 Q 50 14 54 26 Z" fill={cream.color} />

                  {/* Topping on Cupcake */}
                  {cupcake?.toppingId && (
                    <g transform="translate(38, 6)">
                      <ToppingVector id={cupcake.toppingId} scale={0.7} />
                    </g>
                  )}
                </svg>
              </div>
            );
          });
        })()}
      </div>
    </div>
  );
};
