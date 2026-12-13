import React, { useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayeredCakeScene, LayeredCupcakeScene, CupcakeIllustration } from './dessertAssets';
import { FlowerVector, RibbonBow } from './floralAssets';
import { FLOWERS_CONFIG } from '../../config/flowers.config';
import { WRAPPING_CONFIG } from '../../config/wrapping.config';

const INK = '#2A1E1B';

const HamperTreatVector = ({ id }) => {
  switch (id) {
    case 'truffle_box':
      return (
        <svg viewBox="0 0 64 56" width="58" height="50">
          <rect x="6" y="14" width="52" height="34" rx="4" fill="#561D2B" stroke={INK} strokeWidth="1.2" />
          <rect x="8" y="16" width="48" height="12" rx="2" fill="#3E121E" stroke={INK} strokeWidth="0.9" />
          <circle cx="19" cy="36" r="5" fill="#4A271B" stroke={INK} strokeWidth="0.8" />
          <circle cx="32" cy="36" r="5" fill="#6E3D28" stroke={INK} strokeWidth="0.8" />
          <circle cx="45" cy="36" r="5" fill="#4A271B" stroke={INK} strokeWidth="0.8" />
        </svg>
      );
    case 'macaron_tower':
      return (
        <svg viewBox="0 0 56 64" width="48" height="56">
          <g transform="translate(8, 30)">
            <ellipse cx="20" cy="14" rx="16" ry="6" fill="#EBBEBF" stroke={INK} strokeWidth="1" />
            <rect x="6" y="10" width="28" height="4" fill="#FFF7F2" stroke={INK} strokeWidth="0.8" />
            <ellipse cx="20" cy="8" rx="16" ry="6" fill="#F2CED0" stroke={INK} strokeWidth="1" />
          </g>
          <g transform="translate(10, 12)">
            <ellipse cx="18" cy="14" rx="14" ry="5.5" fill="#B8CBB5" stroke={INK} strokeWidth="1" />
            <rect x="6" y="10" width="24" height="4" fill="#F9F7F0" stroke={INK} strokeWidth="0.8" />
            <ellipse cx="18" cy="8" rx="14" ry="5.5" fill="#CDE0CA" stroke={INK} strokeWidth="1" />
          </g>
        </svg>
      );
    case 'chamomile_tin':
      return (
        <svg viewBox="0 0 54 68" width="46" height="58">
          <rect x="10" y="14" width="34" height="46" rx="4" fill="#7D967E" stroke={INK} strokeWidth="1.2" />
          <rect x="8" y="10" width="38" height="8" rx="3" fill="#C59A4B" stroke={INK} strokeWidth="1.1" />
          <rect x="14" y="25" width="26" height="22" rx="3" fill="#FAF7F0" stroke={INK} strokeWidth="0.8" />
          <circle cx="27" cy="36" r="4.5" fill="#F0C04E" stroke={INK} strokeWidth="0.8" />
        </svg>
      );
    case 'scented_candle':
      return (
        <svg viewBox="0 0 50 66" width="44" height="58">
          <rect x="12" y="22" width="26" height="36" rx="3" fill="#B57B4C" fillOpacity="0.85" stroke={INK} strokeWidth="1.2" />
          <ellipse cx="25" cy="24" rx="12" ry="3.5" fill="#FAF4E8" stroke={INK} strokeWidth="0.8" />
          <line x1="25" y1="24" x2="25" y2="17" stroke={INK} strokeWidth="1.1" />
          <path d="M 25 8 Q 29 14 25 18 Q 21 14 25 8 Z" fill="#F79B2D" />
        </svg>
      );
    case 'honey_jar':
      return (
        <svg viewBox="0 0 52 64" width="44" height="56">
          <rect x="11" y="20" width="30" height="36" rx="7" fill="#E6A538" stroke={INK} strokeWidth="1.2" />
          <path d="M 11 16 L 41 16 L 38 22 L 14 22 Z" fill="#FAF5EC" stroke={INK} strokeWidth="1" />
          <rect x="16" y="10" width="20" height="6" rx="2" fill="#C89B54" stroke={INK} strokeWidth="1" />
          <rect x="16" y="30" width="20" height="14" rx="2" fill="#FAF7F0" stroke={INK} strokeWidth="0.7" />
        </svg>
      );
    case 'shortbread_bundle':
    default:
      return (
        <svg viewBox="0 0 58 56" width="52" height="48">
          <ellipse cx="29" cy="40" rx="20" ry="7" fill="#DFC08D" stroke={INK} strokeWidth="1.1" />
          <ellipse cx="29" cy="33" rx="19" ry="7" fill="#E8CA98" stroke={INK} strokeWidth="1.1" />
          <ellipse cx="29" cy="26" rx="18" ry="7" fill="#F2D7A8" stroke={INK} strokeWidth="1.1" />
          <path d="M 10 33 Q 29 38 48 33" stroke="#9E7E5A" strokeWidth="2.2" fill="none" />
        </svg>
      );
  }
};

