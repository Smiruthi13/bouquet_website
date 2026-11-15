import React from 'react';

// Ultra-realistic botanical SVG & photographic cutout components
// Designed with layered petal depth, specular highlights, organic curvature and natural shadows
export const FlowerVector = ({ id, color, scale = 1, className = '', style = {} }) => {
  switch (id) {
    case 'lily':
      return (
        <div
          className={className}
          style={{
            width: `${82 * scale}px`,
            height: `${106 * scale}px`,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            filter: 'drop-shadow(0 10px 18px rgba(86,29,43,0.22))',
            ...style,
          }}
        >
          <img
            src="/assets/studio/ref-lily.png"
            alt="Stargazer Lily"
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
            viewBox="0 0 110 135"
            width={78 * scale}
            height={96 * scale}
            style={{ display: 'none' }}
          >
            <defs>
              <linearGradient id="lilyPetalGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#8A1336" />
                <stop offset="40%" stopColor="#C93262" />
                <stop offset="75%" stopColor="#FFB3C6" />
                <stop offset="100%" stopColor="#FFFFFF" />
              </linearGradient>
              <radialGradient id="lilyCenterThroat" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#6E9A34" />
                <stop offset="60%" stopColor="#B3CF68" />
                <stop offset="100%" stopColor="#C93262" />
              </radialGradient>
            </defs>
            <path d="M55 85 Q53 110 55 132" stroke="#466848" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <g transform="translate(55,55)">
              {/* Recurved star tepals with speckled freckles */}
              <path d="M0 0 C-20 -40 -10 -60 0 -62 C10 -60 20 -40 0 0 Z" fill="url(#lilyPetalGrad)" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))" />
              <path d="M0 0 C35 -35 55 -25 60 -15 C55 -5 30 15 0 0 Z" fill="url(#lilyPetalGrad)" />
              <path d="M0 0 C30 25 45 45 40 52 C30 52 15 25 0 0 Z" fill="url(#lilyPetalGrad)" />
              <path d="M0 0 C-30 25 -45 45 -40 52 C-30 52 -15 25 0 0 Z" fill="url(#lilyPetalGrad)" />
              <path d="M0 0 C-35 -35 -55 -25 -60 -15 C-55 -5 -30 15 0 0 Z" fill="url(#lilyPetalGrad)" />
              <circle cx="0" cy="0" r="12" fill="url(#lilyCenterThroat)" />
              {/* Stamens and prominent red-brown anthers */}
              {[-35, -15, 0, 15, 35].map((deg, i) => (
                <g key={i} transform={`rotate(${deg})`}>
                  <line x1="0" y1="0" x2="0" y2="-28" stroke="#A8D070" strokeWidth="1.6" />
                  <ellipse cx="0" cy="-30" rx="3" ry="5.5" fill="#6A1C0E" stroke="#421008" strokeWidth="0.8" />
                </g>
              ))}
            </g>
          </svg>
        </div>
      );

    case 'rose':
      return (
        <svg
          viewBox="0 0 110 135"
          width={76 * scale}
          height={92 * scale}
          className={className}
          style={{ filter: 'drop-shadow(0 8px 16px rgba(86,29,43,0.22))', ...style }}
        >
          <defs>
            <radialGradient id="roseCoreGrad" cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#FFF0F5" />
              <stop offset="25%" stopColor={color || '#E05283'} />
              <stop offset="70%" stopColor="#A8153D" />
              <stop offset="100%" stopColor="#560C20" />
            </radialGradient>
            <linearGradient id="rosePetalSheen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF9EB5" />
              <stop offset="60%" stopColor={color || '#E05283'} />
              <stop offset="100%" stopColor="#8A0C2A" />
            </linearGradient>
            <filter id="roseOcclusion" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#3D0816" floodOpacity="0.3" />
            </filter>
          </defs>
          {/* Natural Stem & Sepals */}
          <path d="M55 82 Q53 108 55 132" stroke="#3D5F3F" strokeWidth="3.6" fill="none" strokeLinecap="round" />
          <path d="M54 94 C42 90 32 98 34 105 C40 110 52 100 54 96 Z" fill="#4B704E" />
          <path d="M56 102 C68 96 76 104 74 112 C68 116 58 108 56 104 Z" fill="#3D5F3F" />
          {/* Calyx sepals hugging flower base */}
          <path d="M44 82 Q55 76 66 82 Q55 92 44 82 Z" fill="#2E482F" />

          {/* Layer 1: Outermost Flared Petals */}
          <g id="rose-outer-petals">
            <path
              d="M 20 48 C 12 24 35 12 55 18 C 75 12 98 24 90 48 C 98 72 75 84 55 80 C 35 84 12 72 20 48 Z"
              fill="url(#rosePetalSheen)"
              filter="url(#roseOcclusion)"
            />
            {/* Curled outer margins */}
            <path d="M 22 45 C 28 32 44 26 55 30 C 66 26 82 32 88 45" stroke="#FFAEC2" strokeWidth="1.2" fill="none" opacity="0.6" />
          </g>

          {/* Layer 2: Mid-tier Cupped Petals with Rich Depth */}
          <g id="rose-mid-petals" filter="url(#roseOcclusion)">
            <path
              d="M 28 42 C 24 28 42 22 55 26 C 68 22 86 28 82 42 C 86 60 70 70 55 68 C 40 70 24 60 28 42 Z"
              fill="url(#roseCoreGrad)"
            />
            <path d="M 34 38 C 42 28 68 28 76 38 C 80 54 66 62 55 60 C 44 62 30 54 34 38 Z" fill="#B31A45" />
          </g>

          {/* Layer 3: Velvet Heart Whorl Spiral */}
          <g id="rose-inner-spiral">
            <path d="M 40 40 C 38 30 50 25 55 27 C 60 25 72 30 70 40 C 68 50 42 50 40 40 Z" fill="#D42D5F" />
            <path d="M 46 36 C 45 30 53 27 56 29 C 59 27 65 30 64 36 C 62 44 48 44 46 36 Z" fill="#E84A7A" />
            {/* Tender central eye petal */}
            <ellipse cx="55" cy="35" rx="5" ry="3.5" fill="#FFE6ED" />
            <path d="M 52 35 Q 55 32 58 35" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
          </g>
        </svg>
      );

    case 'tulip':
      return (
        <svg
          viewBox="0 0 95 130"
          width={64 * scale}
          height={88 * scale}
          className={className}
          style={{ filter: 'drop-shadow(0 8px 16px rgba(86,29,43,0.2))', ...style }}
        >
          <defs>
            <linearGradient id="tulipCupGrad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#9E1438" />
              <stop offset="45%" stopColor={color || '#E83E6A'} />
              <stop offset="85%" stopColor="#FF85A2" />
              <stop offset="100%" stopColor="#FFD1DC" />
            </linearGradient>
            <linearGradient id="tulipLeafGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3C5E3E" />
              <stop offset="60%" stopColor="#558057" />
              <stop offset="100%" stopColor="#314E33" />
            </linearGradient>
          </defs>
          {/* Smooth Arching Botanical Stem & Leaf */}
          <path d="M47 70 Q45 98 47 128" stroke="#486E4B" strokeWidth="3.6" fill="none" strokeLinecap="round" />
          <path d="M48 82 C72 68 78 98 49 116 Z" fill="url(#tulipLeafGrad)" />
          {/* Back Goblet Tepals */}
          <path d="M47 18 C24 24 28 66 47 72 C66 66 70 24 47 18 Z" fill="#800C2A" />
          {/* Left Wing Flared Tepal */}
          <path d="M47 20 C18 28 20 64 46 72 C32 55 32 32 47 20 Z" fill="url(#tulipCupGrad)" />
          {/* Right Wing Flared Tepal */}
          <path d="M47 20 C76 28 74 64 48 72 C62 55 62 32 47 20 Z" fill="url(#tulipCupGrad)" />
          {/* Center Front Satin Tepal with Specular Crease */}
          <path d="M36 30 C47 14 58 14 58 30 C61 54 51 70 47 72 C43 70 33 54 36 30 Z" fill="#FF7092" />
          <path d="M47 22 L47 68" stroke="#FFAEC0" strokeWidth="1.2" opacity="0.65" />
        </svg>
      );

    case 'sunflower':
      return (
        <svg
          viewBox="0 0 120 140"
          width={84 * scale}
          height={98 * scale}
          className={className}
          style={{ filter: 'drop-shadow(0 8px 18px rgba(60,35,10,0.22))', ...style }}
        >
          <defs>
            <radialGradient id="sunDiscCenter" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#281408" />
              <stop offset="65%" stopColor="#4A2610" />
              <stop offset="90%" stopColor="#6E3C18" />
              <stop offset="100%" stopColor="#8E5220" />
            </radialGradient>
            <linearGradient id="sunRayGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF066" />
              <stop offset="50%" stopColor="#F9B208" />
              <stop offset="100%" stopColor="#C97502" />
            </linearGradient>
          </defs>
          <path d="M60 78 Q58 105 60 136" stroke="#466B48" strokeWidth="4.2" fill="none" strokeLinecap="round" />
          <path d="M60 92 C42 88 32 98 36 106 C44 110 56 98 60 94 Z" fill="#4B704E" />
          {/* 24 Radiating Double-Layer Golden Ray Petals */}
          <g transform="translate(60,52)">
            {/* Outer Back Ray Tier */}
            {[...Array(16)].map((_, i) => (
              <path
                key={'back' + i}
                d="M -5 -44 Q 0 -52 5 -44 Q 7 -20 0 -14 Q -7 -20 -5 -44 Z"
                fill="#D47A00"
                transform={`rotate(${i * 22.5 + 11.25})`}
                opacity="0.85"
              />
            ))}
            {/* Front Glossy Ray Tier */}
            {[...Array(16)].map((_, i) => (
              <path
                key={'front' + i}
                d="M -5 -42 Q 0 -50 5 -42 Q 7 -18 0 -12 Q -7 -18 -5 -42 Z"
                fill="url(#sunRayGrad)"
                transform={`rotate(${i * 22.5})`}
              />
            ))}
            {/* Center Floret Disc with Concentric Seed Phyllotaxis Rings */}
            <circle cx="0" cy="0" r="20" fill="url(#sunDiscCenter)" stroke="#381D0B" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="15" fill="none" stroke="#E69500" strokeWidth="1.2" strokeDasharray="2,3" opacity="0.7" />
            <circle cx="0" cy="0" r="10" fill="none" stroke="#FFBF36" strokeWidth="1" strokeDasharray="1,2" opacity="0.6" />
            <circle cx="0" cy="0" r="5" fill="#211006" />
          </g>
        </svg>
      );

    case 'peony':
      return (
        <svg
          viewBox="0 0 115 135"
          width={80 * scale}
          height={94 * scale}
          className={className}
          style={{ filter: 'drop-shadow(0 8px 18px rgba(86,29,43,0.2))', ...style }}
        >
          <defs>
            <radialGradient id="peonyGlow" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#FFF5F8" />
              <stop offset="45%" stopColor="#FCA8BE" />
              <stop offset="85%" stopColor="#D94168" />
              <stop offset="100%" stopColor="#941838" />
            </radialGradient>
          </defs>
          <path d="M57 78 Q56 104 57 132" stroke="#486D4A" strokeWidth="3.6" fill="none" strokeLinecap="round" />
          <path d="M57 90 C40 86 32 96 36 104 C42 108 54 96 57 92 Z" fill="#426644" />
          <g transform="translate(57,50)">
            {/* Outermost ruffled guard petals */}
            <ellipse cx="0" cy="0" rx="42" ry="36" fill="#A81D44" opacity="0.9" />
            {/* Layered crimped petal scallops */}
            <circle cx="-16" cy="-8" r="26" fill="#DE4B73" />
            <circle cx="16" cy="-8" r="26" fill="#DE4B73" />
            <circle cx="0" cy="12" r="26" fill="#EA688C" />
            <circle cx="-8" cy="4" r="20" fill="#F48BA7" />
            <circle cx="8" cy="4" r="20" fill="#F48BA7" />
            {/* Inner heart ruffles with golden stamen dust */}
            <circle cx="0" cy="-4" r="15" fill="url(#peonyGlow)" />
            <path d="M -10 -6 Q 0 -16 10 -6 Q 5 4 -10 -6 Z" fill="#FFF2F6" />
            <circle cx="-2" cy="-4" r="1.5" fill="#FFD166" />
            <circle cx="2" cy="-4" r="1.5" fill="#FFD166" />
          </g>
        </svg>
      );

    case 'daisy':
      return (
        <svg
          viewBox="0 0 100 125"
          width={68 * scale}
          height={86 * scale}
          className={className}
          style={{ filter: 'drop-shadow(0 6px 14px rgba(40,30,20,0.18))', ...style }}
        >
          <path d="M50 70 Q49 98 50 124" stroke="#4E7552" strokeWidth="3" fill="none" strokeLinecap="round" />
          <g transform="translate(50,48)">
            {/* 16 Overlapping Crisp White Ray Petals */}
            {[...Array(16)].map((_, i) => (
              <g key={i} transform={`rotate(${i * 22.5})`}>
                <ellipse cx="0" cy="-24" rx="4.8" ry="16" fill="#F4EDE4" />
                <ellipse cx="0" cy="-24" rx="4.2" ry="15" fill="#FFFFFF" />
                <line x1="0" y1="-34" x2="0" y2="-12" stroke="#E6DACB" strokeWidth="0.8" opacity="0.5" />
              </g>
            ))}
            {/* Warm Golden Pincushion Seed Center */}
            <circle cx="0" cy="0" r="13" fill="#E69500" stroke="#C97500" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="10" fill="#FFC107" />
            <circle cx="0" cy="0" r="6" fill="#FFA000" opacity="0.75" />
            <circle cx="0" cy="0" r="3" fill="#D47A00" />
          </g>
        </svg>
      );

    case 'carnation':
      return (
        <svg
          viewBox="0 0 100 130"
          width={70 * scale}
          height={90 * scale}
          className={className}
          style={{ filter: 'drop-shadow(0 8px 16px rgba(86,29,43,0.2))', ...style }}
        >
          <defs>
            <linearGradient id="carnationGrad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#8A0C22" />
              <stop offset="65%" stopColor={color || '#E64A6A'} />
              <stop offset="95%" stopColor="#FF9EB5" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>
          <path d="M50 74 Q49 100 50 126" stroke="#486E4B" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          {/* Prominent Ribbed Calyx */}
          <polygon points="43,76 57,76 53,62 47,62" fill="#3D5E3F" stroke="#2B442D" strokeWidth="0.8" />
          <g transform="translate(50,46)">
            {/* Heavily Ruffled Crenulated Pom-Pom Petals */}
            <path
              d="M -32 6 C -36 -12 -18 -22 0 -26 C 18 -22 36 -12 32 6 C 34 20 12 26 0 26 C -12 26 -34 20 -32 6 Z"
              fill="url(#carnationGrad)"
            />
            <path
              d="M -24 -2 C -26 -16 -12 -22 0 -24 C 12 -22 26 -16 24 -2 C 26 12 10 18 0 18 C -10 18 -26 12 -24 -2 Z"
              fill="#F25C78"
            />
            <path
              d="M -14 -6 C -16 -18 -8 -22 0 -22 C 8 -22 16 -18 14 -6 C 16 6 6 10 0 10 C -6 10 -16 6 -14 -6 Z"
              fill="#FFA8BA"
            />
          </g>
        </svg>
      );

    case 'orchid':
      return (
        <svg
          viewBox="0 0 105 130"
          width={74 * scale}
          height={92 * scale}
          className={className}
          style={{ filter: 'drop-shadow(0 8px 16px rgba(70,20,80,0.2))', ...style }}
        >
          <defs>
            <linearGradient id="orchidWing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F9E8FC" />
              <stop offset="55%" stopColor={color || '#C775D8'} />
              <stop offset="100%" stopColor="#7E1D8E" />
            </linearGradient>
          </defs>
          <path d="M52 78 Q50 102 52 126" stroke="#486D4A" strokeWidth="3" fill="none" strokeLinecap="round" />
          <g transform="translate(52,48)">
            {/* Upper Arching Dorsal Sepal */}
            <path d="M 0 0 C -12 -26 -8 -42 0 -45 C 8 -42 12 -26 0 0 Z" fill="url(#orchidWing)" />
            {/* Lateral Flared Sepals */}
            <path d="M 0 0 C -30 6 -38 28 -28 35 C -18 32 -10 18 0 0 Z" fill="url(#orchidWing)" />
            <path d="M 0 0 C 30 6 38 28 28 35 C 18 32 10 18 0 0 Z" fill="url(#orchidWing)" />
            {/* Broad Rounded Wing Petals */}
            <ellipse cx="-28" cy="-12" rx="19" ry="14" fill="#D68DE6" transform="rotate(-15 -28 -12)" />
            <ellipse cx="28" cy="-12" rx="19" ry="14" fill="#D68DE6" transform="rotate(15 28 -12)" />
            {/* Three-Lobed Deep Crimson Labellum Lip */}
            <path d="M -12 4 C -16 22 0 30 0 30 C 0 30 16 22 12 4 Z" fill="#881337" />
            <circle cx="0" cy="2" r="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="0.8" />
          </g>
        </svg>
      );

    case 'lavender':
      return (
        <svg
          viewBox="0 0 70 145"
          width={48 * scale}
          height={100 * scale}
          className={className}
          style={{ filter: 'drop-shadow(0 6px 14px rgba(60,40,90,0.18))', ...style }}
        >
          <path d="M35 25 L35 142" stroke="#567A58" strokeWidth="2.8" strokeLinecap="round" />
          {/* Natural Clustered Calyx Spikes with Multiple Tones */}
          {[...Array(10)].map((_, i) => (
            <g key={i} transform={`translate(35, ${26 + i * 8.5})`}>
              <ellipse cx="-7" cy="-2" rx="5" ry="3.8" fill={color || '#8B6BC4'} transform="rotate(-28 -7 -2)" />
              <ellipse cx="7" cy="-2" rx="5" ry="3.8" fill="#6A4AA8" transform="rotate(28 7 -2)" />
              <circle cx="0" cy="-3.5" r="3.2" fill="#BCA6EB" />
            </g>
          ))}
          <path d="M35 16 Q32 10 35 6 Q38 10 35 16 Z" fill="#CBB6F4" />
        </svg>
      );

    case 'hydrangea':
      return (
        <svg
          viewBox="0 0 120 135"
          width={84 * scale}
          height={96 * scale}
          className={className}
          style={{ filter: 'drop-shadow(0 8px 18px rgba(35,50,90,0.2))', ...style }}
        >
          <path d="M60 82 Q59 106 60 132" stroke="#486D4A" strokeWidth="3.6" fill="none" strokeLinecap="round" />
          <path d="M60 94 C42 90 34 100 38 108 C46 112 56 100 60 96 Z" fill="#426644" />
          {/* Spherical Dome Mophead of Layered Quad-Floret Clusters */}
          <g transform="translate(60,50)">
            {[
              { x: -20, y: -18, c: '#5F85D6', r: 5 },
              { x: 0, y: -25, c: '#7D9EE8', r: 5.5 },
              { x: 20, y: -18, c: '#5F85D6', r: 5 },
              { x: -28, y: 0, c: '#6C90DF', r: 5.2 },
              { x: -10, y: -6, c: '#9BB8F5', r: 5.5 },
              { x: 10, y: -6, c: '#9BB8F5', r: 5.5 },
              { x: 28, y: 0, c: '#6C90DF', r: 5.2 },
              { x: -18, y: 16, c: '#557BC9', r: 5 },
              { x: 0, y: 20, c: '#4A6FB8', r: 5.2 },
              { x: 18, y: 16, c: '#557BC9', r: 5 },
            ].map((floret, idx) => (
              <g key={idx} transform={`translate(${floret.x}, ${floret.y})`}>
                <circle cx="-5.5" cy="0" r={floret.r} fill={floret.c} />
                <circle cx="5.5" cy="0" r={floret.r} fill={floret.c} />
                <circle cx="0" cy="-5.5" r={floret.r} fill={floret.c} />
                <circle cx="0" cy="5.5" r={floret.r} fill={floret.c} />
                <circle cx="0" cy="0" r="2.2" fill="#EBF2FE" stroke="#8CAEE6" strokeWidth="0.5" />
              </g>
            ))}
          </g>
        </svg>
      );

    case 'chrysanthemum':
      return (
        <svg
          viewBox="0 0 110 130"
          width={76 * scale}
          height={90 * scale}
          className={className}
          style={{ filter: 'drop-shadow(0 8px 16px rgba(80,50,10,0.2))', ...style }}
        >
          <defs>
            <linearGradient id="mumNeedleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFE082" />
              <stop offset="60%" stopColor={color || '#E89C38'} />
              <stop offset="100%" stopColor="#A85808" />
            </linearGradient>
          </defs>
          <path d="M55 74 Q54 100 55 126" stroke="#486D4A" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <g transform="translate(55,48)">
            {/* Outer Curving Quills */}
            {[...Array(20)].map((_, i) => (
              <path
                key={i}
                d="M -2.5 -32 Q 0 -38 2.5 -32 Q 3.5 -10 0 0 Q -3.5 -10 -2.5 -32 Z"
                fill="url(#mumNeedleGrad)"
                transform={`rotate(${i * 18})`}
              />
            ))}
            {/* Inner Curving Ring */}
            {[...Array(14)].map((_, i) => (
              <path
                key={'inner' + i}
                d="M -2 -22 Q 0 -27 2 -22 Q 2.5 -8 0 0 Q -2.5 -8 -2 -22 Z"
                fill="#FFCA58"
                transform={`rotate(${i * 25.7 + 12})`}
              />
            ))}
            <circle cx="0" cy="0" r="7.5" fill="#A85808" />
          </g>
        </svg>
      );

    case 'babys_breath':
    default:
      return (
        <svg
          viewBox="0 0 100 135"
          width={70 * scale}
          height={94 * scale}
          className={className}
          style={{ filter: 'drop-shadow(0 6px 14px rgba(40,60,40,0.16))', ...style }}
        >
          <path d="M50 45 Q48 85 50 130" stroke="#5E8460" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M50 75 Q32 60 22 42" stroke="#5E8460" strokeWidth="1.8" fill="none" />
          <path d="M50 65 Q66 54 78 40" stroke="#5E8460" strokeWidth="1.8" fill="none" />
          <path d="M50 92 Q30 82 18 68" stroke="#5E8460" strokeWidth="1.6" fill="none" />
          {/* Cloud of Delicate White Starry Florets */}
          {[
            { cx: 50, cy: 32 }, { cx: 22, cy: 42 }, { cx: 78, cy: 40 },
            { cx: 18, cy: 68 }, { cx: 36, cy: 50 }, { cx: 64, cy: 48 },
            { cx: 30, cy: 30 }, { cx: 70, cy: 26 }, { cx: 50, cy: 18 },
            { cx: 84, cy: 52 }, { cx: 12, cy: 56 }, { cx: 42, cy: 62 },
          ].map((pt, i) => (
            <g key={i} transform={`translate(${pt.cx}, ${pt.cy})`}>
              {/* 5 Petite Petals */}
              {[0, 72, 144, 216, 288].map((deg, dIdx) => (
                <circle
                  key={dIdx}
                  cx="0"
                  cy="-3.2"
                  r="2.2"
                  fill="#FFFFFF"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle cx="0" cy="0" r="1.3" fill="#F4E884" />
            </g>
          ))}
        </svg>
      );
  }
};

// High-fidelity Foliage Vector Components
export const FoliageVector = ({ id, color = '#2E4F32', scale = 1, className = '', style = {} }) => {
  switch (id) {
    case 'monstera':
      return (
        <div
          className={className}
          style={{
            width: `${120 * scale}px`,
            height: `${180 * scale}px`,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            filter: 'drop-shadow(0 10px 22px rgba(20,40,20,0.22))',
            ...style,
          }}
        >
          <img
            src="/assets/studio/ref-monstera.png"
            alt="Monstera Stem Cutout"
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
            viewBox="0 0 140 180"
            width={120 * scale}
            height={154 * scale}
            style={{ display: 'none' }}
          >
            <path d="M70 60 L70 175" stroke="#1F4027" strokeWidth="4.5" strokeLinecap="round" />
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

    case 'eucalyptus':
      return (
        <svg viewBox="0 0 110 180" width={92 * scale} height={150 * scale} className={className} style={{ filter: 'drop-shadow(0 6px 14px rgba(25,45,25,0.18))', ...style }}>
          <path d="M55 10 Q53 95 55 178" stroke="#3D5340" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          {[
            { y: 25, r: 14 },
            { y: 55, r: 18 },
            { y: 88, r: 21 },
            { y: 122, r: 23 },
          ].map((node, i) => (
            <g key={i}>
              <ellipse cx="36" cy={node.y} rx={node.r} ry={node.r * 0.85} fill={color} opacity="0.92" transform={`rotate(-18 36 ${node.y})`} />
              <ellipse cx="74" cy={node.y + 6} rx={node.r} ry={node.r * 0.85} fill={color} opacity="0.88" transform={`rotate(18 74 ${node.y + 6})`} />
              {/* Midrib leaf vein */}
              <line x1="28" y1={node.y} x2="48" y2={node.y} stroke="#55755A" strokeWidth="1" opacity="0.5" />
            </g>
          ))}
        </svg>
      );

    case 'fern':
      return (
        <svg viewBox="0 0 100 190" width={82 * scale} height={156 * scale} className={className} style={{ filter: 'drop-shadow(0 6px 14px rgba(25,45,25,0.18))', ...style }}>
          <path d="M50 10 Q48 100 50 188" stroke="#365337" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          {[...Array(12)].map((_, i) => (
            <g key={i}>
              <path
                d={`M50 ${22 + i * 13} Q${22 - i * 0.5} ${18 + i * 12} ${12 - (i > 8 ? (i - 8) * 4 : 0)} ${28 + i * 13}`}
                stroke={color}
                strokeWidth={5.5 - i * 0.25}
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M50 ${22 + i * 13} Q${78 + i * 0.5} ${18 + i * 12} ${88 + (i > 8 ? (i - 8) * 4 : 0)} ${28 + i * 13}`}
                stroke={color}
                strokeWidth={5.5 - i * 0.25}
                strokeLinecap="round"
                fill="none"
              />
            </g>
          ))}
        </svg>
      );

    case 'palm_foliage':
      return (
        <svg viewBox="0 0 130 170" width={105 * scale} height={138 * scale} className={className} style={{ filter: 'drop-shadow(0 8px 16px rgba(25,45,25,0.18))', ...style }}>
          <path d="M65 80 L65 168" stroke="#244A32" strokeWidth="3.8" strokeLinecap="round" />
          <g transform="translate(65,80)">
            {[-60, -45, -30, -15, 0, 15, 30, 45, 60].map((deg, i) => (
              <path
                key={i}
                d="M0 0 Q-4 -48 0 -76 Q4 -48 0 0 Z"
                fill={color}
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
        </svg>
      );

    default: // Ruscus, Ivy, Olive, Salal, Myrtle, Willow, Dusty Miller
      return (
        <svg viewBox="0 0 100 170" width={86 * scale} height={145 * scale} className={className} style={{ filter: 'drop-shadow(0 6px 14px rgba(25,45,25,0.18))', ...style }}>
          <path d="M50 18 Q48 95 50 168" stroke="#365038" strokeWidth="3" fill="none" strokeLinecap="round" />
          {[26, 50, 76, 102, 128].map((y, i) => (
            <g key={i}>
              <path
                d={`M50 ${y} Q18 ${y - 14} 16 ${y - 28} Q38 ${y - 20} 50 ${y}`}
                fill={color}
                stroke="#2B402D"
                strokeWidth="0.8"
              />
              <path
                d={`M50 ${y + 6} Q82 ${y - 8} 84 ${y - 22} Q62 ${y - 14} 50 ${y + 6}`}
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

// Luxury Bouquet Wrapping Back Layer
export const WrappingBack = ({ wrappingId = 'classic_kraft', width = 320, height = 400 }) => {
  return (
    <svg viewBox="0 0 320 400" width={width} height={height} style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        <filter id="wrapBackShad" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#3D2018" floodOpacity="0.22" />
        </filter>
        <linearGradient id="wrapFoldPaperGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Tall angled pleat background sheets */}
      <path
        d="M 25 120 L 160 30 L 295 120 L 225 390 L 95 390 Z"
        fill="#C9AB8B"
        filter="url(#wrapBackShad)"
      />
      <path
        d="M 25 120 L 160 30 L 295 120 L 225 390 L 95 390 Z"
        fill="url(#wrapFoldPaperGrad)"
      />
      {/* Delicate tissue liner backing */}
      <path
        d="M 50 140 L 160 60 L 270 140 L 210 380 L 110 380 Z"
        fill="#FAF6EE"
        opacity="0.85"
      />
    </svg>
  );
};

// Luxury Bouquet Wrapping Front Fold Paper
export const WrappingFront = ({ wrappingId = 'classic_kraft', width = 320, height = 400 }) => {
  return (
    <svg viewBox="0 0 320 400" width={width} height={height} style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        <filter id="wrapFrontShad" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#2E160E" floodOpacity="0.25" />
        </filter>
        <linearGradient id="frontPaperShine" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {/* Front cone envelope wrap */}
      <path
        d="M 55 220 Q 160 260 265 220 L 210 395 L 110 395 Z"
        fill="#C9AB8B"
        filter="url(#wrapFrontShad)"
      />
      <path
        d="M 55 220 Q 160 260 265 220 L 210 395 L 110 395 Z"
        fill="url(#frontPaperShine)"
      />
      {/* Diagonal lapel fold */}
      <path d="M 55 220 L 180 340 L 110 395 Z" fill="#BFA080" opacity="0.45" />
    </svg>
  );
};

// Hand-Tied Satin Ribbon Bow
export const RibbonBow = ({ ribbonId = 'satin_blush', scale = 1 }) => {
  return (
    <svg
      viewBox="0 0 140 120"
      width={140 * scale}
      height={120 * scale}
      style={{ display: 'block', overflow: 'visible', filter: 'drop-shadow(0 6px 12px rgba(86,29,43,0.25))' }}
    >
      {/* Tails */}
      <path d="M 58 55 Q 35 85 20 115" stroke="#B8596E" strokeWidth="12" strokeLinecap="round" fill="none" />
      <path d="M 82 55 Q 105 85 120 115" stroke="#B8596E" strokeWidth="12" strokeLinecap="round" fill="none" />
      {/* Loops */}
      <path
        d="M 70 50 C 40 25 15 35 25 55 C 35 70 65 55 70 50 Z"
        fill="#D48C9A"
        stroke="#8A1C24"
        strokeWidth="1"
      />
      <path
        d="M 70 50 C 100 25 125 35 115 55 C 105 70 75 55 70 50 Z"
        fill="#D48C9A"
        stroke="#8A1C24"
        strokeWidth="1"
      />
      {/* Center Knot */}
      <circle cx="70" cy="50" r="11" fill="#8A1C24" />
      <circle cx="68" cy="48" r="4" fill="#EFA4B2" opacity="0.6" />
    </svg>
  );
};
