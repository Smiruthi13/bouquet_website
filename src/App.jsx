import React, { useState, useEffect } from 'react';
import { Router, useRouter, useNavigate, matchRoute } from './lib/router';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { LandingPage } from './features/landing/LandingPage';
import { BouquetMaker } from './features/bouquet/BouquetMaker';
import { DessertHub } from './features/dessert/DessertHub';
import { CakeMaker } from './features/dessert/CakeMaker';
import { CupcakeMaker } from './features/dessert/CupcakeMaker';
import { GiftReveal } from './features/gift-reveal/GiftReveal';
import { MyCreations } from './features/my-creations/MyCreations';
import { supabase } from './supabaseClient';
import { Sparkles } from 'lucide-react';

function AppContent() {
  const { path } = useRouter();
  const navigate = useNavigate();

  // Auth State
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [toastMessage, setToastMessage] = useState(null);

  // Monitor Supabase auth session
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

  // Route Matching
  const giftMatch = matchRoute('/gift/:slug', path);
  const isGiftReveal = giftMatch.match;

  const renderCurrentView = () => {
    // 1. Recipient Experience Route: /gift/:slug
    if (giftMatch.match && giftMatch.params.slug) {
      return <GiftReveal slug={giftMatch.params.slug} />;
    }

    // 2. Petal Studio: /create/bouquet or /petal-studio
    if (path === '/create/bouquet' || path === '/petal-studio') {
      return (
        <BouquetMaker
          currentUser={currentUser}
          onRequireAuth={() => {
            setAuthMode('signin');
            setIsAuthOpen(true);
          }}
        />
      );
    }

    // 3. Crumb Studio Cake: /create/dessert/cake
    if (path === '/create/dessert/cake') {
      return (
        <CakeMaker
          currentUser={currentUser}
          onRequireAuth={() => {
            setAuthMode('signin');
            setIsAuthOpen(true);
          }}
        />
      );
    }

    // 4. Crumb Studio Cupcake: /create/dessert/cupcake
    if (path === '/create/dessert/cupcake') {
      return (
        <CupcakeMaker
          currentUser={currentUser}
          onRequireAuth={() => {
            setAuthMode('signin');
            setIsAuthOpen(true);
          }}
        />
      );
    }

    // 5. Crumb Studio Hub: /create/dessert or /crumb-studio
    if (path === '/create/dessert' || path === '/crumb-studio') {
      return <DessertHub />;
    }

    // 6. My Creations Dashboard: /my-creations
    if (path === '/my-creations') {
      return (
        <MyCreations
          currentUser={currentUser}
          onRequireAuth={() => {
            setAuthMode('signin');
            setIsAuthOpen(true);
          }}
        />
      );
    }

    // 7. Home Landing Page: / or /studio
    if (path === '/' || path === '/studio') {
      return <LandingPage />;
    }

    // 8. Editorial 404 Page for Any Unknown Route
    return (
      <div style={{ minHeight: '80vh', background: '#FAF7F2', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '480px', background: '#FFFFFF', padding: '48px 36px', borderRadius: '24px', border: '1px solid #EADBCC', boxShadow: '0 16px 40px rgba(86,29,43,0.06)' }}>
          <span style={{ fontSize: '3.5rem' }}>🌸</span>
          <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1.5px', marginTop: '16px' }}>
            Page Not Found
          </span>
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.2rem', color: '#561D2B', marginTop: '6px' }}>
            A flower that hasn't bloomed yet.
          </h2>
          <p style={{ color: '#6B6162', fontSize: '0.95rem', marginTop: '12px', lineHeight: '1.6' }}>
            The path you followed doesn't exist in our gifting studio. Let us guide you back to where beautiful things are created.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '28px' }}>
            <button
              type="button"
              onClick={() => navigate('/')}
              style={{
                background: '#561D2B',
                color: '#FAF7F2',
                border: 'none',
                padding: '12px 28px',
                borderRadius: '50px',
                fontSize: '0.9rem',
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
                padding: '12px 24px',
                borderRadius: '50px',
                fontSize: '0.9rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Petal Studio
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="petal-crumb-app">
      {/* Show navigation on all pages except full-screen recipient reveal if desired, or keep sticky for seamless navigation */}
      {!isGiftReveal && (
        <Navbar
          currentUser={currentUser}
          onOpenAuth={() => {
            setAuthMode('signin');
            setIsAuthOpen(true);
          }}
          onSignOut={handleSignOut}
        />
      )}

      {/* Main View Render */}
      <main className="main-content">
        {renderCurrentView()}
      </main>

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialMode={authMode}
        onAuthSuccess={(user) => {
          setCurrentUser(user);
          showToast(`Welcome, ${user.user_metadata?.full_name || user.email}! 🌸`);
        }}
      />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div
          className="toast-notification"
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            background: '#561D2B',
            color: '#FAF7F2',
            padding: '12px 20px',
            borderRadius: '50px',
            boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.88rem',
            fontWeight: 600,
            zIndex: 400,
            animation: 'fadeInUp 0.3s ease',
          }}
        >
          <Sparkles size={16} color="#F7E4E6" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
