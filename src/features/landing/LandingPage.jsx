import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from '../../lib/router';
import { OCCASIONS_CONFIG } from '../../config/occasions.config';
import { FlowerVector } from '../../components/studio/floralAssets';
import { ToppingVector } from '../../components/studio/dessertAssets';
import { Sparkles, ArrowRight, Heart, Gift, Mail, Star } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins safely
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// --------------------------------------------------------------------------
// 1. CINEMATIC PRELOADER COMPONENT (0% -> 100% Brocksbushes-style counter)
// --------------------------------------------------------------------------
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

    const totalDuration = seen ? 450 : 1200; // Snappy & elegant
    const start = performance.now();
    let animationFrame;
    let fallbackTimeout;

    const finish = () => {
      setPercent(100);
      try {
        sessionStorage.setItem('petal_crumb_intro_seen', 'true');
      } catch {
        // Ignore storage errors
      }
      setTimeout(() => {
        setIsDone(true);
        setTimeout(() => {
          if (onCompleteRef.current) onCompleteRef.current();
          setIsRemoved(true);
        }, 500);
      }, 150);
    };

    const updateLoader = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / totalDuration, 1);
      const eased = Math.pow(progress, 0.85);
      const currentVal = Math.floor(eased * 100);
      setPercent(currentVal);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateLoader);
      } else {
        finish();
      }
    };

    animationFrame = requestAnimationFrame(updateLoader);

    // Hard fallback safety: guarantee dismissal in case of background tab throttling
    fallbackTimeout = setTimeout(() => {
      finish();
    }, totalDuration + 500);

    return () => {
      cancelAnimationFrame(animationFrame);
      clearTimeout(fallbackTimeout);
    };
  }, []); // Run ONCE on mount

  if (isRemoved) return null;

  return (
    <div
      className={`cinematic-preloader-curtain ${isDone ? 'loaded' : ''}`}
      style={{
        opacity: isDone ? 0 : 1,
        transition: 'transform 0.65s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.5s ease',
      }}
    >
      <div style={{ textAlign: 'center', padding: '0 24px', maxWidth: '480px' }}>
        {/* Monogram Emblem */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'rgba(184,89,110,0.1)',
            border: '1px solid rgba(184,89,110,0.25)',
            marginBottom: '18px',
            color: '#561D2B',
            fontFamily: 'DM Serif Display, serif',
            fontSize: '1.35rem',
            letterSpacing: '1px',
          }}
        >
          P&C
        </div>

        {/* Brand Name */}
        <h2
          style={{
            fontFamily: 'DM Serif Display, serif',
            fontSize: '1.9rem',
            color: '#3E121E',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            margin: '0 0 4px',
          }}
        >
          Petal & Crumb
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontStyle: 'italic',
            fontSize: '1.1rem',
            color: '#8A5260',
            margin: '0 0 24px',
          }}
        >
          A little world of thoughtful gifts
        </p>

        {/* Percentage Counter */}
        <div
          style={{
            fontFamily: 'DM Serif Display, serif',
            fontSize: '2.8rem',
            color: '#561D2B',
            lineHeight: 1,
            fontWeight: 400,
            letterSpacing: '-1px',
          }}
        >
          {String(percent).padStart(2, '0')}
          <span style={{ fontSize: '1.3rem', color: '#B8596E', marginLeft: '4px' }}>%</span>
        </div>

        {/* Progress Fill Bar */}
        <div className="preloader-progress-track">
          <div className="preloader-progress-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------
