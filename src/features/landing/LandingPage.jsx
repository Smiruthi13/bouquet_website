import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from '../../lib/router';
import { OCCASIONS_CONFIG } from '../../config/occasions.config';
import { FlowerVector, FoliageVector } from '../../components/studio/floralAssets';
import { LayeredCakeScene, CupcakeIllustration } from '../../components/studio/dessertAssets';
import { CuratedHamperBoxScene } from '../../components/studio/HamperScene';
import { Sparkles, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Crisp Percentage Loader (opaque solid curtain until complete — zero overlap bleed!)
const CinematicLoader = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    let seen = false;
    try {
      seen = Boolean(sessionStorage.getItem('petal_crumb_intro_seen'));
    } catch {
      seen = false;
    }

    const totalDuration = seen ? 320 : 950;
    const start = performance.now();
    let animationFrame;

    const finish = () => {
      setPercent(100);
      try {
        sessionStorage.setItem('petal_crumb_intro_seen', 'true');
      } catch {}
      setTimeout(() => {
        setIsDone(true);
        setTimeout(() => {
          if (onCompleteRef.current) onCompleteRef.current();
          setIsRemoved(true);
        }, 480);
      }, 120);
    };

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / totalDuration, 1);
      const eased = Math.pow(progress, 0.85);
      setPercent(Math.floor(eased * 100));
      if (progress < 1) {
        animationFrame = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    animationFrame = requestAnimationFrame(tick);
    const safety = setTimeout(finish, totalDuration + 400);

    return () => {
      cancelAnimationFrame(animationFrame);
      clearTimeout(safety);
    };
  }, []);

  if (isRemoved) return null;

  return (
    <div
      className={`cinematic-preloader-curtain ${isDone ? 'loaded' : ''}`}
      style={{
        background: '#FAF7F0',
        opacity: isDone ? 0 : 1,
        transition: 'transform 0.6s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.45s ease',
      }}
    >
      <div style={{ textAlign: 'center', padding: '0 24px', maxWidth: '420px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '14px' }}>
          <FlowerVector id="peony" scale={0.72} withStem={false} />
        </div>
        <h2
          style={{
            fontFamily: 'DM Serif Display, serif',
            fontSize: '1.85rem',
            color: '#3E121E',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            margin: '0 0 4px',
            fontWeight: 400,
          }}
        >
          Petal & Crumb
        </h2>
        <p
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontStyle: 'italic',
            fontSize: '1.08rem',
            color: '#8A5260',
            margin: '0 0 22px',
          }}
        >
          A little world of thoughtful gifts
        </p>
        <div
          style={{
            fontFamily: 'DM Serif Display, serif',
            fontSize: '2.4rem',
            color: '#561D2B',
            lineHeight: 1,
          }}
        >
          {String(percent).padStart(2, '0')}
          <span style={{ fontSize: '1.15rem', color: '#B8596E', marginLeft: '3px' }}>%</span>
        </div>
        <div className="preloader-progress-track">
          <div className="preloader-progress-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>
    </div>
  );
};

