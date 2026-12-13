import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FlowerVector,
  FoliageVector,
  FoliageForegroundSprig,
  WrappingBack,
  WrappingFront,
  RibbonBow,
} from './floralAssets';
import { FLOWERS_CONFIG, BOUQUET_STYLES_CONFIG } from '../../config/flowers.config';
import { FOLIAGE_CONFIG } from '../../config/foliage.config';
import { WRAPPING_CONFIG, RIBBONS_CONFIG } from '../../config/wrapping.config';
import { NOTE_CARDS_CONFIG } from '../../config/letterPapers.config';

// Deterministic Pseudo-Random Generator (Mulberry32)
function pseudoRandom(seed) {
  let t = (seed += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export const LayeredBouquetScene = ({
  flowers = [], // [{ id, qty, colorVariant? }]
  foliageId = 'eucalyptus',
  wrappingId = 'classic_kraft',
  ribbonId = 'satin_blush',
  arrangementStyle = 'round', // 'round' | 'loose_garden' | 'compact' | 'premium'
  bouquetSize = 1, // 0.88 petite, 1 classic, 1.1 luxury
  seed = 42,
  interactive = true,
  animateBloom = false,
  note = null,
  scale = 1,
  className = '',
}) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeFoliage = useMemo(
    () => FOLIAGE_CONFIG.find((f) => f.id === foliageId) || FOLIAGE_CONFIG[0],
    [foliageId]
  );
  const activeWrapping = useMemo(
    () => WRAPPING_CONFIG.find((w) => w.id === wrappingId) || WRAPPING_CONFIG[0],
    [wrappingId]
  );
  const activeRibbon = useMemo(
    () => RIBBONS_CONFIG.find((r) => r.id === ribbonId) || RIBBONS_CONFIG[0],
    [ribbonId]
  );
  const activeStyle = useMemo(
    () => BOUQUET_STYLES_CONFIG.find((s) => s.id === arrangementStyle) || BOUQUET_STYLES_CONFIG[0],
    [arrangementStyle]
  );
  const activeNoteCard = useMemo(
    () => NOTE_CARDS_CONFIG.find((c) => c.id === note?.cardStyle) || NOTE_CARDS_CONFIG[1],
    [note?.cardStyle]
  );

  // Flatten stems into ordered individual flowers, interleaving varieties for balanced colour spread
  const flattenedFlowers = useMemo(() => {
    const groups = flowers
      .filter((item) => item && item.qty > 0)
      .map((item) => {
        const config = FLOWERS_CONFIG.find((f) => f.id === item.id);
        if (!config) return [];
        const variant = config.colorVariants?.find((v) => v.id === item.colorVariant);
        return Array.from({ length: item.qty }, (_, i) => ({
          ...config,
          variantColor: variant?.color || config.color,
          variantWash: variant?.wash || config.washColor,
          key: `${item.id}-${i}`,
        }));
      });

    // Interleave stems round-robin so matching species aren't clumped on one side
    const interleaved = [];
    const maxLen = Math.max(0, ...groups.map((g) => g.length));
    for (let i = 0; i < maxLen; i++) {
      for (const group of groups) {
        if (group[i]) interleaved.push(group[i]);
      }
    }
    return interleaved;
  }, [flowers]);

  // Deterministic Botanical Cluster Positioning Engine
  // Ensures stems anchor inward toward the wrap gather point so heads NEVER float detached
  const stemLayouts = useMemo(() => {
    const total = flattenedFlowers.length;
    if (total === 0) return [];

    let currentSeed = seed;
    const rand = () => {
      currentSeed += 17;
      return pseudoRandom(currentSeed);
    };

    const spreadDeg = activeStyle.spreadAngle;
    const radX = activeStyle.radiusX;
    const radY = activeStyle.radiusY;

    return flattenedFlowers.map((flower, index) => {
      // Arrange in 2 natural concentric arcs (back tall dome + front lush collar)
      const isFrontRow = index % 2 === 1 && total > 3;
      const rowProgress = total === 1 ? 0.5 : index / (total - 1);

      // Gentle jitter keeping natural botanical symmetry
      const jitterAngle = (rand() - 0.5) * 10;
      const baseAngle = (rowProgress - 0.5) * spreadDeg + jitterAngle;
      const rad = (baseAngle * Math.PI) / 180;

      // Height elevation inside bouquet cone (lower flowers closer to rim, center blooms taller)
      const domeCurve = Math.cos((rowProgress - 0.5) * Math.PI * 0.9);
      const rowOffset = isFrontRow ? 26 : -10;
      const radiusDist = (isFrontRow ? radX * 0.72 : radX) * (0.78 + rand() * 0.24);

      const x = Math.sin(rad) * radiusDist;
      const y = -domeCurve * radY + rowOffset + (rand() - 0.5) * 14 - 46;

      // Natural stem angle radiating from wrap throat (pivot bottom center)
      const rot = baseAngle * 0.62 + (rand() - 0.5) * 8;
      const itemScale = (0.86 + domeCurve * 0.16 + (rand() - 0.5) * 0.08) * bouquetSize;
      const zIndex = isFrontRow ? 28 + Math.round(rowProgress * 4) : 16 + Math.round(domeCurve * 8);

      return {
        ...flower,
        x,
        y,
        rot,
        scale: itemScale,
        zIndex,
        delay: animateBloom ? index * 0.07 : 0,
      };
    });
  }, [flattenedFlowers, seed, animateBloom, activeStyle, bouquetSize]);

  const handlePointerMove = (e) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: px * 10, y: py * -10 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const effScale = scale;

  return (
    <div
      className={`bouquet-scene-container ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        position: 'relative',
        width: `${350 * effScale}px`,
        maxWidth: '100%',
        height: `${450 * effScale}px`,
        margin: '0 auto',
        perspective: '1100px',
        userSelect: 'none',
      }}
    >
      {/* Subtle Paper Watermark */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: `translate(-50%, -50%) translate3d(${tilt.x * -0.4}px, ${tilt.y * -0.4}px, 0)`,
          fontFamily: 'DM Serif Display, Cormorant Garamond, serif',
          fontSize: `${104 * effScale}px`,
          color: '#561D2B',
          opacity: 0.035,
          letterSpacing: '8px',
          pointerEvents: 'none',
          zIndex: 1,
          lineHeight: 1,
        }}
      >
        ATELIER
      </div>

      {/* Main 2.5D Tilting Rig */}
      <div
        className="bouquet-scene-rig"
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
          transition: 'transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Studio Soft Ground Shadow */}
        <div
          style={{
            position: 'absolute',
            bottom: '8px',
            left: '50%',
            width: `${170 * effScale}px`,
            height: '20px',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at 50% 50%, rgba(42, 22, 18, 0.22) 0%, rgba(42, 22, 18, 0) 72%)',
            transform: 'translateX(-50%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* Layer 1: Back Wrapping Paper Sheet */}
        <div
          style={{
            position: 'absolute',
            bottom: '12px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 5,
            pointerEvents: 'none',
          }}
        >
          <motion.div
            key={`wrap-back-${activeWrapping.id}`}
            initial={{ opacity: 0.85, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            <WrappingBack wrappingId={activeWrapping.id} width={310 * effScale} height={388 * effScale} />
          </motion.div>
        </div>

        {/* Layer 2: Background Foliage Sprigs Framing the Cone */}
        <div
          style={{
            position: 'absolute',
            bottom: `${175 * effScale}px`,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        >
          <motion.div
            key={`foliage-${activeFoliage.id}`}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <div style={{ position: 'absolute', left: `${-112 * effScale}px`, top: `${-65 * effScale}px`, transform: 'rotate(-30deg)' }}>
              <FoliageVector id={activeFoliage.id} color={activeFoliage.color} scale={effScale * 0.88} />
            </div>
            <div style={{ position: 'absolute', left: `${-46 * effScale}px`, top: `${-96 * effScale}px`, transform: 'rotate(-4deg)' }}>
              <FoliageVector id={activeFoliage.id} color={activeFoliage.color} scale={effScale * 0.98} />
            </div>
            <div style={{ position: 'absolute', left: `${22 * effScale}px`, top: `${-66 * effScale}px`, transform: 'rotate(30deg)' }}>
              <FoliageVector id={activeFoliage.id} color={activeFoliage.color} scale={effScale * 0.88} />
            </div>
          </motion.div>
        </div>

        {/* Layer 3: Individual Ink & Watercolour Flowers with Connected Stems */}
        <div
          style={{
            position: 'absolute',
            bottom: `${160 * effScale}px`,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 20,
            width: '1px',
            height: '1px',
          }}
        >
          <AnimatePresence>
            {stemLayouts.map((stem) => (
              <motion.div
                key={stem.key}
                initial={{ opacity: 0, scale: 0.45, y: 24 }}
                animate={{ opacity: 1, scale: stem.scale * effScale, y: 0 }}
                exit={{ opacity: 0, scale: 0.35, y: 18 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 22,
                  delay: stem.delay,
                }}
                style={{
                  position: 'absolute',
                  left: `${stem.x * effScale - 40 * effScale}px`,
                  top: `${stem.y * effScale - 44 * effScale}px`,
                  rotate: `${stem.rot}deg`,
                  zIndex: stem.zIndex,
                  transformOrigin: '50% 85%',
                  pointerEvents: 'none',
                }}
              >
                <FlowerVector
                  id={stem.id}
                  color={stem.variantColor}
                  washColor={stem.variantWash}
                  scale={1}
                  withStem={true}
                />
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Clean editorial empty state */}
          {stemLayouts.length === 0 && (
            <div
              style={{
                position: 'absolute',
                top: '-75px',
                left: '-105px',
                width: '210px',
                textAlign: 'center',
                padding: '14px 16px',
                background: 'rgba(255,255,255,0.92)',
                borderRadius: '14px',
                border: '1px dashed #B8596E',
                color: '#561D2B',
                fontSize: '0.82rem',
                fontWeight: 600,
                boxShadow: '0 8px 20px rgba(86,29,43,0.08)',
              }}
            >
              Select 1 to 12 botanical blooms to begin composing
            </div>
          )}
        </div>

        {/* Layer 3.5: Foreground Interstitial Foliage Sprig (frames lower bloom rim) */}
        {stemLayouts.length > 0 && (
          <div
            style={{
              position: 'absolute',
              bottom: `${146 * effScale}px`,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 34,
              pointerEvents: 'none',
            }}
          >
            <FoliageForegroundSprig
              color={activeFoliage.accentColor || '#4E6E4F'}
              accent={activeFoliage.color}
              scale={effScale * 0.92}
            />
          </div>
        )}

        {/* Layer 4: Front Overlapping Wrapping Fold */}
        <div
          style={{
            position: 'absolute',
            bottom: '12px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 40,
            pointerEvents: 'none',
          }}
        >
          <motion.div
            key={`wrap-front-${activeWrapping.id}`}
            initial={{ opacity: 0.85, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <WrappingFront wrappingId={activeWrapping.id} width={310 * effScale} height={388 * effScale} />
          </motion.div>
        </div>

        {/* Layer 5: Hand-Tied Ribbon & Bow */}
        <div
          style={{
            position: 'absolute',
            bottom: `${32 * effScale}px`,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 50,
            pointerEvents: 'none',
          }}
        >
          <motion.div
            key={`ribbon-${activeRibbon.id}`}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          >
            <RibbonBow ribbonId={activeRibbon.id} scale={effScale} />
          </motion.div>
        </div>

        {/* Attached Keepsake Note Card Tag */}
        {note && note.text && (
          <motion.div
            initial={{ opacity: 0, rotate: -10, scale: 0.9 }}
            animate={{ opacity: 1, rotate: -5, scale: 1 }}
            style={{
              position: 'absolute',
              bottom: `${72 * effScale}px`,
              right: `${-6 * effScale}px`,
              maxWidth: `${156 * effScale}px`,
              padding: '10px 12px',
              background: activeNoteCard.bg,
              border: `1px solid ${activeNoteCard.border || '#D6CEBE'}`,
              borderRadius: '8px',
              boxShadow: '0 8px 18px rgba(36, 28, 27, 0.14)',
              zIndex: 55,
              fontSize: `${0.78 * effScale}rem`,
              fontFamily: note.font || 'Caveat, cursive',
              color: activeNoteCard.text,
              lineHeight: 1.35,
              wordBreak: 'break-word',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                fontSize: '0.6rem',
                fontFamily: 'DM Sans, sans-serif',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: '#B8596E',
                fontWeight: 700,
                marginBottom: '2px',
              }}
            >
              Personal Note
            </div>
            {note.text.slice(0, 82)}
            {note.text.length > 82 ? '...' : ''}
          </motion.div>
        )}
      </div>
    </div>
  );
};
