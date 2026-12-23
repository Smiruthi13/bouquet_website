import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Router, useRouter, useNavigate, matchRoute } from './lib/router';
import { Navbar } from './components/Navbar';
import { LandingPage } from './features/landing/LandingPage';
import { BouquetMaker } from './features/bouquet/BouquetMaker';
import { CupcakeMaker } from './features/dessert/CupcakeMaker';
import { GiftReveal } from './features/gift-reveal/GiftReveal';
import { FlowerVector } from './components/studio/floralAssets';

function AppContent() {
  const { path } = useRouter();
  const navigate = useNavigate();

  const giftMatch = matchRoute('/gift/:slug', path);
  const isGiftReveal = giftMatch.match;

  const renderCurrentView = () => {
    if (giftMatch.match && giftMatch.params.slug) {
      return <GiftReveal slug={giftMatch.params.slug} />;
    }

    if (path === '/create/bouquet' || path === '/petal-studio') {
      return <BouquetMaker />;
    }

    if (
      path === '/create/dessert/cupcake' ||
      path === '/cupcake-studio' ||
      path === '/create/dessert' ||
      path === '/crumb-studio'
    ) {
      return <CupcakeMaker />;
    }

    if (path === '/' || path === '/studio') {
      return <LandingPage />;
    }

    return (
      <div style={{ minHeight: '80vh', background: '#FAF7F0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '480px', background: '#FFFFFF', padding: '44px 32px', borderRadius: '20px', border: '1px solid #EADBCC', boxShadow: '0 16px 36px rgba(86,29,43,0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
            <FlowerVector id="peony" scale={0.75} withStem={false} />
          </div>
          <span style={{ display: 'block', fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '0.12em', marginTop: '8px' }}>
            Page Not Found
          </span>
          <h1 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2rem', color: '#561D2B', marginTop: '6px', fontWeight: 400 }}>
            A bloom not yet planted.
          </h1>
          <p style={{ color: '#655A5B', fontSize: '0.94rem', marginTop: '10px', lineHeight: 1.6 }}>
            This path doesn’t exist in our gifting studio. Step back into the atelier to compose a new gift.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => navigate('/')}
              style={{
                background: '#561D2B',
                color: '#FAF7F0',
                border: 'none',
                padding: '11px 24px',
                borderRadius: '9999px',
                fontSize: '0.88rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Return Home
            </button>
            <button
              type="button"
              onClick={() => navigate('/create/bouquet')}
              style={{
                background: '#FAF4EB',
                color: '#561D2B',
                border: '1.5px solid #561D2B',
                padding: '11px 22px',
                borderRadius: '9999px',
                fontSize: '0.88rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Bouquet Studio
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="petal-crumb-app">
      {!isGiftReveal && <Navbar />}

      <main className="main-content">{renderCurrentView()}</main>
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <AppContent />
      </Router>
    </MotionConfig>
  );
}

export default App;
