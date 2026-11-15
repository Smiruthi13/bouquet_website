import React from 'react';

// High-fidelity botanical vector SVG components for the 12 flowers
export const FlowerVector = ({ id, color, scale = 1, className = '', style = {} }) => {
  switch (id) {
    case 'rose':
      return (
        <svg viewBox="0 0 100 120" width={70 * scale} height={84 * scale} className={className} style={style}>
          <defs>
            <radialGradient id="roseGrad" cx="45%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#FFF0F4" />
              <stop offset="40%" stopColor={color || '#E05283'} />
              <stop offset="85%" stopColor="#8A1838" />
              <stop offset="100%" stopColor="#560C20" />
            </radialGradient>
            <filter id="roseShad" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="1" dy="3" stdDeviation="2" floodColor="#400A18" floodOpacity="0.25" />
            </filter>
          </defs>
          {/* Stem & Leaves */}
          <path d="M50 75 Q48 95 50 118" stroke="#466848" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M49 85 C40 82 32 88 34 94 C38 98 48 90 49 86 Z" fill="#4B704E" />
          <path d="M51 92 C60 88 68 95 66 101 C62 105 52 97 51 93 Z" fill="#3D5F3F" />
          {/* Outer Petals */}
          <path d="M22 45 C15 25 35 15 50 20 C65 15 85 25 78 45 C85 65 65 75 50 72 C35 75 15 65 22 45 Z" fill="url(#roseGrad)" filter="url(#roseShad)" />
          {/* Mid Layer Petals */}
          <path d="M30 40 C28 28 42 22 50 26 C58 22 72 28 70 40 C74 55 60 62 50 60 C40 62 26 55 30 40 Z" fill="#C93262" opacity="0.95" />
          {/* Spiral Center */}
          <path d="M38 38 C36 30 46 26 50 28 C55 26 64 30 62 38 C60 48 40 48 38 38 Z" fill="#E85D8B" />
          <path d="M44 35 Q50 30 56 35 Q53 43 47 42 Z" fill="#FFF2F6" />
        </svg>
      );

    case 'tulip':
      return (
        <svg viewBox="0 0 90 120" width={60 * scale} height={80 * scale} className={className} style={style}>
          <defs>
            <linearGradient id="tulipGrad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#C92A52" />
              <stop offset="60%" stopColor={color || '#FF6B8B'} />
              <stop offset="100%" stopColor="#FFAEC0" />
            </linearGradient>
          </defs>
          <path d="M45 70 Q43 95 45 118" stroke="#507853" strokeWidth="3.2" fill="none" />
          <path d="M46 80 C65 70 70 95 47 110 Z" fill="#4B704E" opacity="0.9" />
          {/* Back Petals */}
          <path d="M45 20 C25 25 30 65 45 70 C60 65 65 25 45 20 Z" fill="#A81D3E" />
          {/* Left Cup Petal */}
          <path d="M45 22 C20 30 22 62 44 70 C32 55 32 35 45 22 Z" fill="url(#tulipGrad)" />
          {/* Right Cup Petal */}
          <path d="M45 22 C70 30 68 62 46 70 C58 55 58 35 45 22 Z" fill="url(#tulipGrad)" />
          {/* Center Front Petal */}
          <path d="M35 32 C45 18 55 18 55 32 C57 52 48 68 45 70 C42 68 33 52 35 32 Z" fill="#FF8EA6" />
        </svg>
      );

    case 'sunflower':
      return (
        <svg viewBox="0 0 110 130" width={78 * scale} height={92 * scale} className={className} style={style}>
          <defs>
            <radialGradient id="sunDisc" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#3B2211" />
              <stop offset="70%" stopColor="#5E381A" />
              <stop offset="100%" stopColor="#875529" />
            </radialGradient>
            <linearGradient id="sunPetal" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFDE59" />
              <stop offset="80%" stopColor="#F4A900" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <path d="M55 75 Q53 100 55 128" stroke="#486D4A" strokeWidth="4" fill="none" />
          {/* Golden Ray Petals (12 radiating petals) */}
          <g transform="translate(55,50)">
            {[...Array(12)].map((_, i) => (
              <path
                key={i}
                d="M-5 -40 Q0 -48 5 -40 Q7 -20 0 -15 Q-7 -20 -5 -40 Z"
                fill="url(#sunPetal)"
                transform={`rotate(${i * 30})`}
              />
            ))}
            {/* Center Seed Disk */}
            <circle cx="0" cy="0" r="18" fill="url(#sunDisc)" stroke="#4A280F" strokeWidth="2" />
            <circle cx="0" cy="0" r="14" fill="none" stroke="#2B1408" strokeWidth="1" strokeDasharray="2,3" />
            <circle cx="0" cy="0" r="9" fill="none" stroke="#E5A93B" strokeWidth="1" strokeDasharray="1,2" opacity="0.6" />
          </g>
        </svg>
      );

    case 'lily':
      return (
        <div
          className={className}
          style={{
            width: `${74 * scale}px`,
            height: `${96 * scale}px`,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            filter: 'drop-shadow(0 6px 12px rgba(86,29,43,0.18))',
            ...style,
          }}
        >
          <img
            src="/assets/studio/ref-lily.png"
            alt="Lily Cutout"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
              pointerEvents: 'none',
            }}
            onError={(e) => {
              // Fallback to SVG if asset path is unavailable
              e.currentTarget.style.display = 'none';
              const svgEl = e.currentTarget.nextSibling;
              if (svgEl) svgEl.style.display = 'block';
            }}
          />
          <svg
            viewBox="0 0 100 125"
            width={70 * scale}
            height={88 * scale}
            style={{ display: 'none' }}
          >
            <defs>
              <linearGradient id="lilyGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#E2AAB5" />
                <stop offset="45%" stopColor="#FFF2F4" />
                <stop offset="100%" stopColor="#FFFFFF" />
              </linearGradient>
            </defs>
            <path d="M50 75 Q48 100 50 122" stroke="#4A704E" strokeWidth="3" fill="none" />
            <g transform="translate(50,50)">
              <path d="M0 0 Q-15 -35 0 -45 Q15 -35 0 0 Z" fill="url(#lilyGrad)" stroke="#E5CCD1" strokeWidth="0.8" />
              <path d="M0 0 Q35 -25 45 -5 Q25 15 0 0 Z" fill="url(#lilyGrad)" stroke="#E5CCD1" strokeWidth="0.8" />
              <path d="M0 0 Q25 25 35 35 Q5 30 0 0 Z" fill="url(#lilyGrad)" stroke="#E5CCD1" strokeWidth="0.8" />
              <path d="M0 0 Q-25 25 -35 35 Q-5 30 0 0 Z" fill="url(#lilyGrad)" stroke="#E5CCD1" strokeWidth="0.8" />
              <path d="M0 0 Q-35 -25 -45 -5 Q-25 15 0 0 Z" fill="url(#lilyGrad)" stroke="#E5CCD1" strokeWidth="0.8" />
              <circle cx="0" cy="0" r="3" fill="#6B8E23" />
              <line x1="0" y1="0" x2="-8" y2="-18" stroke="#8FBC8F" strokeWidth="1.2" />
              <ellipse cx="-8" cy="-18" rx="2" ry="3.5" fill="#C05621" transform="rotate(-20 -8 -18)" />
              <line x1="0" y1="0" x2="8" y2="-18" stroke="#8FBC8F" strokeWidth="1.2" />
              <ellipse cx="8" cy="-18" rx="2" ry="3.5" fill="#C05621" transform="rotate(20 8 -18)" />
            </g>
          </svg>
        </div>
      );

    case 'daisy':
      return (
        <svg viewBox="0 0 90 115" width={62 * scale} height={80 * scale} className={className} style={style}>
          <path d="M45 65 Q44 90 45 112" stroke="#527855" strokeWidth="2.8" fill="none" />
          <g transform="translate(45,45)">
            {[...Array(14)].map((_, i) => (
              <ellipse
                key={i}
                cx="0"
                cy="-22"
                rx="4"
                ry="15"
                fill="#FFFFFF"
                stroke="#EDE4D8"
                strokeWidth="0.8"
                transform={`rotate(${i * (360 / 14)})`}
              />
            ))}
            <circle cx="0" cy="0" r="11" fill="#FFC107" stroke="#E69500" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="7" fill="#FFA000" opacity="0.6" />
          </g>
        </svg>
      );

    case 'peony':
      return (
        <svg viewBox="0 0 110 125" width={78 * scale} height={88 * scale} className={className} style={style}>
          <defs>
            <radialGradient id="peonyGrad" cx="50%" cy="40%" r="50%">
              <stop offset="0%" stopColor="#FFF2F6" />
              <stop offset="50%" stopColor="#FCA5BA" />
              <stop offset="100%" stopColor="#C94268" />
            </radialGradient>
          </defs>
          <path d="M55 75 Q54 98 55 122" stroke="#486D4A" strokeWidth="3.2" fill="none" />
          <path d="M55 88 C40 85 32 94 36 102 C42 106 52 94 55 90 Z" fill="#426644" />
          {/* Peony layered ruffles */}
          <g transform="translate(55,48)">
            <ellipse cx="0" cy="0" rx="36" ry="32" fill="#BA2F57" opacity="0.9" />
            <circle cx="-12" cy="-6" r="22" fill="#E86588" />
            <circle cx="12" cy="-6" r="22" fill="#E86588" />
            <circle cx="0" cy="10" r="22" fill="#F48BA7" />
            <circle cx="-6" cy="4" r="16" fill="#FAA2B9" />
            <circle cx="6" cy="4" r="16" fill="#FAA2B9" />
            <circle cx="0" cy="-4" r="12" fill="url(#peonyGrad)" />
            {/* Soft inner ruffles */}
            <path d="M-8 -6 Q0 -14 8 -6 Q4 2 -8 -6 Z" fill="#FFF5F8" opacity="0.85" />
          </g>
        </svg>
      );

    case 'carnation':
      return (
        <svg viewBox="0 0 95 120" width={66 * scale} height={84 * scale} className={className} style={style}>
          <defs>
            <linearGradient id="carnGrad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#9C1A30" />
              <stop offset="70%" stopColor={color || '#E37383'} />
              <stop offset="100%" stopColor="#FFD1D8" />
            </linearGradient>
          </defs>
          <path d="M47 70 Q46 95 47 118" stroke="#486E4B" strokeWidth="3" fill="none" />
          <polygon points="41,72 53,72 49,60 45,60" fill="#3D5E3F" />
          <g transform="translate(47,44)">
            {/* Ruffled crenulated petals */}
            <path d="M-28 6 C-32 -10 -15 -18 0 -22 C15 -18 32 -10 28 6 C30 18 10 24 0 24 C-10 24 -30 18 -28 6 Z" fill="url(#carnGrad)" />
            <path d="M-20 -2 C-22 -14 -10 -20 0 -22 C10 -20 22 -14 20 -2 C22 10 8 16 0 16 C-8 16 -22 10 -20 -2 Z" fill="#EE5870" />
            <path d="M-12 -6 C-14 -16 -6 -20 0 -20 C6 -20 14 -16 12 -6 C14 4 4 8 0 8 C-4 8 -14 4 -12 -6 Z" fill="#FFA4B4" />
          </g>
        </svg>
      );

    case 'orchid':
      return (
        <svg viewBox="0 0 100 125" width={70 * scale} height={88 * scale} className={className} style={style}>
          <defs>
            <linearGradient id="orchidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F3D5FA" />
              <stop offset="60%" stopColor={color || '#C684D8'} />
              <stop offset="100%" stopColor="#7E2291" />
            </linearGradient>
          </defs>
          <path d="M50 75 Q48 100 50 120" stroke="#4E7350" strokeWidth="2.8" fill="none" />
          <g transform="translate(50,45)">
            {/* Upper sepal */}
            <path d="M0 0 C-10 -22 -6 -35 0 -38 C6 -35 10 -22 0 0 Z" fill="url(#orchidGrad)" />
            {/* Lateral sepals */}
            <path d="M0 0 C-25 5 -32 24 -24 30 C-16 28 -8 15 0 0 Z" fill="url(#orchidGrad)" />
            <path d="M0 0 C25 5 32 24 24 30 C16 28 8 15 0 0 Z" fill="url(#orchidGrad)" />
            {/* Wing petals */}
            <ellipse cx="-24" cy="-10" rx="16" ry="12" fill="#DC9CEE" transform="rotate(-15 -24 -10)" />
            <ellipse cx="24" cy="-10" rx="16" ry="12" fill="#DC9CEE" transform="rotate(15 24 -10)" />
            {/* Lip / Labellum */}
            <path d="M-10 4 C-14 18 0 25 0 25 C0 25 14 18 10 4 Z" fill="#881337" />
            <circle cx="0" cy="2" r="3.5" fill="#FDE047" />
          </g>
        </svg>
      );

    case 'lavender':
      return (
        <svg viewBox="0 0 60 140" width={42 * scale} height={98 * scale} className={className} style={style}>
          <path d="M30 30 L30 138" stroke="#5B7E5C" strokeWidth="2.5" />
          {/* Lavender florets tiered along the stem */}
          {[...Array(9)].map((_, i) => (
            <g key={i} transform={`translate(30, ${30 + i * 8})`}>
              <ellipse cx="-6" cy="-2" rx="4.5" ry="3.5" fill={color || '#9D82D6'} transform="rotate(-25 -6 -2)" />
              <ellipse cx="6" cy="-2" rx="4.5" ry="3.5" fill="#7C5BB8" transform="rotate(25 6 -2)" />
              <circle cx="0" cy="-3" r="3" fill="#BCA6EB" />
            </g>
          ))}
          <path d="M30 20 Q28 15 30 10 Q32 15 30 20 Z" fill="#C8B8F0" />
        </svg>
      );

    case 'hydrangea':
      return (
        <svg viewBox="0 0 110 130" width={78 * scale} height={92 * scale} className={className} style={style}>
          <path d="M55 78 Q54 102 55 125" stroke="#4B6E4D" strokeWidth="3.5" fill="none" />
          <path d="M55 90 C38 88 30 98 34 105 C42 108 52 98 55 92 Z" fill="#426644" />
          {/* Hydrangea dome composed of floret clusters */}
          <g transform="translate(55,48)">
            {[
              { x: -18, y: -16, c: '#6B8FD6' },
              { x: 0, y: -22, c: '#8AAEEA' },
              { x: 18, y: -16, c: '#6B8FD6' },
              { x: -25, y: 0, c: '#7E9EE2' },
              { x: -8, y: -4, c: '#9BB8F2' },
              { x: 10, y: -4, c: '#9BB8F2' },
              { x: 26, y: 0, c: '#7E9EE2' },
              { x: -16, y: 15, c: '#6B8FD6' },
              { x: 0, y: 18, c: '#5F82CC' },
              { x: 16, y: 15, c: '#6B8FD6' },
            ].map((floret, idx) => (
              <g key={idx} transform={`translate(${floret.x}, ${floret.y})`}>
                <circle cx="-5" cy="0" r="4.5" fill={floret.c} />
                <circle cx="5" cy="0" r="4.5" fill={floret.c} />
                <circle cx="0" cy="-5" r="4.5" fill={floret.c} />
                <circle cx="0" cy="5" r="4.5" fill={floret.c} />
                <circle cx="0" cy="0" r="2" fill="#E0EBFB" />
              </g>
            ))}
          </g>
        </svg>
      );

    case 'chrysanthemum':
      return (
        <svg viewBox="0 0 100 120" width={70 * scale} height={84 * scale} className={className} style={style}>
          <defs>
            <radialGradient id="mumGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFC875" />
              <stop offset="70%" stopColor={color || '#E8A34F'} />
              <stop offset="100%" stopColor="#C47518" />
            </radialGradient>
          </defs>
          <path d="M50 70 Q49 95 50 118" stroke="#486D4A" strokeWidth="3" fill="none" />
          <g transform="translate(50,45)">
            {/* Tiered needle petals */}
            {[...Array(18)].map((_, i) => (
              <path
                key={i}
                d="M-2 -30 Q0 -36 2 -30 Q3 -10 0 0 Q-3 -10 -2 -30 Z"
                fill="url(#mumGrad)"
                transform={`rotate(${i * 20})`}
              />
            ))}
            {[...Array(12)].map((_, i) => (
              <path
                key={'inner' + i}
                d="M-2 -20 Q0 -25 2 -20 Q2 -8 0 0 Q-2 -8 -2 -20 Z"
                fill="#FFD285"
                transform={`rotate(${i * 30 + 15})`}
              />
            ))}
            <circle cx="0" cy="0" r="7" fill="#C47518" />
          </g>
        </svg>
      );

    case 'babys_breath':
    default:
      return (
        <svg viewBox="0 0 90 125" width={64 * scale} height={88 * scale} className={className} style={style}>
          <path d="M45 40 Q44 80 45 120" stroke="#688E6A" strokeWidth="2.5" fill="none" />
          <path d="M45 70 Q30 55 20 40" stroke="#688E6A" strokeWidth="1.8" fill="none" />
          <path d="M45 60 Q60 50 72 38" stroke="#688E6A" strokeWidth="1.8" fill="none" />
          <path d="M45 85 Q28 75 16 65" stroke="#688E6A" strokeWidth="1.6" fill="none" />
          {/* Cloud of delicate white starry buds */}
          {[
            { cx: 45, cy: 30 },
            { cx: 20, cy: 40 },
            { cx: 28, cy: 32 },
            { cx: 12, cy: 35 },
            { cx: 72, cy: 38 },
            { cx: 62, cy: 30 },
            { cx: 80, cy: 32 },
            { cx: 16, cy: 65 },
            { cx: 38, cy: 48 },
            { cx: 52, cy: 44 },
          ].map((pt, i) => (
            <circle key={i} cx={pt.cx} cy={pt.cy} r="4.2" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="0.8" />
          ))}
        </svg>
      );
  }
};

