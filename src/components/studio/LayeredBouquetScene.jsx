import React, { useState, useMemo } from 'react';
import { FlowerVector, FoliageVector, WrappingBack, WrappingFront, RibbonBow } from './floralAssets';
import { FLOWERS_CONFIG } from '../../config/flowers.config';
import { FOLIAGE_CONFIG } from '../../config/foliage.config';
import { WRAPPING_CONFIG, RIBBONS_CONFIG } from '../../config/wrapping.config';

// Deterministic Pseudo-Random Generator (Mulberry32)
function pseudoRandom(seed) {
  let t = (seed += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export const LayeredBouquetScene = ({
  flowers = [], // array of { id, qty }
  foliageId = 'eucalyptus',
  wrappingId = 'classic_kraft',
  ribbonId = 'satin_blush',
  seed = 42,
  interactive = true,
  animateBloom = false,
  note = null,
  scale = 1,
  className = '',
}) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeFoliage = useMemo(
    () => FOLIAGE_CONFIG.find(f => f.id === foliageId) || FOLIAGE_CONFIG[0],
    [foliageId]
  );
  const activeWrapping = useMemo(
    () => WRAPPING_CONFIG.find(w => w.id === wrappingId) || WRAPPING_CONFIG[0],
    [wrappingId]
  );
  const activeRibbon = useMemo(
    () => RIBBONS_CONFIG.find(r => r.id === ribbonId) || RIBBONS_CONFIG[0],
    [ribbonId]
  );

  // Flatten stems into individual flower items
  const flattenedFlowers = useMemo(() => {
    const list = [];
    flowers.forEach(item => {
      const config = FLOWERS_CONFIG.find(f => f.id === item.id);
      if (config) {
        for (let i = 0; i < item.qty; i++) {
          list.push({ ...config, key: `${item.id}-${i}` });
        }
      }
    });
    return list;
  }, [flowers]);

  // Compute deterministic positions in a natural botanical fan/dome
  const stemLayouts = useMemo(() => {
    const total = flattenedFlowers.length;
    if (total === 0) return [];

    let currentSeed = seed;
    const rand = () => {
      currentSeed += 13;
      return pseudoRandom(currentSeed);
    };

    return flattenedFlowers.map((flower, index) => {
      // Natural botanical fan distribution
      const progress = total === 1 ? 0.5 : index / (total - 1);
      // Base angle spread from -42 deg to +42 deg
      const baseAngle = -40 + progress * 80 + (rand() - 0.5) * 14;
      
      // Radius / height elevation
      // Center flowers sit higher, flank flowers sit lower
      const arcFactor = Math.cos((progress - 0.5) * Math.PI);
      const elevation = 60 + arcFactor * 70 + (rand() - 0.5) * 25;
      
      const x = Math.sin((baseAngle * Math.PI) / 180) * (110 + (rand() - 0.5) * 40);
      const y = -elevation + (rand() - 0.5) * 20;
      const rot = baseAngle * 0.75 + (rand() - 0.5) * 12;
      const itemScale = 0.88 + arcFactor * 0.2 + (rand() - 0.5) * 0.1;
      const zIndex = Math.round(elevation + 10);

      return {
        ...flower,
        x,
        y,
        rot,
        scale: itemScale,
        zIndex,
        delay: animateBloom ? index * 0.08 : 0,
      };
    });
  }, [flattenedFlowers, seed, animateBloom]);

  // 2.5D Parallax Pointer tilt handler
  const handlePointerMove = (e) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: px * 14, y: py * -14 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      className={`bouquet-scene-container ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        position: 'relative',
        width: `${360 * scale}px`,
        height: `${460 * scale}px`,
        margin: '0 auto',
        perspective: '1200px',
        userSelect: 'none',
      }}
    >
      {/* 1. EDITORIAL BACKGROUND WATERMARK (Brocksbushes inspired prestige typography) */}
      <div
        style={{
          position: 'absolute',
          top: '35%',
          left: '50%',
          transform: `translate(-50%, -50%) translate3d(${tilt.x * -0.4}px, ${tilt.y * -0.4}px, -100px)`,
          fontFamily: 'DM Serif Display, Cormorant Garamond, serif',
          fontSize: `${130 * scale}px`,
          fontWeight: 400,
          color: '#561D2B',
          opacity: 0.045,
          letterSpacing: '8px',
          pointerEvents: 'none',
          zIndex: 1,
          lineHeight: 1,
        }}
      >
        BLOOM
      </div>

      {/* 2. BACKGROUND FLOATING BOTANICAL PARTICLES (Soft focus, slower drift) */}
      <div
        className="bokeh-background-particle"
        style={{
          position: 'absolute',
          top: '15%',
          left: '10%',
          transform: `translate3d(${tilt.x * -0.6}px, ${tilt.y * -0.6}px, -60px)`,
          zIndex: 2,
        }}
      >
        <span style={{ fontSize: '1.4rem', opacity: 0.7 }}>🌸</span>
      </div>
      <div
        className="bokeh-background-particle"
        style={{
          position: 'absolute',
          top: '25%',
          right: '8%',
          transform: `translate3d(${tilt.x * -0.5}px, ${tilt.y * -0.5}px, -50px)`,
          zIndex: 2,
        }}
      >
        <span style={{ fontSize: '1.1rem', opacity: 0.65 }}>🍃</span>
      </div>

      {/* 3. 2.5D TILTING HERO RIG WITH ORGANIC CONTINUOUS DRIFT */}
      <div
        className="bouquet-scene-rig organic-float"
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
          transition: 'transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Soft Dynamic Contact Shadow on Studio Table Plane */}
        <div
          style={{
            position: 'absolute',
            bottom: '4px',
            left: '50%',
            width: '180px',
            height: '24px',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at 50% 50%, rgba(42, 16, 22, 0.3) 0%, rgba(42, 16, 22, 0) 70%)',
            transform: `translateX(-50%) translate3d(${tilt.x * -0.8}px, ${tilt.y * -0.5}px, -40px) scale(${1 + Math.abs(tilt.x) * 0.01})`,
            pointerEvents: 'none',
            zIndex: 3,
            filter: 'blur(4px)',
          }}
        />

        {/* Layer 1: Wrapping Back Paper */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '50%',
            transform: 'translateX(-50%) translateZ(-30px)',
            zIndex: 5,
            pointerEvents: 'none',
          }}
        >
          <WrappingBack wrappingId={activeWrapping.id} width={320 * scale} height={400 * scale} />
        </div>

        {/* Layer 2: Foliage Sprigs (behind blooms, fanned outwards with organic depth) */}
        <div
          style={{
            position: 'absolute',
            bottom: '180px',
            left: '50%',
            zIndex: 10,
            transform: 'translateX(-50%) translateZ(-15px)',
            pointerEvents: 'none',
          }}
        >
          {/* Left Foliage frond */}
          <div style={{ position: 'absolute', left: '-110px', top: '-60px', transform: 'rotate(-32deg) scale(0.95)' }}>
            <FoliageVector id={activeFoliage.id} color={activeFoliage.color} scale={scale * 0.9} />
          </div>
          {/* Center Foliage frond */}
          <div style={{ position: 'absolute', left: '-40px', top: '-90px', transform: 'scale(1.05)' }}>
            <FoliageVector id={activeFoliage.id} color={activeFoliage.color} scale={scale} />
          </div>
          {/* Right Foliage frond */}
          <div style={{ position: 'absolute', left: '30px', top: '-60px', transform: 'rotate(32deg) scale(0.95)' }}>
            <FoliageVector id={activeFoliage.id} color={activeFoliage.color} scale={scale * 0.9} />
          </div>
        </div>

        {/* Layer 3: Dynamic Flowers (Layered Stems with deterministic botanical fan) */}
        <div
          style={{
            position: 'absolute',
            bottom: '220px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 20,
            width: '1px',
            height: '1px',
          }}
        >
          {stemLayouts.map((stem) => (
            <div
              key={stem.key}
              className={`stem-item ${animateBloom ? 'bloom-pop-in' : ''}`}
              style={{
                position: 'absolute',
                left: `${stem.x}px`,
                top: `${stem.y}px`,
                transform: `rotate(${stem.rot}deg) scale(${stem.scale * scale})`,
                zIndex: stem.zIndex,
                animationDelay: `${stem.delay}s`,
                transformOrigin: '50% 90%',
                transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                filter: 'drop-shadow(0 6px 12px rgba(86,29,43,0.18))',
              }}
            >
              <FlowerVector id={stem.id} color={stem.color} scale={1} />
            </div>
          ))}

          {/* Empty state hint if no flowers selected */}
          {stemLayouts.length === 0 && (
            <div
              style={{
                position: 'absolute',
                top: '-50px',
                left: '-90px',
                width: '180px',
                textAlign: 'center',
                padding: '12px 16px',
                background: 'rgba(255,255,255,0.88)',
                backdropFilter: 'blur(8px)',
                borderRadius: '16px',
                border: '1.5px dashed #D48C9A',
                color: '#8A1C24',
                fontSize: '0.85rem',
                fontWeight: '600',
                boxShadow: '0 8px 24px rgba(86,29,43,0.08)',
              }}
            >
              🌸 Select 1 to 12 blooms to arrange your bouquet
            </div>
          )}
        </div>

        {/* Layer 4: Wrapping Front Fold Paper */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '50%',
            transform: 'translateX(-50%) translateZ(25px)',
            zIndex: 40,
            pointerEvents: 'none',
          }}
        >
          <WrappingFront wrappingId={activeWrapping.id} width={320 * scale} height={400 * scale} />
        </div>

        {/* Layer 5: Ribbon & Bow Tied at Gather */}
        <div
          style={{
            position: 'absolute',
            bottom: '30px',
            left: '50%',
            transform: 'translateX(-50%) translateZ(40px)',
            zIndex: 50,
          }}
        >
          <RibbonBow ribbonId={activeRibbon.id} scale={scale} />
        </div>

        {/* Optional Attached Note Preview */}
        {note && note.text && (
          <div
            style={{
              position: 'absolute',
              bottom: '80px',
              right: '-20px',
              maxWidth: '160px',
              padding: '10px 14px',
              background: '#FAF7F0',
              border: '1px solid #D6CEBE',
              borderRadius: '8px',
              boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
              transform: 'rotate(-5deg) translateZ(45px)',
              zIndex: 55,
              fontSize: '0.8rem',
              fontFamily: note.font || 'Caveat, cursive',
              color: '#3A281E',
              lineHeight: 1.4,
              wordBreak: 'break-word',
            }}
          >
            <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: '#B8596E', fontWeight: 600, marginBottom: '2px' }}>
              Note
            </div>
            {note.text.slice(0, 90)}
            {note.text.length > 90 ? '...' : ''}
          </div>
        )}
      </div>

      {/* 4. FOREGROUND FLOATING CINEMATIC BOKEH PARTICLES (Brocksbushes depth-of-field) */}
      <div
        className="bokeh-foreground-particle"
        style={{
          position: 'absolute',
          bottom: '22%',
          left: '4%',
          transform: `translate3d(${tilt.x * 1.8}px, ${tilt.y * 1.8}px, 80px)`,
          zIndex: 70,
        }}
      >
        <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #FFAEC0, #E05283)', opacity: 0.85 }} />
      </div>
      <div
        className="bokeh-foreground-particle"
        style={{
          position: 'absolute',
          top: '20%',
          right: '5%',
          transform: `translate3d(${tilt.x * 2.2}px, ${tilt.y * 2.2}px, 90px)`,
          zIndex: 70,
        }}
      >
        <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #FFF0F4, #D48C9A)', opacity: 0.8 }} />
      </div>
    </div>
  );
};
