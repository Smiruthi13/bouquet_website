import React, { useState, useEffect } from 'react';
import { useRouter, useNavigate } from '../lib/router';
import { Gift, Menu, X } from 'lucide-react';
import { FlowerVector } from './studio/floralAssets';

export const Navbar = () => {
  const { path } = useRouter();
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Bouquet', path: '/create/bouquet' },
    { label: 'Cupcake', path: '/create/dessert/cupcake' },
  ];

  return (
    <nav
      className={`petal-crumb-navbar ${isScrolled ? 'scrolled' : ''}`}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: isScrolled ? 'rgba(255, 255, 255, 0.95)' : '#FAF7F0',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(86, 29, 43, 0.12)',
        transition: 'background 0.25s ease',
        padding: '10px 24px',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
        {/* Brand Logo with Miniature Botanical Crest */}
        <button
          type="button"
          onClick={() => navigate('/')}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            textAlign: 'left',
            padding: 0,
          }}
        >
          <div style={{ width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FlowerVector id="peony" scale={0.36} withStem={false} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ whiteSpace: 'nowrap', fontFamily: 'DM Serif Display, Georgia, serif', fontSize: 'clamp(1.1rem, 4.6vw, 1.35rem)', color: '#561D2B', letterSpacing: '0.06em', lineHeight: 1.1 }}>
              PETAL & CRUMB
            </span>
            <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.72rem', fontStyle: 'italic', color: '#B8596E' }}>
              A little world of thoughtful gifts
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="nav-desktop-links" style={{ display: 'flex', alignItems: 'center', gap: '22px' }}>
          {navLinks.map((link) => {
            const isActive = path === link.path;
            return (
              <button
                key={link.path}
                type="button"
                onClick={() => navigate(link.path)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.86rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#561D2B' : '#655A5B',
                  borderBottom: isActive ? '2px solid #561D2B' : '2px solid transparent',
                  padding: '6px 2px',
                  transition: 'color 0.2s ease',
                }}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Create CTA & Mobile Drawer */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            className="nav-create-btn"
            onClick={() => navigate('/create/bouquet')}
          >
            <Gift size={15} />
            <span>Create a Gift</span>
          </button>

          <button
            type="button"
            className="mobile-hamburger-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#561D2B',
              padding: '6px',
              minWidth: '40px',
              minHeight: '40px',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: '#FFFFFF',
            borderBottom: '1px solid #DFD5C6',
            boxShadow: '0 14px 32px rgba(0,0,0,0.12)',
            padding: '16px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          {navLinks.map((link) => (
            <button
              key={link.path}
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate(link.path);
              }}
              style={{
                textAlign: 'left',
                fontSize: '0.96rem',
                fontWeight: 600,
                color: '#561D2B',
                background: 'none',
                border: 'none',
                borderBottom: '1px solid #F5EFEB',
                padding: '10px 0',
                cursor: 'pointer',
                minHeight: '44px',
              }}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};