export const LandingPage = () => {
  const navigate = useNavigate();
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const heroBouquetRef = useRef(null);
  const bgParallaxRef = useRef(null);
  const midParallaxRef = useRef(null);
  const storySectionRef = useRef(null);
  const storyLeftRef = useRef(null);
  const storyRightRef = useRef(null);
  const studioCardsRef = useRef(null);
  const stepsSectionRef = useRef(null);

  const [isLoaderFinished, setIsLoaderFinished] = useState(false);

  // Subtle GPU-only mouse parallax (zero React re-renders)
  useEffect(() => {
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let raf;

    const onMove = (e) => {
      targetX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      targetY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    };

    const tick = () => {
      curX += (targetX - curX) * 0.05;
      curY += (targetY - curY) * 0.05;
      if (bgParallaxRef.current) {
        bgParallaxRef.current.style.transform = `translate3d(${curX * -8}px, ${curY * -8}px, 0)`;
      }
      if (midParallaxRef.current) {
        midParallaxRef.current.style.transform = `translate3d(${curX * -16}px, ${curY * -16}px, 0)`;
      }
      if (heroBouquetRef.current) {
        heroBouquetRef.current.style.transform = `translate3d(${curX * 10}px, ${curY * 10}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // GSAP Entrance & Scroll Storytelling
  useEffect(() => {
    if (!isLoaderFinished) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .fromTo('.hero-tag-pill', { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 })
        .fromTo('.hero-title-line', { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 }, '-=0.45')
        .fromTo('.hero-subtitle', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, '-=0.55')
        .fromTo('.hero-cta-btn', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.1 }, '-=0.45');

      if (storySectionRef.current) {
        if (storyLeftRef.current) {
          gsap.fromTo(
            storyLeftRef.current,
            { y: 55, rotate: -8 },
            {
              y: -55,
              rotate: 6,
              ease: 'none',
              scrollTrigger: { trigger: storySectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1.1 },
            }
          );
        }
        if (storyRightRef.current) {
          gsap.fromTo(
            storyRightRef.current,
            { y: 65, rotate: 8 },
            {
              y: -45,
              rotate: -6,
              ease: 'none',
              scrollTrigger: { trigger: storySectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1.3 },
            }
          );
        }
      }

      if (studioCardsRef.current) {
        gsap.fromTo(
          '.studio-portal-card',
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.14,
            ease: 'power2.out',
            scrollTrigger: { trigger: studioCardsRef.current, start: 'top 84%' },
          }
        );
      }

      if (stepsSectionRef.current) {
        gsap.fromTo(
          '.step-card-anim',
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: { trigger: stepsSectionRef.current, start: 'top 82%' },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [isLoaderFinished]);

  return (
    <div ref={rootRef} className="petal-crumb-landing" style={{ background: '#FAF7F0', overflowX: 'hidden' }}>
      <CinematicLoader onComplete={() => setIsLoaderFinished(true)} />

      {/* 1. EDITORIAL HERO SECTION — Pure Ink & Watercolour Botanical Composition (Zero White-Box PNGs!) */}
      <section
        ref={heroRef}
        className="studio-hero"
        style={{
          position: 'relative',
          minHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '64px 24px 80px',
          overflow: 'hidden',
          background: 'radial-gradient(ellipse at 50% 35%, #FFFDF9 0%, #FAF3E9 70%, #F2E7D8 100%)',
        }}
      >
        {/* Background Soft Warm Light */}
        <div
          ref={bgParallaxRef}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', willChange: 'transform' }}
        >
          <div
            style={{
              position: 'absolute',
              top: '18%',
              left: '12%',
              width: '280px',
              height: '280px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(212,140,154,0.16) 0%, rgba(250,247,240,0) 72%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '16%',
              right: '10%',
              width: '320px',
              height: '320px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(137,159,137,0.15) 0%, rgba(250,247,240,0) 72%)',
            }}
          />
        </div>

        {/* Midground Crisp Drifting Botanical Sprigs */}
        <div
          ref={midParallaxRef}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', willChange: 'transform' }}
        >
          <div className="bokeh-midground-particle" style={{ position: 'absolute', top: '16%', left: '10%', opacity: 0.78 }}>
            <FlowerVector id="orchid" scale={0.72} withStem={true} />
          </div>
          <div className="bokeh-midground-particle" style={{ position: 'absolute', top: '22%', right: '11%', opacity: 0.8, animationDelay: '2s' }}>
            <FlowerVector id="tulip" scale={0.74} withStem={true} />
          </div>
          <div className="bokeh-midground-particle" style={{ position: 'absolute', bottom: '18%', left: '14%', opacity: 0.75, animationDelay: '3.5s' }}>
            <FlowerVector id="daisy" scale={0.68} withStem={true} />
          </div>
          <div className="bokeh-midground-particle" style={{ position: 'absolute', bottom: '20%', right: '14%', opacity: 0.76, animationDelay: '1.4s' }}>
            <FlowerVector id="lavender" scale={0.74} withStem={true} />
          </div>
        </div>

        {/* Centerpiece Hand-Inked Watercolour Botanical Cluster */}
        <div
          ref={heroBouquetRef}
          className="breathe-gentle"
          style={{
            position: 'relative',
            zIndex: 10,
            margin: '0 auto 24px',
            willChange: 'transform',
          }}
        >
          <div style={{ position: 'relative', width: '310px', height: '190px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="botanical-sway-counter" style={{ position: 'absolute', left: '16px', top: '12px', transform: 'rotate(-24deg)' }}>
              <FoliageVector id="eucalyptus" color="#6E8B78" scale={0.82} />
            </div>
            <div className="botanical-sway" style={{ position: 'absolute', right: '16px', top: '12px', transform: 'rotate(24deg)' }}>
              <FoliageVector id="olive_leaves" color="#6C7D5A" scale={0.82} />
            </div>
            <div className="botanical-sway-counter" style={{ position: 'absolute', left: '46px', bottom: '12px', transform: 'rotate(-16deg)', zIndex: 3 }}>
              <FlowerVector id="rose" scale={0.96} withStem={true} />
            </div>
            <div className="botanical-sway" style={{ position: 'relative', zIndex: 5 }}>
              <FlowerVector id="peony" scale={1.14} withStem={true} />
            </div>
            <div className="botanical-sway-counter" style={{ position: 'absolute', right: '46px', bottom: '12px', transform: 'rotate(16deg)', zIndex: 4 }}>
              <FlowerVector id="ranunculus" scale={0.95} withStem={true} />
            </div>
          </div>
        </div>

        {/* Typography & CTA */}
        <div style={{ maxWidth: '840px', margin: '0 auto', position: 'relative', zIndex: 20 }}>
          <div
            className="hero-tag-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '7px 18px',
              borderRadius: '9999px',
              background: 'rgba(255,255,255,0.9)',
              border: '1px solid rgba(184,89,110,0.22)',
              marginBottom: '18px',
            }}
          >
            <Sparkles size={14} color="#B8596E" />
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#561D2B', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Petal & Crumb • Digital Gifting Atelier
            </span>
          </div>

          <h1
            style={{
              fontFamily: 'DM Serif Display, Cormorant Garamond, Georgia, serif',
              fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)',
              color: '#3E121E',
              lineHeight: 1.14,
              letterSpacing: '-0.015em',
              fontWeight: 400,
              margin: '0 0 18px',
            }}
          >
            <span className="text-reveal-mask">
              <span className="hero-title-line text-reveal-child">Some feelings deserve</span>
            </span>
            <span className="text-reveal-mask">
              <em className="hero-title-line text-reveal-child" style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#B8596E' }}>
                more than just words.
              </em>
            </span>
          </h1>

          <p
            className="hero-subtitle"
            style={{
              fontSize: 'clamp(0.98rem, 1.9vw, 1.18rem)',
              color: '#655A5B',
              maxWidth: '610px',
              margin: '0 auto 32px',
              lineHeight: 1.6,
            }}
          >
            Compose botanical watercolour bouquets, custom patisserie cakes, tiered cupcakes, and keepsake hampers — delivered with a memorable animated reveal.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/create/bouquet')}
              className="hero-cta-btn"
              style={{
                background: '#561D2B',
                color: '#FAF7F0',
                border: 'none',
                padding: '15px 32px',
                borderRadius: '9999px',
                fontSize: '0.96rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 10px 28px rgba(86,29,43,0.22)',
                minHeight: '48px',
              }}
            >
              <span>Compose a Bouquet</span>
              <ArrowRight size={17} />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/create/hamper')}
              className="hero-cta-btn"
              style={{
                background: '#FFFFFF',
                color: '#561D2B',
                border: '1.5px solid #561D2B',
                padding: '15px 32px',
                borderRadius: '9999px',
                fontSize: '0.96rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                minHeight: '48px',
              }}
            >
              <span>Curate a Hamper</span>
              <ArrowRight size={17} />
            </motion.button>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL BRAND STORY (Scroll Scrubbed Botanical Illustrations) */}
      <section
        ref={storySectionRef}
        style={{
          position: 'relative',
          padding: '110px 24px',
          background: '#FAF2E8',
          overflow: 'hidden',
          borderTop: '1px solid rgba(86,29,43,0.1)',
          borderBottom: '1px solid rgba(86,29,43,0.1)',
        }}
      >
        <div
          ref={storyLeftRef}
          className="story-floating-ingredient"
          style={{ top: '14%', left: '5%', opacity: 0.72 }}
        >
          <FoliageVector id="monstera" color="#345E3E" scale={0.95} />
        </div>

        <div
          ref={storyRightRef}
          className="story-floating-ingredient"
          style={{ bottom: '12%', right: '5%', opacity: 0.8 }}
        >
          <FlowerVector id="lily" scale={1.15} withStem={true} />
        </div>

        <div style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <span style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.16em', color: '#B8596E', display: 'block', marginBottom: '14px' }}>
            Four Studios • One Atelier
          </span>
          <blockquote
            style={{
              fontFamily: 'DM Serif Display, Georgia, serif',
              fontSize: 'clamp(1.65rem, 3.6vw, 2.55rem)',
              color: '#3E121E',
              lineHeight: 1.35,
              fontWeight: 400,
              margin: '0 0 22px',
            }}
          >
            “Every stem is chosen with intention. Every crumb is layered with quiet care. Because thoughtful gifts aren’t merely opened — they are felt.”
          </blockquote>
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', fontSize: '1.1rem', color: '#7B4D59' }}>
            Petal & Crumb Atelier
          </p>
        </div>
      </section>

      {/* 3. ALL FOUR UNIFIED STUDIOS */}
      <section
        ref={studioCardsRef}
        style={{ maxWidth: '1240px', margin: '0 auto', padding: '96px 24px 72px' }}
      >
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '0.14em' }}>
            Explore the Atelier
          </span>
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2rem, 3.8vw, 2.65rem)', color: '#3E121E', marginTop: '6px', fontWeight: 400 }}>
            Four Dedicated Studios
          </h2>
          <p style={{ color: '#655A5B', fontSize: '1rem', maxWidth: '540px', margin: '8px auto 0' }}>
            Every department shares one unified botanical palette and craftsmanship.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '24px' }}>
          {[
            {
              dept: 'Studio 01',
              title: 'Bouquet Studio',
              desc: '14 botanical flowers, greenery sprigs, artisan wrappings, silk ribbons & custom note cards.',
              cta: 'Open Bouquet Studio',
              route: '/create/bouquet',
              visual: (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '140px' }}>
                  <div style={{ transform: 'rotate(-14deg) translateX(8px)' }}><FlowerVector id="rose" scale={0.62} /></div>
                  <div style={{ zIndex: 2 }}><FlowerVector id="peony" scale={0.78} /></div>
                  <div style={{ transform: 'rotate(14deg) translateX(-8px)' }}><FlowerVector id="tulip" scale={0.62} /></div>
                </div>
              ),
            },
            {
              dept: 'Studio 02',
              title: 'Cake Studio',
              desc: 'Six silhouettes, sponge cutaway layers, cream fillings, 12 toppings, florals & piped lettering.',
              cta: 'Open Cake Studio',
              route: '/create/dessert/cake',
              visual: (
                <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <div style={{ transform: 'scale(0.36)', transformOrigin: 'center' }}>
                    <LayeredCakeScene
                      styleId="vintage"
                      creamId="strawberry_cream"
                      spongeId="red_velvet"
                      toppings={['strawberries']}
                      floralDecor={['rose']}
                      candleCount={2}
                      cakeMessage={{ text: '', curved: true }}
                    />
                  </div>
                </div>
              ),
            },
            {
              dept: 'Studio 03',
              title: 'Cupcake Studio',
              desc: 'Porcelain 1, 3, 6 or 12-cupcake stands with individually styled swirls, rosettes & flags.',
              cta: 'Open Cupcake Studio',
              route: '/create/dessert/cupcake',
              visual: (
                <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                  <CupcakeIllustration cupcake={{ frostingId: 'strawberry_cream', pipingStyle: 'rosette', toppingId: 'cherries' }} scale={0.85} />
                  <CupcakeIllustration cupcake={{ frostingId: 'pistachio_sage', pipingStyle: 'swirl', toppingId: 'edible_flowers', floralAccentId: 'rose' }} scale={0.96} />
                </div>
              ),
            },
            {
              dept: 'Studio 04',
              title: 'Hamper Studio',
              desc: 'Bespoke keepsake chests, woven baskets & marble trays paired with blooms, bakes & treats.',
              cta: 'Open Hamper Studio',
              route: '/create/hamper',
              visual: (
                <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                  <div style={{ width: '160px', transform: 'scale(0.36)', transformOrigin: 'top center', marginTop: '-12px' }}>
                    <CuratedHamperBoxScene
                      boxStyleId="keepsake_chest"
                      selectedFlowers={[{ id: 'rose', qty: 1 }, { id: 'peony', qty: 1 }]}
                      includeCake={true}
                      cupcakeCount={1}
                      selectedTreats={['truffle_box']}
                    />
                  </div>
                </div>
              ),
            },
          ].map((card) => (
            <motion.div
              key={card.title}
              whileHover={{ y: -5 }}
              onClick={() => navigate(card.route)}
              className="studio-portal-card"
              style={{
                background: '#FFFFFF',
                borderRadius: '18px',
                border: '1px solid rgba(86, 29, 43, 0.14)',
                padding: '28px 22px',
                boxShadow: '0 12px 30px rgba(86, 29, 43, 0.05)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div
                  style={{
                    background: '#FAF7F0',
                    borderRadius: '12px',
                    border: '1px solid #EFE5D8',
                    marginBottom: '18px',
                    padding: '8px',
                  }}
                >
                  {card.visual}
                </div>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#B8596E' }}>
                  {card.dept}
                </span>
                <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.5rem', color: '#561D2B', fontWeight: 400, marginTop: '4px' }}>
                  {card.title}
                </h3>
                <p style={{ fontSize: '0.86rem', color: '#655A5B', marginTop: '8px', lineHeight: 1.55 }}>
                  {card.desc}
                </p>
              </div>
              <div style={{ marginTop: '20px', display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#561D2B', fontWeight: 700, fontSize: '0.86rem' }}>
                <span>{card.cta}</span>
                <ArrowRight size={15} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section
        ref={stepsSectionRef}
        style={{ background: '#FFFFFF', padding: '88px 24px', borderTop: '1px solid #EAE0D2', borderBottom: '1px solid #EAE0D2' }}
      >
        <div style={{ maxWidth: '1140px', margin: '0 auto', textAlign: 'center' }}>
          <span style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '0.14em' }}>
            The Journey
          </span>
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.35rem', color: '#561D2B', marginTop: '6px', fontWeight: 400 }}>
            How Petal & Crumb Works
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))', gap: '22px', marginTop: '44px' }}>
            {[
              { num: '01', title: 'Compose', desc: 'Pick bespoke watercolour blooms, patisserie layers, or a keepsake hamper with live visual previews.' },
              { num: '02', title: 'Personalise', desc: 'Style foliage, wrappings, piped icing calligraphy, and pen a wax-sealed handwritten letter.' },
              { num: '03', title: 'Generate Link', desc: 'Save persistently and receive an unguessable URL with optional passcode lock or scheduled reveal.' },
              { num: '04', title: 'Delight', desc: 'Recipients unbox their gift anywhere in the world — watching stems bloom, blowing candles & unfolding your letter.' },
            ].map((step) => (
              <div
                key={step.num}
                className="step-card-anim"
                style={{
                  textAlign: 'left',
                  padding: '26px 22px',
                  borderRadius: '16px',
                  background: '#FAF7F0',
                  border: '1px solid #EFE5D8',
                }}
              >
                <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.1rem', color: '#B8596E', opacity: 0.75, display: 'block', lineHeight: 1 }}>
                  {step.num}
                </span>
                <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.3rem', color: '#561D2B', fontWeight: 400, margin: '12px 0 6px' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: '#655A5B', lineHeight: 1.55 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OCCASION SHELF (Zero Emoji Icons — Botanical Thumbnail Marks) */}
      <section style={{ padding: '88px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <span style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '0.14em' }}>
            Curated Occasions
          </span>
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.3rem', color: '#561D2B', marginTop: '6px', fontWeight: 400 }}>
            Thoughtful Templates for Every Moment
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 245px), 1fr))', gap: '16px' }}>
          {OCCASIONS_CONFIG.map((occ) => (
            <motion.button
              key={occ.id}
              type="button"
              whileHover={{ y: -3 }}
              onClick={() => navigate('/create/bouquet')}
              style={{
                textAlign: 'left',
                background: '#FFFFFF',
                borderRadius: '14px',
                border: '1px solid #EAE0D2',
                padding: '18px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
              }}
            >
              <div style={{ width: '44px', height: '44px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FlowerVector id={occ.flowerId || 'rose'} scale={0.48} withStem={false} />
              </div>
              <div>
                <div style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#B8596E' }}>
                  {occ.tag}
                </div>
                <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.18rem', color: '#561D2B', fontWeight: 400, marginTop: '2px' }}>
                  {occ.name}
                </h3>
                <p style={{ fontSize: '0.78rem', color: '#655A5B', marginTop: '3px', lineHeight: 1.4 }}>{occ.desc}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 6. CLOSING INVITATION */}
      <section style={{ background: 'linear-gradient(135deg, #3E121E 0%, #561D2B 100%)', color: '#FAF7F0', padding: '92px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: 'clamp(2.1rem, 4.5vw, 3.3rem)', lineHeight: 1.18, fontWeight: 400, margin: '0 0 14px' }}>
            Send a little world of thoughtful gifts.
          </h2>
          <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.25rem', color: '#F7D1DA', fontStyle: 'italic', margin: '0 auto 32px' }}>
            Start composing in any of our four digital atelier studios.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => navigate('/create/bouquet')}
              style={{
                background: '#FAF7F0',
                color: '#561D2B',
                border: 'none',
                padding: '14px 28px',
                borderRadius: '9999px',
                fontWeight: 700,
                fontSize: '0.94rem',
                cursor: 'pointer',
              }}
            >
              Bouquet Studio
            </button>
            <button
              type="button"
              onClick={() => navigate('/create/dessert/cake')}
              style={{
                background: 'transparent',
                color: '#FAF7F0',
                border: '1.5px solid rgba(250,247,240,0.45)',
                padding: '14px 28px',
                borderRadius: '9999px',
                fontWeight: 700,
                fontSize: '0.94rem',
                cursor: 'pointer',
              }}
            >
              Cake Studio
            </button>
            <button
              type="button"
              onClick={() => navigate('/create/hamper')}
              style={{
                background: 'transparent',
                color: '#FAF7F0',
                border: '1.5px solid rgba(250,247,240,0.45)',
                padding: '14px 28px',
                borderRadius: '9999px',
                fontWeight: 700,
                fontSize: '0.94rem',
                cursor: 'pointer',
              }}
            >
              Hamper Studio
            </button>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer style={{ background: '#2A0B14', color: '#FAF7F0', padding: '56px 24px 36px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <div style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.5rem', letterSpacing: '0.08em' }}>PETAL & CRUMB</div>
            <p style={{ color: '#D48C9A', fontSize: '0.88rem', marginTop: '4px', fontStyle: 'italic', fontFamily: 'Cormorant Garamond, serif' }}>
              A little world of thoughtful gifts.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '22px', fontSize: '0.86rem', flexWrap: 'wrap' }}>
            <span style={{ cursor: 'pointer', color: '#F7E4E6' }} onClick={() => navigate('/create/bouquet')}>Bouquet Studio</span>
            <span style={{ cursor: 'pointer', color: '#F7E4E6' }} onClick={() => navigate('/create/dessert/cake')}>Cake Studio</span>
            <span style={{ cursor: 'pointer', color: '#F7E4E6' }} onClick={() => navigate('/create/dessert/cupcake')}>Cupcake Studio</span>
            <span style={{ cursor: 'pointer', color: '#F7E4E6' }} onClick={() => navigate('/create/hamper')}>Hamper Studio</span>
            <span style={{ cursor: 'pointer', color: '#F7E4E6' }} onClick={() => navigate('/my-creations')}>My Creations</span>
          </div>
        </div>
        <div style={{ maxWidth: '1200px', margin: '36px auto 0', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px', textAlign: 'center', fontSize: '0.78rem', color: '#BCA4A8' }}>
          © {new Date().getFullYear()} Petal & Crumb Atelier.
        </div>
      </footer>
    </div>
  );
};
