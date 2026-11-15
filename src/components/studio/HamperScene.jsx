import React from 'react';
import { HAMPER_CONFIG } from '../../config/hamper.config';
import { LayeredCakeScene, LayeredCupcakeScene } from './dessertAssets';

export const HamperScene = ({
  hamperConfig = {},
  dessertType = 'cake', // 'cake' or 'cupcake'
  cakeData = {},
  cupcakeData = {},
  scale = 1,
  className = '',
}) => {
  const {
    styleId = 'pedestal_stand',
    standColor = '#F8F6F0',
    boxColor, // alias
    topperText = 'Happy Birthday! 🎂',
    decorations = ['silk_ribbon', 'fairy_lights', 'floral_garnish'],
  } = hamperConfig;

  const activeColor = standColor || boxColor || '#F8F6F0';
  const hasGlassDome = decorations.includes('glass_dome');
  const hasRibbon = decorations.includes('silk_ribbon');
  const hasFlorals = decorations.includes('floral_garnish');
  const hasFairyLights = decorations.includes('fairy_lights');
  const hasMacarons = decorations.includes('macaron_accents');

  const isTray = styleId === 'marble_gold_tray' || styleId === 'artisan_wood_board';

  return (
    <div
      className={`presentation-stand-scene ${className}`}
      style={{
        position: 'relative',
        width: `${400 * scale}px`,
        height: `${460 * scale}px`,
        margin: '0 auto',
        userSelect: 'none',
      }}
    >
      <svg
        viewBox="0 0 400 460"
        width={400 * scale}
        height={460 * scale}
        style={{ display: 'block', overflow: 'visible' }}
      >
        <defs>
          <filter id="standPresentationShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#261710" floodOpacity="0.2" />
          </filter>
          <linearGradient id="goldBrassTrim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C59B27" />
            <stop offset="50%" stopColor="#FDEAA8" />
            <stop offset="100%" stopColor="#9E7616" />
          </linearGradient>
          <radialGradient id="trayMarbleGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor={activeColor} />
            <stop offset="100%" stopColor="#DFD3C4" />
          </radialGradient>
        </defs>

        {/* 1. SERVING TRAY / PEDESTAL PLATTER BASE (NO BOX) */}
        {isTray ? (
          // Luxury Serving Tray with Brass Handles
          <g id="luxury-serving-tray" filter="url(#standPresentationShadow)">
            {/* Tray Rim with Brushed Gold Lip */}
            <ellipse cx="200" cy="380" rx="180" ry="42" fill="url(#goldBrassTrim)" />
            <ellipse cx="200" cy="376" rx="174" ry="38" fill="url(#trayMarbleGrad)" />
            <ellipse cx="200" cy="372" rx="160" ry="32" fill="#FAF7F2" stroke="#E6DAC8" strokeWidth="1" />
            {/* Brass Side Handles */}
            <path d="M 22 365 C 10 365 8 385 22 385 L 36 385" stroke="url(#goldBrassTrim)" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M 378 365 C 390 365 392 385 378 385 L 364 385" stroke="url(#goldBrassTrim)" strokeWidth="5" fill="none" strokeLinecap="round" />
          </g>
        ) : (
          // Grand Presentation Pedestal Platter
          <g id="presentation-pedestal-platter" filter="url(#standPresentationShadow)">
            {/* Pedestal Foot */}
            <ellipse cx="200" cy="425" rx="90" ry="18" fill="url(#trayMarbleGrad)" />
            <ellipse cx="200" cy="422" rx="86" ry="14" fill="#FAF7F2" stroke="url(#goldBrassTrim)" strokeWidth="2" />
            <path d="M 185 365 C 185 390 176 405 178 422 L 222 422 C 224 405 215 390 215 365 Z" fill="url(#trayMarbleGrad)" />
            {/* Wide Pedestal Table Plate */}
            <ellipse cx="200" cy="365" rx="175" ry="36" fill="url(#goldBrassTrim)" />
            <ellipse cx="200" cy="362" rx="170" ry="32" fill="url(#trayMarbleGrad)" />
            <ellipse cx="200" cy="358" rx="156" ry="26" fill="#FDFBF7" stroke="#DFD5C6" strokeWidth="1.2" />
          </g>
        )}

        {/* 2. SCATTERED FRESH FLOWER PETALS & ROSEMARY GARNISH */}
        {hasFlorals && (
          <g id="floral-accents">
            {[
              { cx: 80, cy: 375, r: 8, fill: '#E05283' },
              { cx: 105, cy: 382, r: 6, fill: '#FFAEC0' },
              { cx: 130, cy: 388, r: 7, fill: '#E05283' },
              { cx: 270, cy: 388, r: 7, fill: '#FFAEC0' },
              { cx: 300, cy: 380, r: 8, fill: '#E05283' },
              { cx: 320, cy: 372, r: 6, fill: '#FFAEC0' },
            ].map((petal, i) => (
              <ellipse key={i} cx={petal.cx} cy={petal.cy} rx={petal.r} ry={petal.r * 0.6} fill={petal.fill} opacity="0.85" transform={`rotate(${i * 25} ${petal.cx} ${petal.cy})`} />
            ))}
            {/* Rosemary sprig */}
            <path d="M 65 370 Q 95 385 115 375" stroke="#3E6B41" strokeWidth="2" fill="none" />
            <path d="M 285 375 Q 315 385 335 370" stroke="#3E6B41" strokeWidth="2" fill="none" />
          </g>
        )}

        {/* 3. PETITE MACARON ACCENTS AROUND BASE */}
        {hasMacarons && (
          <g id="macaron-accents">
            <g transform="translate(68, 355) scale(0.65)">
              <ellipse cx="22" cy="10" rx="18" ry="7" fill="#F4A261" />
              <rect x="6" y="10" width="32" height="6" fill="#E76F51" rx="2" />
              <ellipse cx="22" cy="18" rx="18" ry="7" fill="#F4A261" />
            </g>
            <g transform="translate(305, 355) scale(0.65)">
              <ellipse cx="22" cy="10" rx="18" ry="7" fill="#C8B6E2" />
              <rect x="6" y="10" width="32" height="6" fill="#9D4EDD" rx="2" />
              <ellipse cx="22" cy="18" rx="18" ry="7" fill="#C8B6E2" />
            </g>
          </g>
        )}

        {/* 4. WARM FAIRY LIGHTS AROUND STAND */}
        {hasFairyLights && (
          <g id="fairy-lights">
            <path d="M 60 370 Q 200 405 340 370" stroke="#E5C378" strokeWidth="1.2" strokeDasharray="3,6" fill="none" />
            {[
              { x: 90, y: 378 },
              { x: 145, y: 390 },
              { x: 200, y: 395 },
              { x: 255, y: 390 },
              { x: 310, y: 378 },
            ].map((pt, i) => (
              <g key={i}>
                <circle cx={pt.x} cy={pt.y} r="8" fill="#FFF275" opacity="0.4" filter="blur(2px)" />
                <circle cx={pt.x} cy={pt.y} r="3" fill="#FFFBEA" />
              </g>
            ))}
          </g>
        )}
      </svg>

      {/* 5. DESSERT SITTING PROUDLY ON STAND (Cake or Tiered Cupcake Stand) */}
      <div
        style={{
          position: 'absolute',
          top: dessertType === 'cake' ? '10px' : '-20px',
          left: '50%',
          transform: 'translateX(-50%) scale(0.88)',
          zIndex: 10,
        }}
      >
        {dessertType === 'cake' ? (
          <LayeredCakeScene
            styleId={cakeData.styleId}
            spongeId={cakeData.spongeId}
            creamId={cakeData.creamId}
            toppings={cakeData.toppings}
            cakeMessage={cakeData.cakeMessage}
            candleCount={cakeData.candleCount}
            candlesLit={cakeData.candlesLit}
            glassDome={hasGlassDome}
            scale={1}
          />
        ) : (
          <LayeredCupcakeScene
            standSize={cupcakeData.standSize || cupcakeData.boxSize || 6}
            boxSize={cupcakeData.standSize || cupcakeData.boxSize || 6}
            cupcakes={cupcakeData.cupcakes || []}
            scale={0.9}
          />
        )}
      </div>

      {/* 6. FRONT SILK RIBBON & PORCELAIN TOPPER / GIFT TAG */}
      <svg
        viewBox="0 0 400 460"
        width={400 * scale}
        height={460 * scale}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 20,
        }}
      >
        {/* Celebratory Inscribed Gift Tag / Topper */}
        {topperText && (
          <g id="stand-topper" transform="translate(200, 48)">
            <line x1="0" y1="0" x2="0" y2="70" stroke="#D0BEA5" strokeWidth="2.5" />
            <rect x="-90" y="-18" width="180" height="38" rx="19" fill="#FAF5EE" stroke="url(#goldBrassTrim)" strokeWidth="1.8" filter="url(#standPresentationShadow)" />
            <text
              x="0"
              y="6"
              textAnchor="middle"
              fontFamily="DM Serif Display, serif"
              fontSize="14"
              fontWeight="600"
              fill="#561D2B"
            >
              {topperText}
            </text>
          </g>
        )}

        {/* Hand-Dyed Silk Ribbon Bow across the front rim */}
        {hasRibbon && (
          <g id="silk-ribbon-bow" transform="translate(200, 395)">
            {/* Draped tails */}
            <path d="M -10 4 Q -35 25 -50 38" stroke="#B8596E" strokeWidth="7" fill="none" strokeLinecap="round" />
            <path d="M 10 4 Q 35 25 50 38" stroke="#B8596E" strokeWidth="7" fill="none" strokeLinecap="round" />
            {/* Bow loops */}
            <ellipse cx="-16" cy="-2" rx="14" ry="8" fill="#D48C9A" stroke="#8A1C24" strokeWidth="0.8" transform="rotate(-15 -16 -2)" />
            <ellipse cx="16" cy="-2" rx="14" ry="8" fill="#D48C9A" stroke="#8A1C24" strokeWidth="0.8" transform="rotate(15 16 -2)" />
            {/* Center knot */}
            <circle cx="0" cy="0" r="7" fill="#8A1C24" />
          </g>
        )}
      </svg>
    </div>
  );
};