/**
 * Full Luxury Atelier Gift Hamper Box Composition
 */
export const CuratedHamperBoxScene = ({
  boxStyleId = 'keepsake_chest',
  boxColor = '#F8F5EE',
  wrappingId = 'ivory_matte',
  ribbonId = 'satin_blush',
  selectedFlowers = [],
  includeCake = true,
  cakeStyle = 'bento',
  cupcakeCount = 2,
  cupcakeFlavorId = 'strawberry_cream',
  selectedTreats = [],
  decorations = ['silk_ribbon', 'floral_garnish', 'message_tag'],
  topperText = 'Warmest Wishes',
  scale = 1,
}) => {
  const uid = useId().replace(/:/g, '');
  const wrapCfg = WRAPPING_CONFIG.find((w) => w.id === wrappingId) || WRAPPING_CONFIG[2];
  const isBasket = boxStyleId === 'woven_basket';
  const isHatbox = boxStyleId === 'hatbox_round';
  const isTray = boxStyleId === 'marble_tray_hamper';

  const hasRibbon = decorations.includes('silk_ribbon');
  const hasFlorals = decorations.includes('floral_garnish');
  const hasLights = decorations.includes('fairy_lights');
  const hasTag = decorations.includes('message_tag');

  // Flatten up to 5 botanical stems inside hamper corner
  const flowerSprites = [];
  selectedFlowers.forEach((f) => {
    const cfg = FLOWERS_CONFIG.find((fl) => fl.id === f.id);
    if (!cfg) return;
    for (let i = 0; i < Math.min(f.qty || 1, 3); i++) {
      if (flowerSprites.length < 5) flowerSprites.push(cfg);
    }
  });

  return (
    <div
      className="curated-hamper-scene"
      style={{
        position: 'relative',
        width: `${410 * scale}px`,
        maxWidth: '100%',
        aspectRatio: '410 / 420',
        margin: '0 auto',
        userSelect: 'none',
      }}
    >
      <svg viewBox="0 0 410 420" style={{ width: '100%', height: '100%', display: 'block', overflow: 'visible' }}>
        <defs>
          <filter id={`hamperShad-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#261710" floodOpacity="0.18" />
          </filter>
          <pattern id={`wicker-${uid}`} width="16" height="12" patternUnits="userSpaceOnUse">
            <rect width="16" height="12" fill="#C9A87C" />
            <path d="M 0 6 H 16 M 8 0 V 6 M 0 6 V 12" stroke="#8C673E" strokeWidth="1.2" opacity="0.65" />
          </pattern>
          <linearGradient id={`brassTrimH-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#BE9430" />
            <stop offset="50%" stopColor="#F5DDA0" />
            <stop offset="100%" stopColor="#997118" />
          </linearGradient>
        </defs>

        {/* Ground Shadow */}
        <ellipse cx="205" cy="382" rx="166" ry="22" fill="rgba(36, 24, 20, 0.18)" />

        {/* Back Open Lid / Vessel Back Rim */}
        {!isTray && !isHatbox && (
          <path
            d="M 48 164 L 68 88 L 342 88 L 362 164 Z"
            fill={isBasket ? '#B69367' : boxColor}
            stroke={INK}
            strokeWidth="1.4"
            strokeLinejoin="round"
            filter={`url(#hamperShad-${uid})`}
          />
        )}

        {/* Inner Box Cavity & Wrapping Paper Crinkle */}
        <path
          d={isHatbox ? 'M 65 215 A 140 42 0 1 1 345 215 A 140 42 0 1 1 65 215' : 'M 52 168 L 358 168 L 344 268 L 66 268 Z'}
          fill={wrapCfg.backColor}
          stroke={INK}
          strokeWidth="1.2"
        />
        {/* Decorative tissue peaks inside liner */}
        <path
          d="M 60 170 L 95 140 L 145 162 L 205 134 L 265 160 L 315 142 L 350 170 Z"
          fill={wrapCfg.linerColor || '#FAF7F0'}
          stroke={wrapCfg.edgeColor}
          strokeWidth="1"
          opacity="0.92"
        />

        {/* Subtle Fairy Lights String */}
        {hasLights && (
          <g>
            <path d="M 64 166 Q 205 198 346 166" stroke="#D1A94E" strokeWidth="1.1" strokeDasharray="3,4" fill="none" />
            {[86, 140, 205, 270, 324].map((x, idx) => (
              <g key={idx} transform={`translate(${x}, ${idx === 2 ? 182 : idx === 1 || idx === 3 ? 178 : 170})`}>
                <circle cx="0" cy="0" r="6" fill="#FFE67A" opacity="0.45" />
                <circle cx="0" cy="0" r="2.5" fill="#FFFDF2" />
              </g>
            ))}
          </g>
        )}
      </svg>

      {/* LAYER 2: CURATED ITEMS NESTLED INSIDE VESSEL */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {/* Left/Back Botanical Bouquet Cluster */}
        <AnimatePresence>
          {flowerSprites.map((fl, idx) => {
            const offsets = [
              { left: '16%', top: '23%', rot: -22 },
              { left: '25%', top: '18%', rot: -8 },
              { left: '34%', top: '20%', rot: 10 },
              { left: '20%', top: '30%', rot: -15 },
              { left: '30%', top: '28%', rot: 14 },
            ];
            const pos = offsets[idx % offsets.length];
            return (
              <div
                key={`${fl.id}-${idx}`}
                style={{
                  position: 'absolute',
                  left: pos.left,
                  top: pos.top,
                  transform: `rotate(${pos.rot}deg)`,
                  zIndex: 8 + idx,
                }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, y: 12 }}
                  animate={{ opacity: 1, scale: 0.85, y: 0 }}
                  exit={{ opacity: 0, scale: 0.4 }}
                >
                  <FlowerVector id={fl.id} color={fl.color} washColor={fl.washColor} scale={0.9} withStem={true} />
                </motion.div>
              </div>
            );
          })}
        </AnimatePresence>

        {/* Optional Celebration Cake inside Hamper */}
        {includeCake && (
          <div
            style={{
              position: 'absolute',
              left: '43%',
              top: '26%',
              width: '140px',
              zIndex: 14,
              transform: 'scale(0.46)',
              transformOrigin: 'top center',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <LayeredCakeScene
                styleId={cakeStyle}
                creamId="strawberry_cream"
                spongeId="red_velvet"
                toppings={['strawberries']}
                floralDecor={['rose']}
                cakeMessage={{ text: '', curved: true }}
                candleCount={0}
              />
            </motion.div>
          </div>
        )}

        {/* Cupcakes Nestled Front-Right */}
        {Array.from({ length: Math.min(cupcakeCount, 4) }, (_, idx) => (
          <motion.div
            key={`hcup-${idx}`}
            initial={{ opacity: 0, y: -10, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            style={{
              position: 'absolute',
              left: `${55 + idx * 9}%`,
              top: `${42 + (idx % 2) * 5}%`,
              zIndex: 16 + idx,
            }}
          >
            <CupcakeIllustration
              cupcake={{
                frostingId: cupcakeFlavorId,
                pipingStyle: idx % 2 === 0 ? 'rosette' : 'swirl',
                toppingId: idx % 2 === 0 ? 'cherries' : 'strawberries',
                linerColor: '#F8F4EC',
              }}
              index={idx}
              scale={0.68}
            />
          </motion.div>
        ))}

        {/* Artisan Treat Additions */}
        <AnimatePresence>
          {selectedTreats.slice(0, 4).map((treatId, idx) => {
            const spots = [
              { left: '16%', top: '46%' },
              { left: '34%', top: '49%' },
              { left: '66%', top: '34%' },
              { left: '75%', top: '47%' },
            ];
            const pos = spots[idx % spots.length];
            return (
              <motion.div
                key={treatId}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                style={{
                  position: 'absolute',
                  left: pos.left,
                  top: pos.top,
                  zIndex: 18 + idx,
                }}
              >
                <HamperTreatVector id={treatId} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* LAYER 3: FRONT VESSEL WALL, SCATTERED PETALS, RIBBON & TAG */}
      <svg
        viewBox="0 0 410 420"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 25 }}
      >
        {isTray ? (
          /* Marble & Brass Gallery Tray Front Lip */
          <g filter={`url(#hamperShad-${uid})`}>
            <ellipse cx="205" cy="314" rx="176" ry="40" fill={`url(#brassTrimH-${uid})`} stroke={INK} strokeWidth="1.3" />
            <ellipse cx="205" cy="310" rx="170" ry="35" fill={boxColor} stroke={INK} strokeWidth="1" />
            <path d="M 28 298 C 12 298 10 320 28 320 L 42 320" stroke={`url(#brassTrimH-${uid})`} strokeWidth="5.5" fill="none" strokeLinecap="round" />
            <path d="M 382 298 C 398 298 400 320 382 320 L 368 320" stroke={`url(#brassTrimH-${uid})`} strokeWidth="5.5" fill="none" strokeLinecap="round" />
          </g>
        ) : isHatbox ? (
          /* Couture Cylindrical Hatbox Front Body */
          <g filter={`url(#hamperShad-${uid})`}>
            <path
              d="M 65 224 A 140 42 0 0 0 345 224 L 345 344 A 140 42 0 0 1 65 344 Z"
              fill={boxColor}
              stroke={INK}
              strokeWidth="1.4"
            />
            <path d="M 65 232 A 140 42 0 0 0 345 232" fill="none" stroke={`url(#brassTrimH-${uid})`} strokeWidth="3" />
          </g>
        ) : (
          /* Keepsake Chest / Woven Willow Front Wall */
          <g filter={`url(#hamperShad-${uid})`}>
            <path
              d="M 52 246 L 358 246 L 344 374 L 66 374 Z"
              fill={isBasket ? `url(#wicker-${uid})` : boxColor}
              stroke={INK}
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            {/* Front beveled trim */}
            <rect x="46" y="240" width="318" height="15" rx="4" fill={isBasket ? '#A88255' : boxColor} stroke={INK} strokeWidth="1.3" />
            <line x1="66" y1="262" x2="344" y2="262" stroke={`url(#brassTrimH-${uid})`} strokeWidth="2" opacity="0.85" />
          </g>
        )}

        {/* Scattered botanical rose petals along rim */}
        {hasFlorals && (
          <g opacity="0.9">
            {[
              { x: 96, y: 248, c: '#D64161', r: -20 },
              { x: 118, y: 254, c: '#F39CB2', r: 15 },
              { x: 294, y: 252, c: '#D64161', r: 24 },
              { x: 316, y: 246, c: '#6E8B78', r: -12 },
            ].map((p, i) => (
              <ellipse key={i} cx={p.x} cy={p.y} rx="7" ry="4.5" fill={p.c} stroke={INK} strokeWidth="0.7" transform={`rotate(${p.r} ${p.x} ${p.y})`} />
            ))}
          </g>
        )}

        {/* Inscribed Calligraphy Gift Tag */}
        {hasTag && topperText && (
          <g transform="translate(205, 344)">
            <rect x="-78" y="-14" width="156" height="28" rx="14" fill="#FAF7F0" stroke={`url(#brassTrimH-${uid})`} strokeWidth="1.5" />
            <text x="0" y="5" textAnchor="middle" fontFamily="DM Serif Display, serif" fontSize="12" fill="#561D2B">
              {topperText.slice(0, 22)}
            </text>
          </g>
        )}
      </svg>

      {/* Hand-Tied Ribbon Across Vessel Front */}
      {hasRibbon && (
        <div
          style={{
            position: 'absolute',
            bottom: isTray ? '40px' : '54px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 30,
            pointerEvents: 'none',
          }}
        >
          <RibbonBow ribbonId={ribbonId} scale={0.82 * scale} />
        </div>
      )}
    </div>
  );
};

/**
 * Presentation Stand Wrapper for CakeMaker & CupcakeMaker Step 4 & GiftReveal
 */
export const HamperScene = ({
  hamperConfig = {},
  dessertType = 'cake', // 'cake' | 'cupcake' | 'hamper'
  cakeData = {},
  cupcakeData = {},
  scale = 1,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');

  if (dessertType === 'hamper') {
    return <CuratedHamperBoxScene {...hamperConfig} scale={scale} />;
  }

  const {
    styleId = 'pedestal_stand',
    standColor = '#F8F5EE',
    boxColor,
    topperText = 'Happy Birthday',
    decorations = ['silk_ribbon', 'floral_garnish'],
  } = hamperConfig;

  const activeColor = standColor || boxColor || '#F8F5EE';
  const hasGlassDome = decorations.includes('glass_dome');
  const hasRibbon = decorations.includes('silk_ribbon');
  const hasFlorals = decorations.includes('floral_garnish');
  const hasFairyLights = decorations.includes('fairy_lights');
  const isTray = styleId === 'marble_gold_tray' || styleId === 'artisan_wood_board';

  return (
    <div
      className={`presentation-stand-scene ${className}`}
      style={{
        position: 'relative',
        width: `${400 * scale}px`,
        maxWidth: '100%',
        height: `${450 * scale}px`,
        margin: '0 auto',
        userSelect: 'none',
      }}
    >
      <svg viewBox="0 0 400 450" style={{ width: '100%', height: '100%', display: 'block', overflow: 'visible' }}>
        <defs>
          <filter id={`standSh-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#261710" floodOpacity="0.18" />
          </filter>
          <linearGradient id={`goldB-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#BE9430" />
            <stop offset="50%" stopColor="#F5DDA0" />
            <stop offset="100%" stopColor="#997118" />
          </linearGradient>
        </defs>

        {isTray ? (
          <g filter={`url(#standSh-${uid})`}>
            <ellipse cx="200" cy="378" rx="178" ry="38" fill={`url(#goldB-${uid})`} stroke={INK} strokeWidth="1.2" />
            <ellipse cx="200" cy="374" rx="172" ry="34" fill={activeColor} stroke={INK} strokeWidth="1" />
            <path d="M 22 362 C 8 362 8 384 22 384 L 36 384" stroke={`url(#goldB-${uid})`} strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M 378 362 C 392 362 392 384 378 384 L 364 384" stroke={`url(#goldB-${uid})`} strokeWidth="5" fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g filter={`url(#standSh-${uid})`}>
            <ellipse cx="200" cy="416" rx="88" ry="16" fill={activeColor} stroke={INK} strokeWidth="1.2" />
            <path d="M 184 360 C 184 384 176 400 178 414 L 222 414 C 224 400 216 384 216 360 Z" fill={activeColor} stroke={INK} strokeWidth="1.2" />
            <ellipse cx="200" cy="360" rx="172" ry="34" fill={`url(#goldB-${uid})`} stroke={INK} strokeWidth="1.2" />
            <ellipse cx="200" cy="356" rx="166" ry="30" fill={activeColor} />
          </g>
        )}

        {hasFlorals && (
          <g opacity="0.88">
            <ellipse cx="92" cy="366" rx="8" ry="5" fill="#D64161" stroke={INK} strokeWidth="0.7" transform="rotate(-18 92 366)" />
            <ellipse cx="114" cy="374" rx="6" ry="4" fill="#F39CB2" stroke={INK} strokeWidth="0.7" />
            <ellipse cx="288" cy="372" rx="7" ry="4.5" fill="#D64161" stroke={INK} strokeWidth="0.7" transform="rotate(20 288 372)" />
            <ellipse cx="312" cy="365" rx="6.5" ry="4" fill="#6E8B78" stroke={INK} strokeWidth="0.7" />
          </g>
        )}

        {hasFairyLights && (
          <g>
            <path d="M 62 364 Q 200 398 338 364" stroke="#E0BE70" strokeWidth="1.2" strokeDasharray="3,5" fill="none" />
            {[95, 148, 200, 252, 305].map((x, i) => (
              <circle key={i} cx={x} cy={i === 2 ? 381 : i === 1 || i === 3 ? 377 : 368} r="4" fill="#FFF39E" />
            ))}
          </g>
        )}
      </svg>

      {/* Nested Cake or Cupcake Stand */}
      <div
        style={{
          position: 'absolute',
          top: dessertType === 'cake' ? '14px' : '-10px',
          left: '50%',
          transform: 'translateX(-50%) scale(0.84)',
          transformOrigin: 'top center',
          zIndex: 10,
          width: '360px',
        }}
      >
        {dessertType === 'cake' ? (
          <LayeredCakeScene
            {...cakeData}
            glassDome={hasGlassDome}
            scale={1}
          />
        ) : (
          <LayeredCupcakeScene
            standSize={cupcakeData.standSize || cupcakeData.boxSize || 6}
            boxSize={cupcakeData.standSize || cupcakeData.boxSize || 6}
            packagingId={cupcakeData.packagingId}
            cupcakes={cupcakeData.cupcakes || []}
            scale={0.92}
          />
        )}
      </div>

      {/* Inscribed Tag + Silk Bow */}
      <svg
        viewBox="0 0 400 450"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 20 }}
      >
        {topperText && (
          <g transform="translate(200, 32)">
            <rect x="-88" y="-16" width="176" height="32" rx="16" fill="#FAF7F0" stroke={`url(#goldB-${uid})`} strokeWidth="1.6" />
            <text x="0" y="5" textAnchor="middle" fontFamily="DM Serif Display, serif" fontSize="13.5" fill="#561D2B">
              {topperText.slice(0, 24)}
            </text>
          </g>
        )}
      </svg>

      {hasRibbon && (
        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 25,
            pointerEvents: 'none',
          }}
        >
          <RibbonBow ribbonId="satin_blush" scale={0.75 * scale} />
        </div>
      )}
    </div>
  );
};
