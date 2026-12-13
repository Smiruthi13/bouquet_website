import React, { useState, useEffect } from 'react';
import { useRouter, useNavigate } from '../lib/router';
import { User, LogOut, Menu, X } from 'lucide-react';
import { FlowerVector } from './studio/floralAssets';

export const Navbar = ({ currentUser, onOpenAuth, onSignOut }) => {
  const { path } = useRouter();
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const displayName = currentUser?.user_metadata?.full_name || currentUser?.email?.split('@')[0] || 'Gifter';

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Bouquet', path: '/create/bouquet' },
    { label: 'Cake', path: '/create/dessert/cake' },
    { label: 'Cupcake', path: '/create/dessert/cupcake' },
    { label: 'Hamper', path: '/create/hamper' },
    { label: 'My Creations', path: '/my-creations' },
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
            <span style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: '1.35rem', color: '#561D2B', letterSpacing: '0.06em', lineHeight: 1.1 }}>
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
            const isActive = path === link.path || (link.path === '/create/dessert/cake' && path === '/create/dessert');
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

        {/* Auth & Mobile Drawer */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {currentUser ? (
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  background: '#FAF4EB',
                  border: '1px solid #DFD5C6',
                  padding: '7px 14px',
                  borderRadius: '9999px',
                  cursor: 'pointer',
                  color: '#561D2B',
                  fontWeight: 600,
                  fontSize: '0.84rem',
                  minHeight: '38px',
                }}
              >
                <User size={14} />
                <span>{displayName}</span>
              </button>

              {userDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '44px',
                    right: 0,
                    width: '210px',
                    background: '#FFFFFF',
                    borderRadius: '14px',
                    boxShadow: '0 14px 32px rgba(0,0,0,0.12)',
                    border: '1px solid #EADBCC',
                    padding: '8px',
                    zIndex: 110,
                  }}
                >
                  <div style={{ padding: '8px 12px', borderBottom: '1px solid #F0E6D8' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.84rem', color: '#241C1B' }}>{displayName}</div>
                    <div style={{ fontSize: '0.72rem', color: '#8E8384', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {currentUser.email}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setUserDropdownOpen(false);
                      navigate('/my-creations');
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '9px 12px',
                      background: 'none',
                      border: 'none',
                      fontSize: '0.84rem',
                      cursor: 'pointer',
                      color: '#561D2B',
                      borderRadius: '8px',
                    }}
                  >
                    My Creations
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUserDropdownOpen(false);
                      onSignOut();
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '9px 12px',
                      background: 'none',
                      border: 'none',
                      fontSize: '0.84rem',
                      cursor: 'pointer',
                      color: '#9F182D',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <LogOut size={13} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              style={{
                background: '#561D2B',
                color: '#FAF7F0',
                border: 'none',
                padding: '8px 18px',
                borderRadius: '9999px',
                fontWeight: 600,
                fontSize: '0.84rem',
                cursor: 'pointer',
                minHeight: '38px',
              }}
            >
              Sign In
            </button>
          )}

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
