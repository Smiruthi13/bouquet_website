import React, { useState } from 'react';
import { SPONGES_CONFIG, CREAMS_CONFIG, TOPPINGS_CONFIG, CAKE_STYLES } from '../../config/dessert.config';

// Topping Vector Components
export const ToppingVector = ({ id, scale = 1, style = {} }) => {
  switch (id) {
    case 'strawberries':
      return (
        <svg viewBox="0 0 40 45" width={32 * scale} height={36 * scale} style={style}>
          <path d="M20 8 C32 8 36 24 20 42 C4 24 8 8 20 8 Z" fill="#E62E3A" stroke="#B0121D" strokeWidth="0.8" />
          {/* Strawberry seeds */}
          <circle cx="16" cy="18" r="1" fill="#FFE27A" />
          <circle cx="24" cy="18" r="1" fill="#FFE27A" />
          <circle cx="20" cy="26" r="1" fill="#FFE27A" />
          <circle cx="15" cy="30" r="0.8" fill="#FFE27A" />
          <circle cx="25" cy="30" r="0.8" fill="#FFE27A" />
          {/* Green Calyx */}
          <path d="M12 8 Q20 3 28 8 Q24 13 20 10 Q16 13 12 8 Z" fill="#388E3C" />
        </svg>
      );

    case 'cherries':
      return (
        <svg viewBox="0 0 35 45" width={28 * scale} height={36 * scale} style={style}>
          <path d="M16 18 Q20 4 28 2" stroke="#4E7044" strokeWidth="1.8" fill="none" />
          <circle cx="15" cy="28" r="12" fill="#880E1E" stroke="#5E000A" strokeWidth="0.8" />
          <ellipse cx="11" cy="23" rx="3.5" ry="2" fill="#FFFFFF" opacity="0.4" transform="rotate(-30 11 23)" />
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
          {/* Wax Pillar */}
          <rect x="8" y="18" width="8" height="38" rx="2" fill="#FFD166" stroke="#E5B23A" strokeWidth="0.6" />
          <line x1="12" y1="18" x2="12" y2="12" stroke="#333333" strokeWidth="1.2" />
          {/* Flame */}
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

// 1. Layered Cake Scene Renderer
export const LayeredCakeScene = ({
  styleId = 'round',
  spongeId = 'chocolate',
  creamId = 'vanilla_buttercream',
  toppings = ['strawberries', 'candles'],
  cakeMessage = { text: 'Happy Birthday!', font: 'Caveat', color: '#8A1C24', curved: true },
  candleCount = 3,
  candlesLit = true,
  onBlowCandles,
  scale = 1,
  className = '',
}) => {
  const sponge = SPONGES_CONFIG.find(s => s.id === spongeId) || SPONGES_CONFIG[0];
  const cream = CREAMS_CONFIG.find(c => c.id === creamId) || CREAMS_CONFIG[1];
  const isHeart = styleId === 'heart';
  const isBento = styleId === 'bento';
  const isTiered = styleId === 'tiered';

  return (
    <div
      className={`layered-cake-scene ${className}`}
      style={{
        position: 'relative',
        width: `${340 * scale}px`,
        height: `${380 * scale}px`,
        margin: '0 auto',
        userSelect: 'none',
      }}
    >
      <svg
        viewBox="0 0 340 380"
        width={340 * scale}
        height={380 * scale}
        style={{ display: 'block', overflow: 'visible' }}
      >
        <defs>
          <filter id="cakeDropShad" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#2C1A14" floodOpacity="0.22" />
          </filter>
          <radialGradient id="cakePlateGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="85%" stopColor="#EDE5D8" />
            <stop offset="100%" stopColor="#D8CDBC" />
          </radialGradient>
          <linearGradient id="frostingShine" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.08" />
          </linearGradient>
          {/* Curved Text Path for Cake-Top Piping */}
          <path id="cakeTextCurve" d="M 95 152 Q 170 185 245 152" fill="none" />
          <path id="cakeTextStraight" d="M 80 155 L 260 155" fill="none" />
        </defs>

        {/* Cake Stand / Plate */}
        <ellipse cx="170" cy="315" rx="145" ry="32" fill="url(#cakePlateGrad)" filter="url(#cakeDropShad)" />
        <ellipse cx="170" cy="310" rx="138" ry="26" fill="#FDFBF7" stroke="#E0D5C3" strokeWidth="1" />

        {/* BOTTOM / MAIN CAKE TIER */}
        <g id="main-cake-tier" filter="url(#cakeDropShad)">
          {/* Sponge Cake Base Body (Cylindrical or Heart) */}
          {!isHeart ? (
            <>
              {/* Lower Sponge cross-section & Side Frosting Coat */}
              <path
                d="M 60 170 C 60 215 110 270 170 270 C 230 270 280 215 280 170 L 280 260 C 280 290 230 310 170 310 C 110 310 60 290 60 260 Z"
                fill={cream.color}
              />
              <path
                d="M 60 170 C 60 215 110 270 170 270 C 230 270 280 215 280 170 L 280 260 C 280 290 230 310 170 310 C 110 310 60 290 60 260 Z"
                fill="url(#frostingShine)"
              />
              {/* Sponge cutaway hint on the sides */}
              <line x1="65" y1="225" x2="275" y2="225" stroke={sponge.color} strokeWidth="3" opacity="0.3" strokeDasharray="6,4" />
              
              {/* Flat Top Surface of Round Cake */}
              <ellipse cx="170" cy="170" rx="110" ry="46" fill={cream.color} stroke="#DFD4C2" strokeWidth="1" />
              {/* Cream Drips / Scalloped Borders */}
              <path
                d="M 60 170 Q 75 188 90 170 Q 110 195 130 170 Q 150 185 170 170 Q 190 195 210 170 Q 230 185 250 170 Q 265 190 280 170"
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
                d="M 170 280 C 110 230 50 190 70 135 C 85 95 135 105 170 145 C 205 105 255 95 270 135 C 290 190 230 230 170 280 Z"
                fill={cream.color}
                transform="translate(0, 20)"
              />
              <path
                d="M 170 250 C 110 200 60 165 80 120 C 95 85 140 95 170 130 C 200 95 245 85 260 120 C 280 165 230 200 170 250 Z"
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
                d="M 95 150 C 95 185 130 215 170 215 C 210 215 245 185 245 150 L 245 200 C 245 220 210 235 170 235 C 130 235 95 220 95 200 Z"
                fill={cream.color}
              />
              <ellipse cx="170" cy="150" rx="75" ry="30" fill={cream.color} stroke="#DFD4C2" strokeWidth="1" />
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

        {/* TOPPINGS RENDERED ON TOP ZONES */}
        <g id="cake-toppings">
          {toppings.map((topId, idx) => {
            // Zone positioning
            const angle = (idx / Math.max(toppings.length, 1)) * Math.PI * 2;
            const rx = isHeart ? 60 : 75;
            const ry = isHeart ? 26 : 30;
            const x = 170 + Math.cos(angle) * rx;
            const y = 158 + Math.sin(angle) * ry;

            return (
              <g key={idx} transform={`translate(${x - 14}, ${y - 16})`}>
                <ToppingVector id={topId} scale={0.9} />
              </g>
            );
          })}
        </g>

        {/* CANDLES ON CAKE CENTER */}
        <g id="cake-candles">
          {[...Array(candleCount)].map((_, i) => {
            const spacing = candleCount === 1 ? 0 : (i - (candleCount - 1) / 2) * 22;
            const candleX = 170 + spacing;
            const candleY = 125;

            return (
              <g
                key={i}
                transform={`translate(${candleX - 12}, ${candleY - 45})`}
                onClick={onBlowCandles}
                style={{ cursor: 'pointer' }}
                title="Tap to make a wish & blow out the candles!"
              >
                {/* Pillar */}
                <rect x="8" y="16" width="7" height="30" rx="2" fill="#FFD166" stroke="#E5B23A" strokeWidth="0.8" />
                <line x1="11.5" y1="16" x2="11.5" y2="10" stroke="#333" strokeWidth="1" />
                
                {/* Flame with glow when lit */}
                {candlesLit ? (
                  <g className="candle-flame-flicker">
                    <circle cx="11.5" cy="6" r="10" fill="#FFB703" opacity="0.3" filter="blur(3px)" />
                    <path d="M 11.5 0 Q 15 5 11.5 10 Q 8 5 11.5 0 Z" fill="#FF5400" />
                    <circle cx="11.5" cy="7" r="2" fill="#FFFBEA" />
                  </g>
                ) : (
                  /* Little smoke wisp after blowing out */
                  <path d="M 11 10 Q 7 6 12 2" stroke="#999999" strokeWidth="1.2" fill="none" opacity="0.6" strokeDasharray="2,2" />
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {/* Interactive Blow Out Banner if candles present */}
      {candleCount > 0 && (
        <div style={{ textAlign: 'center', marginTop: '-15px' }}>
          <button
            type="button"
            onClick={onBlowCandles}
            className="blow-candles-btn"
            style={{
              background: candlesLit ? 'rgba(255, 235, 204, 0.9)' : '#EBF1EA',
              border: '1px solid ' + (candlesLit ? '#F4A261' : '#96A896'),
              color: candlesLit ? '#A04000' : '#4A5B4C',
              padding: '6px 16px',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
            }}
          >
            {candlesLit ? '💨 Tap to Blow Out Candles & Make a Wish!' : '✨ Wish Granted! (Candles Blown Out)'}
          </button>
        </div>
      )}
    </div>
  );
};

// 2. Layered Cupcake & Cupcake Box Renderer
export const LayeredCupcakeScene = ({
  boxSize = 4, // 1, 2, 4, 6, 12
  cupcakes = [], // array of individual cupcake configurations
  selectedIndex = 0,
  onSelectCupcake,
  scale = 1,
  className = '',
}) => {
  return (
    <div
      className={`cupcake-studio-scene ${className}`}
      style={{
        width: '100%',
        maxWidth: `${420 * scale}px`,
        margin: '0 auto',
        padding: '16px',
        background: '#FAF5EE',
        borderRadius: '24px',
        border: '2px solid #EBE0D0',
        boxShadow: '0 12px 30px rgba(0,0,0,0.06)',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '12px' }}>
        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#9B9192', letterSpacing: '1px' }}>
          {boxSize === 1 ? 'Single Artisanal Cupcake' : `Artisanal Cupcake Box of ${boxSize}`}
        </span>
      </div>

      {/* Grid of Cupcakes in Box */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: boxSize === 1 ? '1fr' : boxSize <= 4 ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)',
          gap: '14px',
          justifyItems: 'center',
        }}
      >
        {cupcakes.slice(0, boxSize).map((cupcake, idx) => {
          const isSelected = selectedIndex === idx;
          const cream = CREAMS_CONFIG.find(c => c.id === cupcake?.frostingId) || CREAMS_CONFIG[1];
          const sponge = SPONGES_CONFIG.find(s => s.id === cupcake?.spongeId) || SPONGES_CONFIG[0];

          return (
            <div
              key={idx}
              onClick={() => onSelectCupcake && onSelectCupcake(idx)}
              style={{
                position: 'relative',
                cursor: 'pointer',
                padding: '10px',
                borderRadius: '16px',
                background: isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.6)',
                border: isSelected ? '2px solid #D48C9A' : '1px solid #E6D8C8',
                boxShadow: isSelected ? '0 8px 20px rgba(212,140,154,0.25)' : 'none',
                transition: 'all 0.25s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <svg viewBox="0 0 100 120" width={90 * scale} height={108 * scale}>
                {/* Pleated Fluted Liner */}
                <polygon points="25,65 75,65 65,110 35,110" fill={cupcake?.linerColor || '#9C7A5B'} />
                {/* Liner Pleats */}
                {[30, 40, 50, 60, 70].map((px, i) => (
                  <line
                    key={i}
                    x1={px}
                    y1="65"
                    x2={35 + (px - 25) * 0.6}
                    y2="110"
                    stroke="rgba(0,0,0,0.18)"
                    strokeWidth="1.2"
                  />
                ))}

                {/* Baked Sponge Top Rise */}
                <ellipse cx="50" cy="65" rx="27" ry="10" fill={sponge.crumb} />

                {/* Frosting Swirl (Swirl / Rosette / Star) */}
                <path
                  d="M 24 62 C 20 40 40 28 50 18 C 60 28 80 40 76 62 C 72 70 28 70 24 62 Z"
                  fill={cream.color}
                  stroke="#E8DCB8"
                  strokeWidth="0.8"
                />
                <ellipse cx="50" cy="52" rx="22" ry="7" fill={cream.color} />
                <ellipse cx="50" cy="38" rx="16" ry="6" fill={cream.color} />
                {/* Spiral Peak */}
                <path d="M 46 26 Q 50 14 54 26 Z" fill={cream.color} />

                {/* Topping on Cupcake */}
                {cupcake?.toppingId && (
                  <g transform="translate(38, 6)">
                    <ToppingVector id={cupcake.toppingId} scale={0.7} />
                  </g>
                )}
              </svg>

              <span style={{ fontSize: '0.7rem', color: '#6B6162', fontWeight: 600, marginTop: '4px' }}>
                #{idx + 1}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