// Vector SVG components for the 12 foliage styles
export const FoliageVector = ({ id, color = '#557A4E', scale = 1, className = '', style = {} }) => {
  switch (id) {
    case 'eucalyptus':
    case 'silver_dollar':
      return (
        <svg viewBox="0 0 100 160" width={90 * scale} height={144 * scale} className={className} style={style}>
          <path d="M50 15 Q48 90 50 158" stroke="#5E7564" strokeWidth="3" fill="none" />
          {[
            { y: 25, r: 16 },
            { y: 55, r: 20 },
            { y: 88, r: 24 },
            { y: 120, r: 22 },
          ].map((node, i) => (
            <g key={i}>
              <ellipse cx="32" cy={node.y} rx={node.r} ry={node.r * 0.85} fill={color} opacity="0.9" transform={`rotate(-15 32 ${node.y})`} />
              <ellipse cx="68" cy={node.y + 6} rx={node.r} ry={node.r * 0.85} fill={color} opacity="0.85" transform={`rotate(15 68 ${node.y + 6})`} />
            </g>
          ))}
        </svg>
      );

    case 'fern':
      return (
        <svg viewBox="0 0 100 180" width={80 * scale} height={144 * scale} className={className} style={style}>
          <path d="M50 10 Q48 100 50 178" stroke="#365337" strokeWidth="3.2" fill="none" />
          {[...Array(11)].map((_, i) => (
            <g key={i}>
              <path
                d={`M50 ${25 + i * 13} Q${25 - i * 0.5} ${20 + i * 12} ${15 - (i > 7 ? (i - 7) * 4 : 0)} ${32 + i * 13}`}
                stroke={color}
                strokeWidth={5 - i * 0.25}
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M50 ${25 + i * 13} Q${75 + i * 0.5} ${20 + i * 12} ${85 + (i > 7 ? (i - 7) * 4 : 0)} ${32 + i * 13}`}
                stroke={color}
                strokeWidth={5 - i * 0.25}
                strokeLinecap="round"
                fill="none"
              />
            </g>
          ))}
        </svg>
      );

    case 'monstera':
      return (
        <div
          className={className}
          style={{
            width: `${110 * scale}px`,
            height: `${170 * scale}px`,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            filter: 'drop-shadow(0 8px 16px rgba(25,50,25,0.18))',
            ...style,
          }}
        >
          <img
            src="/assets/studio/ref-monstera.png"
            alt="Monstera Cutout"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
              pointerEvents: 'none',
            }}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const svgEl = e.currentTarget.nextSibling;
              if (svgEl) svgEl.style.display = 'block';
            }}
          />
          <svg
            viewBox="0 0 140 160"
            width={110 * scale}
            height={126 * scale}
            style={{ display: 'none' }}
          >
            <path d="M70 60 L70 155" stroke="#1F4027" strokeWidth="4" />
            <path
              d="M70 20 C35 25 20 65 24 110 C45 125 65 110 70 85 C75 110 95 125 116 110 C120 65 105 25 70 20 Z"
              fill={color}
            />
            <ellipse cx="44" cy="55" rx="5" ry="14" fill="#FAF7F2" transform="rotate(-30 44 55)" />
            <ellipse cx="96" cy="55" rx="5" ry="14" fill="#FAF7F2" transform="rotate(30 96 55)" />
            <ellipse cx="40" cy="85" rx="4" ry="12" fill="#FAF7F2" transform="rotate(-40 40 85)" />
            <ellipse cx="100" cy="85" rx="4" ry="12" fill="#FAF7F2" transform="rotate(40 100 85)" />
          </svg>
        </div>
      );

    case 'palm_foliage':
      return (
        <svg viewBox="0 0 120 160" width={100 * scale} height={133 * scale} className={className} style={style}>
          <path d="M60 80 L60 158" stroke="#244A32" strokeWidth="3.5" />
          <g transform="translate(60,80)">
            {[-60, -45, -30, -15, 0, 15, 30, 45, 60].map((deg, i) => (
              <path
                key={i}
                d="M0 0 Q-4 -45 0 -70 Q4 -45 0 0 Z"
                fill={color}
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
        </svg>
      );

    default: // Ruscus, Ivy, Olive, Salal, Myrtle, Willow, Dusty Miller
      return (
        <svg viewBox="0 0 100 160" width={85 * scale} height={136 * scale} className={className} style={style}>
          <path d="M50 20 Q48 95 50 158" stroke="#365038" strokeWidth="3" fill="none" />
          {[28, 52, 78, 104].map((y, i) => (
            <g key={i}>
              <path
                d={`M50 ${y} Q20 ${y - 12} 18 ${y - 25} Q38 ${y - 18} 50 ${y}`}
                fill={color}
                stroke="#2B402D"
                strokeWidth="0.8"
              />
              <path
                d={`M50 ${y + 6} Q80 ${y - 6} 82 ${y - 19} Q62 ${y - 12} 50 ${y + 6}`}
                fill={color}
                stroke="#2B402D"
                strokeWidth="0.8"
              />
            </g>
          ))}
        </svg>
      );
  }
};

// Vector Wrapping renderer (Back layer behind flowers + Front fold layer overlapping stems)
export const WrappingBack = ({ wrapping, scale = 1 }) => {
  const { backColor = '#B08968', edgeColor = '#725134' } = wrapping || {};
  return (
    <svg viewBox="0 0 320 380" width={320 * scale} height={380 * scale} style={{ display: 'block' }}>
      <defs>
        <linearGradient id="wrapBackGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={backColor} stopOpacity="0.85" />
          <stop offset="100%" stopColor={edgeColor} />
        </linearGradient>
      </defs>
      {/* Flared wrapping cone backdrop */}
      <path
        d="M20 70 Q160 30 300 70 L205 370 Q160 375 115 370 Z"
        fill="url(#wrapBackGrad)"
      />
    </svg>
  );
};

export const WrappingFront = ({ wrapping, scale = 1 }) => {
  const { frontColor = '#C8A282', edgeColor = '#725134' } = wrapping || {};
  return (
    <svg viewBox="0 0 320 380" width={320 * scale} height={380 * scale} style={{ display: 'block' }}>
      <defs>
        <linearGradient id="wrapFrontGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={frontColor} />
          <stop offset="100%" stopColor={edgeColor} />
        </linearGradient>
        <filter id="wrapFoldShad" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="-2" dy="4" stdDeviation="4" floodColor="#2A1B14" floodOpacity="0.3" />
        </filter>
      </defs>
      {/* Left wrapping fold */}
      <path
        d="M60 170 Q140 220 180 250 L115 370 Q80 340 60 170 Z"
        fill="url(#wrapFrontGrad)"
        filter="url(#wrapFoldShad)"
      />
      {/* Right overlapping fold */}
      <path
        d="M260 170 Q180 230 140 260 L205 370 Q240 340 260 170 Z"
        fill={frontColor}
        opacity="0.95"
        filter="url(#wrapFoldShad)"
      />
      {/* Base gather point */}
      <polygon points="120,340 200,340 185,372 135,372" fill={edgeColor} opacity="0.6" />
    </svg>
  );
};

// Ribbon Bow component
export const RibbonBow = ({ ribbon, scale = 1 }) => {
  const color = ribbon?.color || '#E89EB0';
  return (
    <svg viewBox="0 0 120 100" width={110 * scale} height={90 * scale} style={{ display: 'block' }}>
      <defs>
        <radialGradient id="bowGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} />
        </radialGradient>
      </defs>
      {/* Ribbon tails hanging down */}
      <path d="M50 48 Q35 75 25 95 Q40 85 55 60 Z" fill={color} />
      <path d="M70 48 Q85 75 95 95 Q80 85 65 60 Z" fill={color} />
      {/* Left loop */}
      <path d="M60 45 C25 25 15 45 40 55 C52 58 58 50 60 45 Z" fill="url(#bowGrad)" stroke="#5A1A28" strokeWidth="0.5" />
      {/* Right loop */}
      <path d="M60 45 C95 25 105 45 80 55 C68 58 62 50 60 45 Z" fill="url(#bowGrad)" stroke="#5A1A28" strokeWidth="0.5" />
      {/* Central knot */}
      <ellipse cx="60" cy="48" rx="8" ry="7" fill={color} stroke="#44101B" strokeWidth="1" />
    </svg>
  );
};