// 2. MAIN LANDING PAGE COMPONENT
// --------------------------------------------------------------------------
export const LandingPage = () => {
  const navigate = useNavigate();
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const heroTextRef = useRef(null);
  const heroBouquetRef = useRef(null);
  const storySectionRef = useRef(null);
  const storyQuoteRef = useRef(null);
  const storyLeftImgRef = useRef(null);
  const storyRightImgRef = useRef(null);
  const studioCardsRef = useRef(null);
  const stepsSectionRef = useRef(null);

  // Parallax Layer Element Refs (zero re-renders via direct DOM updates)
  const bgParallaxRef = useRef(null);
  const midParallaxRef = useRef(null);
  const fgParallaxRef = useRef(null);
  const cherriesRef = useRef(null);

  const [isLoaderFinished, setIsLoaderFinished] = useState(false);

  // High-Performance RAF Mouse Parallax (Direct DOM transforms, NO React state updates)
  useEffect(() => {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let animId;

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      targetX = (e.clientX - innerWidth / 2) / (innerWidth / 2);
      targetY = (e.clientY - innerHeight / 2) / (innerHeight / 2);
    };

    const animateParallax = () => {
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      // Directly update transform styles without triggering any React render cycles
      if (bgParallaxRef.current) {
        bgParallaxRef.current.style.transform = `translate3d(${currentX * -10}px, ${currentY * -10}px, 0)`;
      }
      if (midParallaxRef.current) {
        midParallaxRef.current.style.transform = `translate3d(${currentX * -20}px, ${currentY * -20}px, 0)`;
      }
      if (heroBouquetRef.current) {
        heroBouquetRef.current.style.transform = `translate3d(${currentX * 12}px, ${currentY * 12}px, 0) rotate(${currentX * 1.5}deg)`;
      }
      if (fgParallaxRef.current) {
        fgParallaxRef.current.style.transform = `translate3d(${currentX * 32}px, ${currentY * 32}px, 0)`;
      }
      if (cherriesRef.current) {
        cherriesRef.current.style.transform = `translateY(${currentY * -14}px) rotate(12deg)`;
      }

      animId = requestAnimationFrame(animateParallax);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    animId = requestAnimationFrame(animateParallax);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  // GSAP Animations (Entrance & ScrollTrigger)
  useEffect(() => {
    if (!isLoaderFinished) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Hero Text Reveal Timeline
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      heroTl
        .fromTo(
          '.hero-tag-pill',
          { y: -25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, delay: 0.05 }
        )
        .fromTo(
          '.hero-title-line',
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.12 },
          '-=0.5'
        )
        .fromTo(
          '.hero-subtitle',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          '.hero-cta-btn',
          { scale: 0.94, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'back.out(1.4)' },
          '-=0.5'
        )
        .fromTo(
          heroBouquetRef.current,
          { scale: 0.9, opacity: 0, y: 20 },
          { scale: 1, opacity: 1, y: 0, duration: 1.2, ease: 'power2.out' },
          '-=1.0'
        );

      // 2. Scroll Scrub Parallax on Hero Elements
      if (heroRef.current) {
        gsap.to('.hero-parallax-bg', {
          y: 100,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 3. Brand Story Narrative (Brocksbushes-inspired scroll scrub)
      if (storySectionRef.current) {
        if (storyLeftImgRef.current) {
          gsap.fromTo(
            storyLeftImgRef.current,
            { y: 70, rotate: -5 },
            {
              y: -70,
              rotate: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: storySectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.2,
              },
            }
          );
        }

        if (storyRightImgRef.current) {
          gsap.fromTo(
            storyRightImgRef.current,
            { y: 90, rotate: 6 },
            {
              y: -60,
              rotate: -6,
              ease: 'none',
              scrollTrigger: {
                trigger: storySectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.4,
              },
            }
          );
        }

        gsap.fromTo(
          storyQuoteRef.current,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: storySectionRef.current,
              start: 'top 75%',
            },
          }
        );
      }

      // 4. Experience Cards Reveal
      if (studioCardsRef.current) {
        gsap.fromTo(
          '.experience-card-anim',
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.18,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: studioCardsRef.current,
              start: 'top 80%',
            },
          }
        );
      }

      // 5. Steps Section Stagger Reveal
      if (stepsSectionRef.current) {
        gsap.fromTo(
          '.step-card-anim',
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.14,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: stepsSectionRef.current,
              start: 'top 78%',
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [isLoaderFinished]);

  return (
    <div ref={rootRef} className="petal-crumb-landing" style={{ background: '#FAF7F2', overflowX: 'hidden' }}>
      
      {/* 0. CINEMATIC PERCENTAGE LOADER */}
      <CinematicLoader onComplete={() => setIsLoaderFinished(true)} />

      {/* 1. HERO SECTION: FULL SCREEN BOTANICAL SYMPHONY */}
      <section
        ref={heroRef}
        className="studio-hero"
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '100px 24px 80px',
          overflow: 'hidden',
          background: 'radial-gradient(ellipse at 50% 35%, #FFFDF9 0%, #FAF2E8 65%, #F2E4D2 100%)',
        }}
      >
        {/* Layer 1: Background Ambient Glow & Soft Bokeh */}
        <div
          ref={bgParallaxRef}
          className="hero-parallax-bg"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            overflow: 'hidden',
            willChange: 'transform',
          }}
        >
          {/* Soft background light blooms */}
          <div
            style={{
              position: 'absolute',
              top: '20%',
              left: '15%',
              width: '320px',
              height: '320px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,182,193,0.25) 0%, rgba(250,247,242,0) 70%)',
              filter: 'blur(30px)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '30%',
              right: '12%',
              width: '360px',
              height: '360px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(235,212,185,0.3) 0%, rgba(250,247,242,0) 70%)',
              filter: 'blur(35px)',
            }}
          />

          {/* Background Soft Bokeh Dots */}
          <div
            className="bokeh-background-particle"
            style={{
              position: 'absolute',
              top: '22%',
              left: '10%',
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: '#F9CCD5',
              opacity: 0.6,
            }}
          />
          <div
            className="bokeh-background-particle"
            style={{
              position: 'absolute',
              bottom: '25%',
              right: '14%',
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: '#EADBCC',
              opacity: 0.5,
              animationDelay: '3s',
            }}
          />
        </div>

        {/* Layer 2: Midground Crisp Drifting Petals & Leaves */}
        <div
          ref={midParallaxRef}
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            overflow: 'hidden',
            willChange: 'transform',
          }}
        >
          <div
            className="bokeh-midground-particle"
            style={{
              position: 'absolute',
              top: '18%',
              left: '22%',
              opacity: 0.75,
              animationDelay: '1.2s',
            }}
          >
            <FlowerVector id="sweet_pea" scale={0.7} />
          </div>

          <div
            className="bokeh-midground-particle"
            style={{
              position: 'absolute',
              top: '28%',
              right: '20%',
              opacity: 0.8,
              animationDelay: '2.5s',
            }}
          >
            <FlowerVector id="rose" scale={0.65} />
          </div>

          <div
            className="bokeh-midground-particle"
            style={{
              position: 'absolute',
              bottom: '22%',
              left: '14%',
              opacity: 0.7,
              animationDelay: '4s',
            }}
          >
            <FlowerVector id="peony" scale={0.6} />
          </div>
        </div>

        {/* Layer 3: Centerpiece Hero Botanical Arrangement (Strictly 2D, Swaying & Breathing) */}
        <div
          ref={heroBouquetRef}
          className="breathe-gentle"
          style={{
            position: 'relative',
            zIndex: 10,
            maxWidth: '560px',
            margin: '0 auto 24px',
            willChange: 'transform',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '320px',
              height: '240px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Background Foliage Stem (Photographic Cutout Monstera) */}
            <div
              className="botanical-sway-counter"
              style={{
                position: 'absolute',
                top: '-30px',
                left: '25px',
                width: '150px',
                height: '210px',
                opacity: 0.88,
                zIndex: 1,
                filter: 'drop-shadow(0 15px 22px rgba(45,65,40,0.18))',
              }}
            >
              <img
                src="/assets/studio/ref-monstera.png"
                alt="Monstera Foliage"
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>

            {/* Left Bloom: Garden Rose */}
            <div
              className="botanical-sway"
              style={{
                position: 'absolute',
                bottom: '10px',
                left: '20px',
                zIndex: 3,
                animationDelay: '1s',
              }}
            >
              <FlowerVector id="rose" scale={1.15} />
            </div>

            {/* Center Crown: Real Cutout Lily Bloom */}
            <div
              className="botanical-sway"
              style={{
                position: 'relative',
                zIndex: 5,
                transform: 'scale(1.22)',
                filter: 'drop-shadow(0 18px 30px rgba(86,29,43,0.26))',
              }}
            >
              <FlowerVector id="lily" scale={1.35} />
            </div>

            {/* Right Bloom: Peony */}
            <div
              className="botanical-sway-counter"
              style={{
                position: 'absolute',
                bottom: '15px',
                right: '25px',
                zIndex: 4,
                animationDelay: '1.8s',
              }}
            >
              <FlowerVector id="peony" scale={1.1} />
            </div>

            {/* Accent Botanical: Sweet Pea */}
            <div
              className="botanical-sway"
              style={{
                position: 'absolute',
                top: '-15px',
                right: '45px',
                zIndex: 2,
                opacity: 0.92,
              }}
            >
              <FlowerVector id="sweet_pea" scale={0.95} />
            </div>
          </div>
        </div>

        {/* Layer 4: Editorial Typography & Call To Action */}
        <div ref={heroTextRef} style={{ maxWidth: '880px', margin: '0 auto', position: 'relative', zIndex: 20 }}>
          {/* Brand Tagline Pill */}
          <div
            className="hero-tag-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 22px',
              borderRadius: '50px',
              background: 'rgba(255,255,255,0.92)',
              border: '1px solid rgba(184,89,110,0.22)',
              boxShadow: '0 6px 20px rgba(86,29,43,0.06)',
              marginBottom: '20px',
              backdropFilter: 'blur(8px)',
            }}
          >
            <Sparkles size={15} color="#B8596E" />
            <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#561D2B', letterSpacing: '0.5px' }}>
              Petal & Crumb • A little world of thoughtful gifts
            </span>
          </div>

          {/* Master Headline with Masked Reveals */}
          <h1
            style={{
              fontFamily: 'DM Serif Display, Cormorant Garamond, serif',
              fontSize: 'clamp(2.6rem, 5.8vw, 4.4rem)',
              color: '#3E121E',
              lineHeight: '1.14',
              letterSpacing: '-0.5px',
              fontWeight: 400,
              margin: '0 0 18px',
            }}
          >
            <span className="text-reveal-mask">
              <span className="hero-title-line text-reveal-child">Some feelings deserve</span>
            </span>
            <span className="text-reveal-mask">
              <em
                className="hero-title-line text-reveal-child"
                style={{ fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', color: '#B8596E' }}
              >
                more than just words.
              </em>
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="hero-subtitle"
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: '#6B6162',
              maxWidth: '640px',
              margin: '0 auto 36px',
              lineHeight: '1.65',
            }}
          >
            Handcraft a bespoke floral bouquet or artisanal dessert on elegant porcelain stands. Send a heartfelt digital reveal that blooms stem-by-stem right in their hands.
          </p>

          {/* Primary CTA Buttons */}
          <div style={{ display: 'flex', gap: '18px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => navigate('/create/bouquet')}
              className="hero-cta-btn"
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
                boxShadow: '0 12px 32px rgba(86,29,43,0.28)',
                transition: 'transform 0.25s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 16px 38px rgba(86,29,43,0.36)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(86,29,43,0.28)';
              }}
            >
              <span>Create a Bouquet</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => navigate('/create/dessert')}
              className="hero-cta-btn"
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
                boxShadow: '0 8px 24px rgba(86,29,43,0.06)',
                transition: 'transform 0.25s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
                e.currentTarget.style.background = '#FDF5F6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.background = '#FFFFFF';
              }}
            >
              <span>Create a Dessert</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Layer 5: Foreground High-Speed Bokeh Petals (Ultra Depth-of-Field) */}
        <div
          ref={fgParallaxRef}
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            overflow: 'hidden',
            willChange: 'transform',
            zIndex: 30,
          }}
        >
          <div
            className="bokeh-foreground-particle"
            style={{
              position: 'absolute',
              top: '12%',
              left: '6%',
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #FFAEC0, #E05283)',
              opacity: 0.85,
            }}
          />
          <div
            className="bokeh-foreground-particle"
            style={{
              position: 'absolute',
              bottom: '14%',
              right: '8%',
              width: '74px',
              height: '74px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #FFCCD5, #B8596E)',
              opacity: 0.8,
              animationDelay: '2.5s',
            }}
          />
        </div>
      </section>

      {/* 2. BRAND STORY NARRATIVE SECTION (Brocksbushes-inspired scroll scrub) */}
      <section
        ref={storySectionRef}
        style={{
          position: 'relative',
          padding: '120px 24px',
          background: '#FAF2E8',
          overflow: 'hidden',
          borderTop: '1px solid rgba(184,89,110,0.12)',
          borderBottom: '1px solid rgba(184,89,110,0.12)',
        }}
      >
        {/* Floating Ingredient 1: Left Monstera Leaf drifting on scroll */}
        <div
          ref={storyLeftImgRef}
          className="story-floating-ingredient"
          style={{
            top: '15%',
            left: '4%',
            width: '130px',
            opacity: 0.75,
          }}
        >
          <img
            src="/assets/studio/ref-monstera.png"
            alt="Botanical Accent"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>

        {/* Floating Ingredient 2: Right Stargazer Lily bloom drifting on scroll */}
        <div
          ref={storyRightImgRef}
          className="story-floating-ingredient"
          style={{
            bottom: '15%',
            right: '4%',
            width: '120px',
            opacity: 0.85,
          }}
        >
          <img
            src="/assets/studio/ref-lily.png"
            alt="Lily Accent"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>

        {/* Floating Cherries Ingredient (Right Upper) */}
        <div
          ref={cherriesRef}
          className="story-floating-ingredient"
          style={{
            top: '20%',
            right: '18%',
            opacity: 0.75,
            willChange: 'transform',
          }}
        >
          <ToppingVector id="cherries" scale={1.2} />
        </div>

        {/* Center Story Copy */}
        <div
          ref={storyQuoteRef}
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            textAlign: 'center',
            position: 'relative',
            zIndex: 10,
          }}
        >
          <span
            style={{
              fontSize: '0.8rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '2px',
              color: '#B8596E',
              display: 'block',
              marginBottom: '16px',
            }}
          >
            The Art of Thoughtful Gifting
          </span>

          <blockquote
            style={{
              fontFamily: 'DM Serif Display, Georgia, serif',
              fontSize: 'clamp(1.8rem, 3.8vw, 2.8rem)',
              color: '#3E121E',
              lineHeight: 1.35,
              fontWeight: 400,
              margin: '0 0 24px',
            }}
          >
            "Every stem is gathered with intention. Every cake is layered with delight. Because the greatest gifts aren't simply opened—they're remembered."
          </blockquote>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              color: '#8A5260',
              fontFamily: 'Cormorant Garamond, serif',
              fontStyle: 'italic',
              fontSize: '1.1rem',
            }}
          >
            <span>Handcrafted in the Petal & Crumb Studio</span>
            <span>•</span>
            <span>Made with genuine love</span>
          </div>
        </div>
      </section>

      {/* 3. THE TWO PRIMARY EXPERIENCE PORTALS (Bouquet & Dessert) */}
      <section
        ref={studioCardsRef}
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '100px 24px 60px',
          position: 'relative',
          zIndex: 20,
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1.5px' }}>
            Two Dedicated Studios
          </span>
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.6rem', color: '#3E121E', marginTop: '6px' }}>
            Choose Your Canvas
          </h2>
          <p style={{ color: '#6B6162', fontSize: '1.05rem', maxWidth: '540px', margin: '8px auto 0' }}>
            Select a studio below to begin composing your interactive gift.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '36px' }}>
          
          {/* CARD A: PETAL STUDIO */}
          <div
            onClick={() => navigate('/create/bouquet')}
            className="experience-card experience-card-anim"
            style={{
              background: '#FFFFFF',
              borderRadius: '28px',
              border: '1.5px solid rgba(184,89,110,0.2)',
              padding: '48px 36px',
              boxShadow: '0 20px 48px rgba(86,29,43,0.06)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'all 0.35s cubic-bezier(0.25, 1, 0.5, 1)',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-6px)';
              e.currentTarget.style.boxShadow = '0 28px 60px rgba(86,29,43,0.12)';
              e.currentTarget.style.borderColor = '#B8596E';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 20px 48px rgba(86,29,43,0.06)';
              e.currentTarget.style.borderColor = 'rgba(184,89,110,0.2)';
            }}
          >
            <div>
              {/* Studio Icon & 2D Botanical Fan Preview */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: '#FDF5F6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.8rem',
                  }}
                >
                  🌸
                </div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: '#B8596E',
                    letterSpacing: '1px',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    background: '#FDF5F6',
                  }}
                >
                  Max 12 Stems
                </span>
              </div>

              <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1.2px' }}>
                Studio 01
              </span>
              <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.2rem', color: '#561D2B', marginTop: '6px' }}>
                Petal Studio
              </h3>
              <p style={{ fontSize: '0.96rem', color: '#6B6162', marginTop: '14px', lineHeight: '1.65' }}>
                Compose a custom fresh bouquet from 12 botanical varieties. Layer fresh monstera and eucalyptus foliage, fold luxury Parisian wrapping, and tie an artisanal ribbon with a wax-sealed note.
              </p>

              {/* 2D Mini Fan Illustration */}
              <div
                style={{
                  height: '110px',
                  margin: '28px 0 10px',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'radial-gradient(circle, #FFFDFB 0%, #FAF5EE 100%)',
                  borderRadius: '16px',
                  border: '1px dashed rgba(184,89,110,0.25)',
                }}
              >
                <div style={{ position: 'absolute', transform: 'rotate(-18deg) translate(-35px, 0)' }}>
                  <FlowerVector id="rose" scale={0.7} />
                </div>
                <div style={{ position: 'absolute', transform: 'translate(0, -6px) scale(0.85)', zIndex: 3 }}>
                  <FlowerVector id="lily" scale={0.85} />
                </div>
                <div style={{ position: 'absolute', transform: 'rotate(18deg) translate(35px, 0)' }}>
                  <FlowerVector id="peony" scale={0.7} />
                </div>
              </div>
            </div>

            <div style={{ marginTop: '28px', display: 'flex', alignItems: 'center', gap: '8px', color: '#561D2B', fontWeight: 700, fontSize: '0.95rem' }}>
              <span>Enter Petal Studio</span>
              <ArrowRight size={18} />
            </div>
          </div>

          {/* CARD B: CRUMB STUDIO */}
          <div
            onClick={() => navigate('/create/dessert')}
            className="experience-card experience-card-anim"
            style={{
              background: '#FFFFFF',
              borderRadius: '28px',
              border: '1.5px solid rgba(184,89,110,0.2)',
              padding: '48px 36px',
              boxShadow: '0 20px 48px rgba(86,29,43,0.06)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'all 0.35s cubic-bezier(0.25, 1, 0.5, 1)',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-6px)';
              e.currentTarget.style.boxShadow = '0 28px 60px rgba(86,29,43,0.12)';
              e.currentTarget.style.borderColor = '#B8596E';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 20px 48px rgba(86,29,43,0.06)';
              e.currentTarget.style.borderColor = 'rgba(184,89,110,0.2)';
            }}
          >
            <div>
              {/* Studio Icon & Stand Badge */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: '#FDF5F6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.8rem',
                  }}
                >
                  🎂
                </div>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: '#B8596E',
                    letterSpacing: '1px',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    background: '#FDF5F6',
                  }}
                >
                  Porcelain Stands & Trays
                </span>
              </div>

              <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1.2px' }}>
                Studio 02
              </span>
              <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.2rem', color: '#561D2B', marginTop: '6px' }}>
                Crumb Studio
              </h3>
              <p style={{ fontSize: '0.96rem', color: '#6B6162', marginTop: '14px', lineHeight: '1.65' }}>
                Design celebration cakes, tiered cupcake stands, or dessert hampers. Layer sponge flavours, whip custom frostings, decorate with 12 fresh toppings, and light interactive candles.
              </p>

              {/* 2D Mini Cupcake Stand Illustration */}
              <div
                style={{
                  height: '110px',
                  margin: '28px 0 10px',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'radial-gradient(circle, #FFFDFB 0%, #FAF5EE 100%)',
                  borderRadius: '16px',
                  border: '1px dashed rgba(184,89,110,0.25)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <img
                    src="/assets/studio/ref-cupcake.png"
                    alt="Watercolor Cupcake"
                    style={{ height: '78px', width: 'auto', filter: 'drop-shadow(0 6px 12px rgba(86,29,43,0.15))' }}
                  />
                  <div style={{ textAlign: 'left' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#561D2B' }}>
                      Watercolour Cherry Swirl
                    </span>
                    <div style={{ fontSize: '0.7rem', color: '#8A5260' }}>On pedestal stand</div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '28px', display: 'flex', alignItems: 'center', gap: '8px', color: '#561D2B', fontWeight: 700, fontSize: '0.95rem' }}>
              <span>Enter Crumb Studio</span>
              <ArrowRight size={18} />
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS: THE 4-STEP REVEAL JOURNEY */}
      <section
        ref={stepsSectionRef}
        style={{
          background: '#FFFFFF',
          padding: '100px 24px',
          borderTop: '1px solid #EADBCC',
          borderBottom: '1px solid #EADBCC',
        }}
      >
        <div style={{ maxWidth: '1150px', margin: '0 auto', textAlign: 'center' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1.5px' }}>
            The Journey
          </span>
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.6rem', color: '#561D2B', marginTop: '6px' }}>
            How Petal & Crumb Works
          </h2>
          <p style={{ color: '#6B6162', fontSize: '1.05rem', maxWidth: '540px', margin: '10px auto 60px', lineHeight: 1.6 }}>
            From your hands to their screen in four thoughtful, interactive steps.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '28px' }}>
            {[
              { num: '01', title: 'Compose', desc: 'Pick your blooms up to 12 stems or choose cake & cupcake flavours with live real-time visual previews.' },
              { num: '02', title: 'Personalise', desc: 'Add fresh toppings, wrapping papers, candle toppers, and pen a handwritten wax-sealed letter.' },
              { num: '03', title: 'Share Privately', desc: 'Generate an unguessable private link. Optionally protect with a secret passcode or scheduled reveal date.' },
              { num: '04', title: 'Animated Reveal', desc: 'Your recipient unboxes a stem-by-stem floral bloom, blows out candles with confetti, and reads your note.' },
            ].map((step, idx) => (
              <div
                key={idx}
                className="step-card-anim"
                style={{
                  textAlign: 'left',
                  padding: '32px 26px',
                  borderRadius: '20px',
                  background: '#FAF7F2',
                  border: '1px solid #F0E6D8',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 28px rgba(86,29,43,0.06)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <span
                  style={{
                    fontFamily: 'DM Serif Display, serif',
                    fontSize: '2.4rem',
                    color: '#B8596E',
                    opacity: 0.75,
                    display: 'block',
                    lineHeight: 1,
                  }}
                >
                  {step.num}
                </span>
                <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.4rem', color: '#561D2B', margin: '14px 0 8px' }}>
                  {step.title}
                </h4>
                <p style={{ fontSize: '0.88rem', color: '#6B6162', lineHeight: '1.55' }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OCCASION SHELF */}
      <section style={{ padding: '100px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1.5px' }}>
            Curated Inspiration
          </span>
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.5rem', color: '#561D2B', marginTop: '6px' }}>
            Made for Every Occasion
          </h2>
          <p style={{ color: '#6B6162', fontSize: '1rem', marginTop: '8px' }}>
            Select an occasion to jumpstart your creation with tailored blooms, cake styles, and sentiment prompts.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
          {OCCASIONS_CONFIG.map((occ) => (
            <div
              key={occ.id}
              onClick={() => navigate('/create/bouquet')}
              style={{
                background: '#FFFFFF',
                borderRadius: '18px',
                border: '1px solid #EADBCC',
                padding: '24px',
                cursor: 'pointer',
                transition: 'all 0.25s cubic-bezier(0.25, 1, 0.5, 1)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(86,29,43,0.08)';
                e.currentTarget.style.borderColor = '#B8596E';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = '#EADBCC';
              }}
            >
              <span style={{ fontSize: '2rem' }}>{occ.icon}</span>
              <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.25rem', color: '#561D2B', marginTop: '12px' }}>
                {occ.name}
              </h4>
              <p style={{ fontSize: '0.82rem', color: '#6B6162', marginTop: '6px', lineHeight: '1.45' }}>
                {occ.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. GRAND FINALE SECTION: THE GIFTING INVITATION */}
      <section
        style={{
          background: 'linear-gradient(135deg, #3E121E 0%, #561D2B 100%)',
          color: '#FAF7F2',
          padding: '110px 24px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212,140,154,0.18) 0%, rgba(62,18,30,0) 70%)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ maxWidth: '780px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <Sparkles size={28} color="#FFCCD5" style={{ margin: '0 auto 16px' }} />
          <h2
            style={{
              fontFamily: 'DM Serif Display, Georgia, serif',
              fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
              lineHeight: 1.18,
              margin: '0 0 18px',
              fontWeight: 400,
            }}
          >
            Ready to send something unforgettable?
          </h2>
          <p
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
              color: '#FFCCD5',
              fontStyle: 'italic',
              margin: '0 auto 40px',
              maxWidth: '560px',
            }}
          >
            No shipping delays, no wilted petals. Pure, heartfelt digital delight delivered anywhere in the world in an instant.
          </p>

          <div style={{ display: 'flex', gap: '18px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => navigate('/create/bouquet')}
              style={{
                background: '#FAF7F2',
                color: '#561D2B',
                border: 'none',
                padding: '16px 36px',
                borderRadius: '50px',
                fontSize: '1rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                transition: 'transform 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-3px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <span>Create a Bouquet</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => navigate('/create/dessert')}
              style={{
                background: 'transparent',
                color: '#FAF7F2',
                border: '1.5px solid rgba(255,255,255,0.4)',
                padding: '16px 36px',
                borderRadius: '50px',
                fontSize: '1rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.borderColor = '#FFFFFF';
                e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <span>Create a Dessert</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 7. BRAND FOOTER */}
      <footer style={{ background: '#2B0B14', color: '#FAF7F2', padding: '70px 24px 40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '28px' }}>
          <div>
            <div style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.7rem', letterSpacing: '1.5px' }}>
              PETAL & CRUMB
            </div>
            <p style={{ color: '#D48C9A', fontSize: '0.92rem', marginTop: '6px', fontStyle: 'italic', fontFamily: 'Cormorant Garamond, serif' }}>
              A little world of thoughtful gifts.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '28px', fontSize: '0.9rem' }}>
            <span style={{ cursor: 'pointer', color: '#F7E4E6' }} onClick={() => navigate('/create/bouquet')}>Petal Studio</span>
            <span style={{ cursor: 'pointer', color: '#F7E4E6' }} onClick={() => navigate('/create/dessert')}>Crumb Studio</span>
            <span style={{ cursor: 'pointer', color: '#F7E4E6' }} onClick={() => navigate('/my-creations')}>My Creations</span>
          </div>
        </div>

        <div style={{ maxWidth: '1200px', margin: '48px auto 0', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px', textAlign: 'center', fontSize: '0.8rem', color: '#BCA4A8' }}>
          © {new Date().getFullYear()} Petal & Crumb. Handcrafted with love.
        </div>
      </footer>
    </div>
  );
};
