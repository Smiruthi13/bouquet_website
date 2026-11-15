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
    styleId = 'birthday_hamper',
    boxColor = '#B59271',
    topperText = 'Happy Birthday! 🎂',
    decorations = ['paper_shreds', 'fairy_lights'],
  } = hamperConfig;

  const styleObj = HAMPER_CONFIG.styles.find(s => s.id === styleId) || HAMPER_CONFIG.styles[0];

  return (
    <div
      className={`hamper-composition-scene ${className}`}
      style={{
        position: 'relative',
        width: `${380 * scale}px`,
        height: `${440 * scale}px`,
        margin: '0 auto',
        userSelect: 'none',
      }}
    >
      <svg
        viewBox="0 0 380 440"
        width={380 * scale}
        height={440 * scale}
        style={{ display: 'block', overflow: 'visible' }}
      >
        <defs>
          <filter id="hamperShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#261710" floodOpacity="0.25" />
          </filter>
          <linearGradient id="hamperBoxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Back of Hamper Basket / Gift Chest */}
        <path
          d="M 40 180 L 340 180 L 315 390 L 65 390 Z"
          fill={boxColor}
          filter="url(#hamperShadow)"
        />
        <path
          d="M 40 180 L 340 180 L 315 390 L 65 390 Z"
          fill="url(#hamperBoxGrad)"
        />

        {/* Crinkle Paper Shreds Bedding */}
        {decorations.includes('paper_shreds') && (
          <g id="shreds-layer">
            {[...Array(24)].map((_, i) => (
              <path
                key={i}
                d={`M ${60 + (i % 8) * 32} ${240 + Math.floor(i / 8) * 25} Q ${70 + (i % 8) * 32} ${225 + Math.floor(i / 8) * 25} ${80 + (i % 8) * 32} ${245 + Math.floor(i / 8) * 25}`}
                stroke="#EADBBA"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              />
            ))}
          </g>
        )}

        {/* Fairy Lights Twinkle dots */}
        {decorations.includes('fairy_lights') && (
          <g id="fairy-lights">
            <path d="M 60 210 Q 190 260 320 210" stroke="#E5C378" strokeWidth="1.2" strokeDasharray="3,6" fill="none" />
            {[
              { x: 90, y: 222 },
              { x: 140, y: 236 },
              { x: 190, y: 240 },
              { x: 240, y: 235 },
              { x: 290, y: 220 },
            ].map((pt, i) => (
              <g key={i}>
                <circle cx={pt.x} cy={pt.y} r="8" fill="#FFF275" opacity="0.35" filter="blur(2px)" />
                <circle cx={pt.x} cy={pt.y} r="3" fill="#FFFBEA" />
              </g>
            ))}
          </g>
        )}
      </svg>

      {/* NESTED DESSERT PREVIEW (Cake or Cupcakes nestled in hamper center) */}
      <div
        style={{
          position: 'absolute',
          top: '35px',
          left: '50%',
          transform: 'translateX(-50%) scale(0.72)',
          zIndex: 10,
          pointerEvents: 'none',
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
            scale={1}
          />
        ) : (
          <LayeredCupcakeScene
            boxSize={cupcakeData.boxSize || 4}
            cupcakes={cupcakeData.cupcakes || []}
            scale={0.9}
          />
        )}
      </div>

      {/* Front Lip of Hamper Box & Ribbon Wrap */}
      <svg
        viewBox="0 0 380 440"
        width={380 * scale}
        height={440 * scale}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 20,
        }}
      >
        {/* Front Wall of the Hamper Box */}
        <path
          d="M 50 255 L 330 255 L 315 390 L 65 390 Z"
          fill={boxColor}
          stroke="#422518"
          strokeWidth="0.8"
        />
        {/* Subtle rim highlight */}
        <line x1="50" y1="255" x2="330" y2="255" stroke="#FFFFFF" strokeWidth="2" opacity="0.4" />

        {/* Celebratory Hamper Topper Banner */}
        {topperText && (
          <g id="hamper-topper" transform="translate(190, 80)">
            {/* Wooden Skewer / Stem */}
            <line x1="0" y1="0" x2="0" y2="120" stroke="#C2A684" strokeWidth="3" />
            {/* Topper Badge */}
            <rect x="-85" y="-22" width="170" height="44" rx="22" fill="#FAF5EB" stroke="#CBA258" strokeWidth="2" filter="url(#hamperShadow)" />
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

        {/* Satin Ribbon Band across Hamper Front */}
        <rect x="58" y="310" width="264" height="24" fill="#B8596E" />
        <ellipse cx="190" cy="322" rx="14" ry="12" fill="#8A1C24" />
        <ellipse cx="175" cy="318" rx="10" ry="6" fill="#B8596E" transform="rotate(-20 175 318)" />
        <ellipse cx="205" cy="318" rx="10" ry="6" fill="#B8596E" transform="rotate(20 205 318)" />
      </svg>
    </div>
  );
};
