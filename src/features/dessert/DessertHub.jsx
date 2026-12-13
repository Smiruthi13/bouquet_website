import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from '../../lib/router';
import { LayeredCakeScene, CupcakeIllustration } from '../../components/studio/dessertAssets';
import { ArrowRight } from 'lucide-react';

export const DessertHub = () => {
  const navigate = useNavigate();

  return (
    <div className="dessert-hub-page" style={{ minHeight: '100vh', background: '#FAF7F0', padding: '56px 24px 80px' }}>
      <div style={{ maxWidth: '1060px', margin: '0 auto', textAlign: 'center' }}>
        <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '0.12em' }}>
          Crumb Studio • Digital Patisserie
        </span>
        <h1 style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: 'clamp(2.1rem, 4vw, 2.9rem)', color: '#561D2B', fontWeight: 400, marginTop: '6px' }}>
          Choose Your Patisserie Canvas
        </h1>
        <p style={{ fontSize: '1.02rem', color: '#655A5B', maxWidth: '580px', margin: '12px auto 44px', lineHeight: 1.6 }}>
          Craft bespoke celebration cakes or curated cupcake assortments with botanical floral garnishes, Swiss buttercreams, piped lettering, and illuminated candles.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '28px' }}>
          {/* Bespoke Cake Studio */}
          <motion.div
            whileHover={{ y: -5 }}
            onClick={() => navigate('/create/dessert/cake')}
            style={{
              background: '#FFFFFF',
              borderRadius: '20px',
              border: '1px solid rgba(86, 29, 43, 0.16)',
              padding: '36px 28px',
              textAlign: 'center',
              cursor: 'pointer',
              boxShadow: '0 14px 36px rgba(86, 29, 43, 0.06)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ height: '210px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', marginBottom: '18px' }}>
                <div style={{ transform: 'scale(0.5)', transformOrigin: 'center' }}>
                  <LayeredCakeScene
                    styleId="vintage"
                    spongeId="red_velvet"
                    creamId="strawberry_cream"
                    toppings={['strawberries', 'macarons']}
                    floralDecor={['rose', 'peony']}
                    cakeMessage={{ text: 'Celebrate!', font: 'Caveat, cursive', color: '#561D2B', curved: true }}
                    candleCount={2}
                    candlesLit={true}
                  />
                </div>
              </div>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#B8596E' }}>
                Department 02
              </span>
              <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.85rem', color: '#561D2B', fontWeight: 400, marginTop: '4px' }}>
                Cake Studio
              </h2>
              <p style={{ fontSize: '0.9rem', color: '#655A5B', lineHeight: 1.55, marginTop: '10px' }}>
                Choose round, heart, bento, Lambeth vintage, ganache drip, or two-tier cakes with sponge cutaway layers, botanical flowers, piped lettering, and candles.
              </p>
            </div>

            <div style={{ marginTop: '26px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#561D2B',
                  color: '#FAF7F0',
                  padding: '12px 28px',
                  borderRadius: '9999px',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                }}
              >
                <span>Open Cake Studio</span>
                <ArrowRight size={16} />
              </span>
            </div>
          </motion.div>

          {/* Tiered Cupcake Studio */}
          <motion.div
            whileHover={{ y: -5 }}
            onClick={() => navigate('/create/dessert/cupcake')}
            style={{
              background: '#FFFFFF',
              borderRadius: '20px',
              border: '1px solid rgba(86, 29, 43, 0.16)',
              padding: '36px 28px',
              textAlign: 'center',
              cursor: 'pointer',
              boxShadow: '0 14px 36px rgba(86, 29, 43, 0.06)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ height: '210px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '18px' }}>
                <CupcakeIllustration
                  cupcake={{ frostingId: 'strawberry_cream', pipingStyle: 'rosette', toppingId: 'cherries', linerColor: '#EBBEBF' }}
                  index={0}
                  scale={1.15}
                />
                <CupcakeIllustration
                  cupcake={{ frostingId: 'pistachio_sage', pipingStyle: 'swirl', toppingId: 'edible_flowers', floralAccentId: 'rose', linerColor: '#F8F4EC' }}
                  index={1}
                  scale={1.32}
                />
                <CupcakeIllustration
                  cupcake={{ frostingId: 'vanilla_buttercream', pipingStyle: 'star', toppingId: 'strawberries', linerColor: '#C4B3DB' }}
                  index={2}
                  scale={1.15}
                />
              </div>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#B8596E' }}>
                Department 03
              </span>
              <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.85rem', color: '#561D2B', fontWeight: 400, marginTop: '4px' }}>
                Cupcake Studio
              </h2>
              <p style={{ fontSize: '0.9rem', color: '#655A5B', lineHeight: 1.55, marginTop: '10px' }}>
                Curate 1, 3, 6, or 12 artisanal cupcakes on porcelain stands. Customise every cupcake individually with frosting swirls, liners, toppings, flags, and botanical blooms.
              </p>
            </div>

            <div style={{ marginTop: '26px' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#561D2B',
                  color: '#FAF7F0',
                  padding: '12px 28px',
                  borderRadius: '9999px',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                }}
              >
                <span>Open Cupcake Studio</span>
                <ArrowRight size={16} />
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
