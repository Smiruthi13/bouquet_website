import React, { useState, useEffect } from 'react';
import { useRouter, useNavigate } from '../lib/router';
import { Sparkles, User, LogOut, Menu, X, Heart, Gift } from 'lucide-react';

export const Navbar = ({ currentUser, onOpenAuth, onSignOut }) => {
  const { path } = useRouter();
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const displayName = currentUser?.user_metadata?.full_name || currentUser?.email?.split('@')[0] || 'Gifter';

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Petal Studio', path: '/create/bouquet' },
    { label: 'Crumb Studio', path: '/create/dessert' },
    { label: 'My Creations', path: '/my-creations' },
  ];

  return (
    <nav
      className={`petal-crumb-navbar ${isScrolled ? 'scrolled' : ''}`}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: isScrolled ? 'rgba(255, 255, 255, 0.94)' : '#FAF7F2',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(184, 89, 110, 0.12)',
        transition: 'all 0.3s ease',
        padding: '12px 24px',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand Logo */}
        <div
          onClick={() => navigate('/')}
          style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
        >
          <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.5rem', color: '#561D2B', letterSpacing: '1px', fontWeight: 600 }}>
            PETAL & CRUMB
          </span>
          <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '0.75rem', fontStyle: 'italic', color: '#B8596E', marginTop: '-2px' }}>
            A little world of thoughtful gifts
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <div className="nav-desktop-links" style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          {navLinks.map((link) => {
            const isActive = path === link.path || (link.path !== '/' && path.startsWith(link.path));
            return (
              <span
                key={link.path}
                onClick={() => navigate(link.path)}
                style={{
                  cursor: 'pointer',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#561D2B' : '#6B6162',
                  borderBottom: isActive ? '2px solid #561D2B' : '2px solid transparent',
                  paddingBottom: '4px',
                  transition: 'color 0.2s ease',
                }}
              >
                {link.label}
              </span>
            );
          })}
        </div>

        {/* Right Section: Auth & Profile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {currentUser ? (
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#FAF4EB',
                  border: '1px solid #DFD5C6',
                  padding: '6px 14px',
                  borderRadius: '50px',
                  cursor: 'pointer',
                  color: '#561D2B',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                }}
              >
                <User size={15} />
                <span>{displayName}</span>
              </button>

              {userDropdownOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '44px',
                    right: 0,
                    width: '200px',
                    background: '#FFFFFF',
                    borderRadius: '16px',
                    boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
                    border: '1px solid #EADBCC',
                    padding: '8px',
                    zIndex: 110,
                  }}
                >
                  <div style={{ padding: '8px 12px', borderBottom: '1px solid #F0E6D8' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#333' }}>{displayName}</div>
                    <div style={{ fontSize: '0.72rem', color: '#888', overflow: 'hidden', textOverflow: 'ellipsis' }}>{currentUser.email}</div>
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
                      padding: '8px 12px',
                      background: 'none',
                      border: 'none',
                      fontSize: '0.85rem',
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
                      padding: '8px 12px',
                      background: 'none',
                      border: 'none',
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      color: '#B0121D',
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
                color: '#FAF7F2',
                border: 'none',
                padding: '8px 20px',
                borderRadius: '50px',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(86,29,43,0.15)',
              }}
            >
              Sign In
            </button>
          )}

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="mobile-hamburger-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#561D2B',
              padding: '4px',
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
            boxShadow: '0 12px 30px rgba(0,0,0,0.1)',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          {navLinks.map((link) => (
            <span
              key={link.path}
              onClick={() => {
                setMobileMenuOpen(false);
                navigate(link.path);
              }}
              style={{
                fontSize: '1rem',
                fontWeight: 600,
                color: '#561D2B',
                cursor: 'pointer',
                padding: '8px 0',
                borderBottom: '1px solid #F5EFEB',
              }}
            >
              {link.label}
            </span>
          ))}
        </div>
      )}
    </nav>
  );
};
