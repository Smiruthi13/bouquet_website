import React, { useState, useEffect } from 'react';
import { useNavigate } from '../../lib/router';
import { OCCASIONS_CONFIG } from '../../config/occasions.config';
import { FlowerVector } from '../../components/studio/floralAssets';
import { Sparkles, ArrowRight, Heart, Gift, Mail, Star, Play } from 'lucide-react';

export const LandingPage = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="petal-crumb-landing" style={{ background: '#FAF7F2', overflowX: 'hidden' }}>
      
      {/* 1. HERO SECTION */}
      <section
        className="studio-hero"
        style={{
          position: 'relative',
          minHeight: '90vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '80px 24px',
          overflow: 'hidden',
          background: 'radial-gradient(ellipse at 50% 25%, #FFFBF5 0%, #FAF2E8 75%, #F4E8D8 100%)',
        }}
      >
        {/* Floating Botanical Ingredients with Cinematic Depth-of-Field (Brocksbushes inspired) */}
        <div className="hero-petals" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
          {/* Foreground bokeh-blurred floating petals */}
          <div
            className="bokeh-foreground-particle"
            style={{
              position: 'absolute',
              top: '12%',
              left: '8%',
              width: '54px',
              height: '54px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #FFAEC0, #E05283)',
              opacity: 0.82,
              filter: 'blur(7px)',
            }}
          />
          <div
            className="bokeh-foreground-particle"
            style={{
              position: 'absolute',
              bottom: '18%',
              right: '9%',
              width: '68px',
              height: '68px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #FFCCD5, #B8596E)',
              opacity: 0.78,
              filter: 'blur(8px)',
              animationDelay: '2s',
            }}
          />
          {/* Midground in-focus drifting petals & leaves */}
          {[
            { left: '16%', top: '65%', emoji: '🌸', size: '1.8rem', delay: '0s' },
            { left: '82%', top: '22%', emoji: '🌺', size: '2rem', delay: '1.5s' },
            { left: '26%', top: '24%', emoji: '🍃', size: '1.4rem', delay: '3s' },
            { left: '74%', top: '70%', emoji: '✨', size: '1.2rem', delay: '4s' },
          ].map((item, i) => (
            <span
              key={i}
              className="bokeh-midground-particle"
              style={{
                position: 'absolute',
                left: item.left,
                top: item.top,
                fontSize: item.size,
                opacity: 0.7,
                animationDelay: item.delay,
                filter: 'drop-shadow(0 6px 12px rgba(86,29,43,0.14))',
              }}
            >
              {item.emoji}
            </span>
          ))}
          {/* Background soft particles */}
          <div
            className="bokeh-background-particle"
            style={{
              position: 'absolute',
              top: '40%',
              left: '5%',
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: '#F9C2CD',
              opacity: 0.5,
              filter: 'blur(3px)',
            }}
          />
          <div
            className="bokeh-background-particle"
            style={{
              position: 'absolute',
              top: '30%',
              right: '15%',
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: '#E8D2BE',
              opacity: 0.5,
              filter: 'blur(3px)',
              animationDelay: '3.5s',
            }}
          />
        </div>

        <div style={{ maxWidth: '860px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          {/* Brand Tagline Pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 18px',
              borderRadius: '50px',
              background: 'rgba(255,255,255,0.85)',
              border: '1px solid rgba(184,89,110,0.2)',
              boxShadow: '0 4px 15px rgba(86,29,43,0.06)',
              marginBottom: '24px',
            }}
          >
            <Sparkles size={14} color="#B8596E" />
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#561D2B', letterSpacing: '0.5px' }}>
              Petal & Crumb • A little world of thoughtful gifts
            </span>
          </div>

          {/* Master Headline */}
          <h1
            style={{
              fontFamily: 'DM Serif Display, Cormorant Garamond, serif',
              fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
              color: '#3E121E',
              lineHeight: '1.15',
              letterSpacing: '-0.5px',
              fontWeight: 400,
            }}
          >
            Some feelings deserve<br />
            <em style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#B8596E' }}>
              more than just words.
            </em>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: '#6B6162',
              maxWidth: '620px',
              margin: '24px auto 40px',
              lineHeight: '1.6',
            }}
          >
            Create something beautiful. Personalise every little detail. Send a little happiness to someone you love with an animated, heartfelt reveal.
          </p>

          {/* Primary CTA Buttons */}
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => navigate('/create/bouquet')}
              style={{
                background: '#561D2B',
                color: '#FAF7F2',
                border: 'none',
                padding: '16px 36px',
                borderRadius: '50px',
                fontSize: '1rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 12px 30px rgba(86,29,43,0.25)',
                transition: 'transform 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <span>Create a Bouquet</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => navigate('/create/dessert')}
              style={{
                background: '#FFFFFF',
                color: '#561D2B',
                border: '1.5px solid #561D2B',
                padding: '16px 36px',
                borderRadius: '50px',
                fontSize: '1rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 8px 20px rgba(0,0,0,0.04)',
                transition: 'transform 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <span>Create a Dessert</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 2. THE TWO PRIMARY EXPERIENCE CARDS */}
      <section style={{ maxWidth: '1200px', margin: '-40px auto 80px', padding: '0 24px', position: 'relative', zIndex: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '32px' }}>
          
          {/* CARD A: PETAL STUDIO (Bouquet) */}
          <div
            onClick={() => navigate('/create/bouquet')}
            className="experience-card"
            style={{
              background: '#FFFFFF',
              borderRadius: '28px',
              border: '1.5px solid rgba(184,89,110,0.18)',
              padding: '48px 36px',
              boxShadow: '0 20px 45px rgba(86,29,43,0.07)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
            }}
          >
            <div>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#FDF5F6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', marginBottom: '20px' }}>
                🌸
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1px' }}>
                Petal Studio
              </span>
              <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2rem', color: '#561D2B', marginTop: '6px' }}>
                Create a Bouquet
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#6B6162', marginTop: '12px', lineHeight: '1.6' }}>
                Pick your favourite blooms from 12 fresh varieties, fan foliage behind them, choose luxury Parisian wrapping, tie an artisanal ribbon, and tuck in a heartfelt handwritten note.
              </p>
            </div>

            <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '8px', color: '#561D2B', fontWeight: 700, fontSize: '0.95rem' }}>
              <span>Enter Petal Studio</span>
              <ArrowRight size={16} />
            </div>
          </div>

          {/* CARD B: CRUMB STUDIO (Dessert) */}
          <div
            onClick={() => navigate('/create/dessert')}
            className="experience-card"
            style={{
              background: '#FFFFFF',
              borderRadius: '28px',
              border: '1.5px solid rgba(184,89,110,0.18)',
              padding: '48px 36px',
              boxShadow: '0 20px 45px rgba(86,29,43,0.07)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'all 0.3s cubic-bezier(0.25, 1, 0.5, 1)',
            }}
          >
            <div>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#FDF5F6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', marginBottom: '20px' }}>
                🎂
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1px' }}>
                Crumb Studio
              </span>
              <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2rem', color: '#561D2B', marginTop: '6px' }}>
                Create a Dessert
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#6B6162', marginTop: '12px', lineHeight: '1.6' }}>
                Choose custom sponge flavours, frosting swirls, 12 fresh toppings, pipe custom celebratory icing messages, blow out candles with confetti, and write a sweet wax-sealed letter.
              </p>
            </div>

            <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '8px', color: '#561D2B', fontWeight: 700, fontSize: '0.95rem' }}>
              <span>Enter Crumb Studio</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS: SCROLL STORYTELLING */}
      <section style={{ background: '#FFFFFF', padding: '90px 24px', borderTop: '1px solid #EADBCC', borderBottom: '1px solid #EADBCC' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', textAlign: 'center' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1px' }}>
            The Experience
          </span>
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.5rem', color: '#561D2B', marginTop: '6px' }}>
            How Petal & Crumb Works
          </h2>
          <p style={{ color: '#6B6162', fontSize: '1rem', maxWidth: '520px', margin: '10px auto 60px' }}>
            From your hands to their heart in four thoughtful steps.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '32px' }}>
            {[
              { num: '01', title: 'Create', desc: 'Pick your blooms or choose cake & cupcake flavours with live real-time visual previews.' },
              { num: '02', title: 'Personalise', desc: 'Decorate toppings, select wrapping papers, pipe icing messages, and write a sweet letter.' },
              { num: '03', title: 'Share', desc: 'Generate an unguessable private link. Optionally protect with a secret passcode or scheduled date.' },
              { num: '04', title: 'Delight', desc: 'Your recipient opens a stem-by-stem bloom reveal, blows out candles with confetti, and reads your letter.' },
            ].map((step, idx) => (
              <div key={idx} style={{ textAlign: 'left', padding: '24px', borderRadius: '16px', background: '#FAF7F2' }}>
                <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2rem', color: '#B8596E', opacity: 0.6 }}>
                  {step.num}
                </span>
                <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.3rem', color: '#561D2B', margin: '8px 0 6px' }}>
                  {step.title}
                </h4>
                <p style={{ fontSize: '0.85rem', color: '#6B6162', lineHeight: '1.5' }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OCCASION SHELF */}
      <section style={{ padding: '90px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1px' }}>
            Moments That Matter
          </span>
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.4rem', color: '#561D2B', marginTop: '6px' }}>
            Made for Every Occasion
          </h2>
          <p style={{ color: '#6B6162', fontSize: '0.95rem', marginTop: '8px' }}>
            Select an occasion to jumpstart your creation with pre-filled suggestions and sentiment prompts.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
          {OCCASIONS_CONFIG.map((occ) => (
            <div
              key={occ.id}
              onClick={() => navigate('/create/bouquet')}
              style={{
                background: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #EADBCC',
                padding: '20px',
                cursor: 'pointer',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(86,29,43,0.06)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <span style={{ fontSize: '1.8rem' }}>{occ.icon}</span>
              <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.2rem', color: '#561D2B', marginTop: '10px' }}>
                {occ.name}
              </h4>
              <p style={{ fontSize: '0.8rem', color: '#6B6162', marginTop: '4px', lineHeight: '1.4' }}>
                {occ.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. BRAND FOOTER */}
      <footer style={{ background: '#3E121E', color: '#FAF7F2', padding: '60px 24px 40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <div style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', letterSpacing: '1px' }}>
              PETAL & CRUMB
            </div>
            <p style={{ color: '#D48C9A', fontSize: '0.9rem', marginTop: '4px', fontStyle: 'italic', fontFamily: 'Cormorant Garamond, serif' }}>
              A little world of thoughtful gifts.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '24px', fontSize: '0.88rem' }}>
            <span style={{ cursor: 'pointer', color: '#F7E4E6' }} onClick={() => navigate('/create/bouquet')}>Petal Studio</span>
            <span style={{ cursor: 'pointer', color: '#F7E4E6' }} onClick={() => navigate('/create/dessert')}>Crumb Studio</span>
            <span style={{ cursor: 'pointer', color: '#F7E4E6' }} onClick={() => navigate('/my-creations')}>My Creations</span>
          </div>
        </div>

        <div style={{ maxWidth: '1200px', margin: '40px auto 0', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px', textAlign: 'center', fontSize: '0.78rem', color: '#BCA4A8' }}>
          © {new Date().getFullYear()} Petal & Crumb. Handcrafted with love.
        </div>
      </footer>
    </div>
  );
};
