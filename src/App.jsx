import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Router, useRouter, useNavigate, matchRoute } from './lib/router';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { LandingPage } from './features/landing/LandingPage';
import { BouquetMaker } from './features/bouquet/BouquetMaker';
import { DessertHub } from './features/dessert/DessertHub';
import { CakeMaker } from './features/dessert/CakeMaker';
import { CupcakeMaker } from './features/dessert/CupcakeMaker';
import { HamperMaker } from './features/hamper/HamperMaker';
import { GiftReveal } from './features/gift-reveal/GiftReveal';
import { MyCreations } from './features/my-creations/MyCreations';
import { FlowerVector } from './components/studio/floralAssets';
import { supabase } from './supabaseClient';
import { Sparkles } from 'lucide-react';

function AppContent() {
  const { path } = useRouter();
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setCurrentUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setCurrentUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setCurrentUser(null);
    showToast('Signed out of Petal & Crumb');
  };

  const giftMatch = matchRoute('/gift/:slug', path);
  const isGiftReveal = giftMatch.match;

  const requireAuth = () => {
    setAuthMode('signin');
    setIsAuthOpen(true);
  };

  const renderCurrentView = () => {
    if (giftMatch.match && giftMatch.params.slug) {
      return <GiftReveal slug={giftMatch.params.slug} />;
    }

    if (path === '/create/bouquet' || path === '/petal-studio') {
      return <BouquetMaker currentUser={currentUser} onRequireAuth={requireAuth} />;
    }

    if (path === '/create/dessert/cake' || path === '/cake-studio') {
      return <CakeMaker currentUser={currentUser} onRequireAuth={requireAuth} />;
    }

    if (path === '/create/dessert/cupcake' || path === '/cupcake-studio') {
      return <CupcakeMaker currentUser={currentUser} onRequireAuth={requireAuth} />;
    }

    if (path === '/create/hamper' || path === '/hamper-studio') {
      return <HamperMaker currentUser={currentUser} onRequireAuth={requireAuth} />;
    }

    if (path === '/create/dessert' || path === '/crumb-studio') {
      return <DessertHub />;
    }

    if (path === '/my-creations') {
      return <MyCreations currentUser={currentUser} onRequireAuth={requireAuth} />;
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
      {!isGiftReveal && (
        <Navbar
          currentUser={currentUser}
          onOpenAuth={requireAuth}
          onSignOut={handleSignOut}
        />
      )}

      <main className="main-content">{renderCurrentView()}</main>

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialMode={authMode}
        onAuthSuccess={(user) => {
          setCurrentUser(user);
          showToast(`Welcome, ${user.user_metadata?.full_name || user.email}`);
        }}
      />

      {toastMessage && (
        <div
          className="toast-notification"
          role="status"
          aria-live="polite"
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            background: '#561D2B',
            color: '#FAF7F0',
            padding: '12px 20px',
            borderRadius: '9999px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.86rem',
            fontWeight: 600,
            zIndex: 400,
          }}
        >
          <Sparkles size={15} color="#F7E4E6" />
          <span>{toastMessage}</span>
        </div>
      )}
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
