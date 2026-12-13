import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getPublicGift, recordGiftOpen, submitGiftReaction } from '../../lib/giftsApi';
import { LayeredBouquetScene } from '../../components/studio/LayeredBouquetScene';
import { HamperScene, CuratedHamperBoxScene } from '../../components/studio/HamperScene';
import { FlowerVector, RibbonBow } from '../../components/studio/floralAssets';
import { LETTER_PAPERS_CONFIG, WAX_SEALS_CONFIG } from '../../config/letterPapers.config';
import { useNavigate } from '../../lib/router';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Heart,
  Smile,
  Gift,
  Mail,
  Volume2,
  VolumeX,
  RotateCcw,
  Send,
  Lock,
  Clock,
  ArrowRight,
  Download,
  WifiOff,
  Wind,
} from 'lucide-react';

// Subtle floating 2D botanical petals overlay (GPU transform/opacity only)
const FloatingPetals = () => {
  const petals = useMemo(
    () => [
      { left: '8%', delay: 0, dur: 9, color: '#F39CB2', size: 16 },
      { left: '22%', delay: 2, dur: 11, color: '#FAD1DA', size: 13 },
      { left: '38%', delay: 4, dur: 10, color: '#E8BFA8', size: 15 },
      { left: '64%', delay: 1, dur: 12, color: '#F39CB2', size: 14 },
      { left: '80%', delay: 3, dur: 9.5, color: '#C4B3DB', size: 15 },
      { left: '92%', delay: 5, dur: 11.5, color: '#FAD1DA', size: 12 },
    ],
    []
  );

  return (
    <div aria-hidden="true" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 5 }}>
      {petals.map((p, i) => (
        <motion.div
          key={i}
          initial={{ y: -40, opacity: 0, rotate: 0 }}
          animate={{ y: '105vh', opacity: [0, 0.7, 0.7, 0], rotate: 240, x: [0, 18, -14, 12] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'absolute', left: p.left, top: 0 }}
        >
          <svg width={p.size} height={p.size * 0.7} viewBox="0 0 24 16">
            <path d="M 2 8 Q 12 0 22 8 Q 12 16 2 8 Z" fill={p.color} opacity="0.75" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export const GiftReveal = ({ slug }) => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [giftState, setGiftState] = useState(null);
  const [giftData, setGiftData] = useState(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState(null);

  // 0: Sealed Gift Parcel, 1: Ribbon Unwrapping & Seal Breaking, 2: Full Revealed Gift
  const [revealStage, setRevealStage] = useState(0);
  const [candlesLit, setCandlesLit] = useState(true);
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  const [selectedReaction, setSelectedReaction] = useState(null);
  const [thankYouNote, setThankYouNote] = useState('');
  const [thankYouSent, setThankYouSent] = useState(false);

  // Audio off by default (no autoplay)
  const [isMuted, setIsMuted] = useState(true);

  const playChime = (forcePlay = false) => {
    if (isMuted && !forcePlay) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + idx * 0.12 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.12 + 1.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.12);
        osc.stop(ctx.currentTime + idx * 0.12 + 1.25);
      });
    } catch {}
  };

  const loadGift = async (enteredPasscode = null) => {
    setLoading(true);
    setPasscodeError(null);
    try {
      const res = await getPublicGift(slug, enteredPasscode);
      setGiftState(res.status);
      // Save metadata across scheduled / passcode_required / success states so reveal_at displays cleanly
      if (res) {
        setGiftData(res);
      }
      if (res.status === 'success') {
        recordGiftOpen(slug);
      } else if (res.status === 'passcode_invalid') {
        setPasscodeError(res.message || 'Incorrect passcode. Please try again.');
      }
    } catch (err) {
      console.error('Error fetching public gift:', err);
      setGiftState('network_error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (slug) loadGift();
  }, [slug]);

  const triggerConfetti = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      confetti({
        particleCount: 70,
        spread: 68,
        origin: { y: 0.6 },
        colors: ['#D64161', '#F39CB2', '#E9C46A', '#899F89', '#FAF7F0'],
      });
    } catch {}
  };

  const handleOpenGift = () => {
    playChime();
    setRevealStage(1);
    setTimeout(() => {
      setRevealStage(2);
      triggerConfetti();
    }, 850);
  };

  const handleBlowCandles = () => {
    if (candlesLit) {
      setCandlesLit(false);
      triggerConfetti();
    } else {
      setCandlesLit(true);
    }
  };

  const handleDownloadMemory = () => {
    if (!giftData) return;
    const isBouquetGift = giftData.gift_type === 'bouquet';
    const cfg = giftData.configuration || {};
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#FAF5EC';
    ctx.fillRect(0, 0, 800, 600);
    ctx.strokeStyle = '#D4C5B0';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 752, 552);
    ctx.strokeStyle = '#561D2B';
    ctx.lineWidth = 1;
    ctx.strokeRect(32, 32, 736, 536);

    ctx.fillStyle = '#561D2B';
    ctx.font = 'bold 24px serif';
    ctx.textAlign = 'center';
    ctx.fillText('PETAL & CRUMB', 400, 80);

    ctx.fillStyle = '#B8596E';
    ctx.font = 'italic 16px serif';
    ctx.fillText('A little world of thoughtful gifts', 400, 110);

    ctx.fillStyle = '#3A281E';
    ctx.font = '22px serif';
    ctx.fillText(`Dearest ${giftData.recipient_name || 'Someone Special'},`, 400, 180);

    const text = isBouquetGift
      ? cfg.note?.text || 'Wishing you endless joy and beauty.'
      : cfg.letter?.body || 'Wishing you sweetness in every moment.';

    ctx.font = 'italic 20px serif';
    const words = text.split(' ');
    let line = '';
    let y = 240;
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      if (ctx.measureText(testLine).width > 600 && n > 0) {
        ctx.fillText(line, 400, y);
        line = words[n] + ' ';
        y += 34;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, 400, y);

    ctx.font = 'italic 22px cursive, serif';
    ctx.fillStyle = '#561D2B';
    ctx.fillText(`With love from ${giftData.sender_name || 'Someone Special'}`, 400, Math.max(y + 60, 480));

    const link = document.createElement('a');
    link.download = `petal-and-crumb-${slug}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleReaction = async (reaction) => {
    setSelectedReaction(reaction);
    await submitGiftReaction(slug, reaction, thankYouNote);
    triggerConfetti();
  };

  const handleSendThankYou = async (e) => {
    e.preventDefault();
    if (!selectedReaction && !thankYouNote.trim()) return;
    await submitGiftReaction(slug, selectedReaction || 'love', thankYouNote);
    setThankYouSent(true);
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#FAF7F0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <motion.div animate={{ scale: [0.95, 1.06, 0.95], rotate: [0, 6, -6, 0] }} transition={{ duration: 2.8, repeat: Infinity }}>
          <FlowerVector id="peony" scale={0.95} withStem={false} />
        </motion.div>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.35rem', color: '#561D2B', marginTop: '14px', fontStyle: 'italic' }}>
          Preparing your keepsake gift...
        </p>
      </div>
    );
  }

  if (giftState === 'scheduled') {
    return (
      <div style={{ minHeight: '100vh', background: '#FAF7F0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div style={{ maxWidth: '440px', width: '100%', background: '#FFFFFF', padding: '40px 32px', borderRadius: '20px', textAlign: 'center', border: '1px solid #EADBCC', boxShadow: '0 18px 40px rgba(86,29,43,0.08)' }}>
          <Clock size={42} color="#B8596E" style={{ margin: '0 auto 14px' }} />
          <h1 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.85rem', color: '#561D2B', fontWeight: 400 }}>
            Not quite yet...
          </h1>
          <p style={{ color: '#655A5B', fontSize: '0.94rem', marginTop: '10px', lineHeight: 1.55 }}>
            {giftData?.recipient_name ? `Dear ${giftData.recipient_name}, your` : 'Your'} handcrafted surprise is scheduled to bloom on:
          </p>
          <div style={{ margin: '18px 0', padding: '12px 16px', background: '#FAF5EE', borderRadius: '12px', fontWeight: 700, color: '#561D2B', fontSize: '0.98rem' }}>
            {giftData?.reveal_at ? new Date(giftData.reveal_at).toLocaleString() : 'Scheduled Time'}
          </div>
          <p style={{ fontSize: '0.8rem', color: '#8E8384' }}>
            Return when the appointed moment arrives to unwrap it.
          </p>
        </div>
      </div>
    );
  }

  if (giftState === 'passcode_required' || giftState === 'passcode_invalid') {
    return (
      <div style={{ minHeight: '100vh', background: '#FAF7F0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div style={{ maxWidth: '420px', width: '100%', background: '#FFFFFF', padding: '40px 32px', borderRadius: '20px', textAlign: 'center', border: '1px solid #EADBCC', boxShadow: '0 18px 40px rgba(86,29,43,0.08)' }}>
          <Lock size={40} color="#561D2B" style={{ margin: '0 auto 14px' }} />
          <h1 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.8rem', color: '#561D2B', fontWeight: 400 }}>
            Passcode Protected
          </h1>
          <p style={{ color: '#655A5B', fontSize: '0.9rem', marginTop: '8px' }}>
            Enter the secret passcode shared with you to unlock this gift.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); loadGift(passcodeInput); }} style={{ marginTop: '22px' }}>
            <input
              type="password"
              placeholder="Enter passcode"
              value={passcodeInput}
              onChange={(e) => setPasscodeInput(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: '10px',
                border: passcodeError ? '1.5px solid #B8324F' : '1px solid #DFD5C6',
                textAlign: 'center',
                fontSize: '1.05rem',
                letterSpacing: '2px',
              }}
            />
            {passcodeError && <p style={{ color: '#B8324F', fontSize: '0.82rem', marginTop: '6px' }}>{passcodeError}</p>}
            <button
              type="submit"
              style={{
                width: '100%',
                marginTop: '14px',
                background: '#561D2B',
                color: '#FAF7F0',
                border: 'none',
                padding: '12px',
                borderRadius: '9999px',
                fontWeight: 700,
                fontSize: '0.94rem',
                cursor: 'pointer',
                minHeight: '44px',
              }}
            >
              Unlock Gift
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (giftState === 'network_error') {
    return (
      <div style={{ minHeight: '100vh', background: '#FAF7F0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div style={{ maxWidth: '440px', width: '100%', background: '#FFFFFF', padding: '40px 32px', borderRadius: '20px', textAlign: 'center', border: '1px solid #EADBCC', boxShadow: '0 16px 36px rgba(86,29,43,0.06)' }}>
          <WifiOff size={40} color="#B8596E" style={{ margin: '0 auto 14px' }} />
          <h1 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.8rem', color: '#561D2B', fontWeight: 400 }}>
            Connection Error
          </h1>
          <p style={{ color: '#655A5B', fontSize: '0.9rem', marginTop: '10px', lineHeight: 1.55 }}>
            {giftData?.message || 'We could not reach the Petal & Crumb server to load this gift. Please verify network connectivity or backend configuration.'}
          </p>
          <button
            type="button"
            onClick={() => loadGift()}
            style={{
              marginTop: '20px',
              background: '#561D2B',
              color: '#FAF7F0',
              border: 'none',
              padding: '10px 24px',
              borderRadius: '9999px',
              fontWeight: 700,
              cursor: 'pointer',
              minHeight: '42px',
            }}
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (giftState === 'disabled' || giftState === 'expired' || giftState === 'not_found' || giftState === 'invalid_link' || !giftData || giftData.status !== 'success') {
    const title =
      giftState === 'disabled'
        ? 'Gift Unavailable'
        : giftState === 'expired'
        ? 'Gift Expired'
        : giftState === 'invalid_link'
        ? 'Invalid Link'
        : 'Gift Not Found';

    const desc =
      giftData?.message ||
      (giftState === 'disabled'
        ? 'This gift has been disabled by its creator.'
        : giftState === 'expired'
        ? 'This thoughtful gift link has expired.'
        : 'This gift link could not be found in our atelier registry.');

    return (
      <div style={{ minHeight: '100vh', background: '#FAF7F0', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div style={{ maxWidth: '440px', width: '100%', background: '#FFFFFF', padding: '40px 32px', borderRadius: '20px', textAlign: 'center', border: '1px solid #EADBCC' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '10px' }}>
            <FlowerVector id="lily" scale={0.75} withStem={false} />
          </div>
          <h1 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.8rem', color: '#561D2B', fontWeight: 400 }}>
            {title}
          </h1>
          <p style={{ color: '#655A5B', fontSize: '0.9rem', marginTop: '10px', lineHeight: 1.55 }}>
            {desc}
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            style={{
              marginTop: '22px',
              background: '#561D2B',
              color: '#FAF7F0',
              border: 'none',
              padding: '11px 26px',
              borderRadius: '9999px',
              fontWeight: 700,
              cursor: 'pointer',
              minHeight: '42px',
            }}
          >
            Visit Petal & Crumb Atelier
          </button>
        </div>
      </div>
    );
  }

  const { gift_type, configuration = {}, sender_name, recipient_name } = giftData;
  const isBouquet = gift_type === 'bouquet';
  const isHamper = gift_type === 'hamper' || configuration.dessertType === 'hamper';

  const activePaper = LETTER_PAPERS_CONFIG.find((p) => p.id === configuration.letter?.paperId) || LETTER_PAPERS_CONFIG[0];
  const activeSeal = WAX_SEALS_CONFIG.find((s) => s.id === configuration.letter?.waxSealId) || WAX_SEALS_CONFIG[0];

  return (
    <div
      className="gift-reveal-screen"
      style={{
        minHeight: '100vh',
        background: 'radial-gradient(circle at 50% 25%, #FFFDF9 0%, #FAF2E9 100%)',
        position: 'relative',
        padding: '36px 18px 84px',
        overflow: 'hidden',
      }}
    >
      {revealStage === 2 && <FloatingPetals />}

      {/* Audio Toggle (Off by default) */}
      <div style={{ position: 'fixed', top: '18px', right: '18px', zIndex: 90 }}>
        <button
          type="button"
          onClick={() => {
            const nextMuted = !isMuted;
            setIsMuted(nextMuted);
            if (!nextMuted) playChime(true);
          }}
          style={{
            background: 'rgba(255,255,255,0.9)',
            border: '1px solid #DFD5C6',
            borderRadius: '50%',
            width: '42px',
            height: '42px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#561D2B',
            boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
          }}
          aria-label={isMuted ? 'Enable gentle chime sound' : 'Mute sound'}
          title={isMuted ? 'Turn on gentle chime' : 'Mute sound'}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>

      <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 10 }}>
        <AnimatePresence mode="wait">
          {/* STAGE 0: WAX-SEALED KEEPSAKE PARCEL */}
          {revealStage === 0 && (
            <motion.div
              key="stage-0"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.5 }}
              style={{ padding: '48px 16px' }}
            >
              <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '0.14em' }}>
                Special Delivery {recipient_name ? `for ${recipient_name}` : ''}
              </span>
              <h1 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2rem, 5vw, 2.9rem)', color: '#561D2B', marginTop: '8px', fontWeight: 400 }}>
                Someone made something special for you.
              </h1>
              {sender_name && (
                <p style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.65rem', color: '#7E384D', marginTop: '4px' }}>
                  Handcrafted by {sender_name}
                </p>
              )}

              {/* Wax-Sealed Ribbon Parcel */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
                animate={{ y: [0, -7, 0] }}
                transition={{ y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' } }}
                onClick={handleOpenGift}
                style={{
                  width: '210px',
                  height: '210px',
                  borderRadius: '28px',
                  background: 'linear-gradient(145deg, #FFFDF9 0%, #F4E8D8 100%)',
                  border: '1.5px solid #DFCFC0',
                  boxShadow: '0 24px 55px rgba(86,29,43,0.14)',
                  margin: '36px auto',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  cursor: 'pointer',
                }}
              >
                <div style={{ position: 'absolute', top: '-26px', left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none' }}>
                  <RibbonBow ribbonId={configuration.ribbonId || configuration.hamper?.ribbonId || 'satin_blush'} scale={0.75} />
                </div>
                <div
                  style={{
                    width: '68px',
                    height: '68px',
                    borderRadius: '50%',
                    background: activeSeal.color || '#8A1C24',
                    boxShadow: '0 8px 20px rgba(86, 29, 43, 0.28)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FAF7F0',
                    fontFamily: 'DM Serif Display, serif',
                    fontSize: '1.35rem',
                    marginTop: '14px',
                  }}
                >
                  {activeSeal.monogram || 'P&C'}
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#561D2B', marginTop: '14px', letterSpacing: '0.04em' }}>
                  Tap to Break Wax Seal
                </span>
              </motion.button>

              <div>
                <button
                  type="button"
                  onClick={handleOpenGift}
                  style={{
                    background: '#561D2B',
                    color: '#FAF7F0',
                    border: 'none',
                    padding: '15px 34px',
                    borderRadius: '9999px',
                    fontSize: '1rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 12px 30px rgba(86,29,43,0.24)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    minHeight: '48px',
                  }}
                >
                  <Gift size={18} />
                  <span>Open Your Gift</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* STAGE 1: RIBBON UNWRAPPING TRANSITION */}
          {revealStage === 1 && (
            <motion.div
              key="stage-1"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1.04 }}
              exit={{ opacity: 0, scale: 1.12 }}
              transition={{ duration: 0.5 }}
              style={{ padding: '110px 20px' }}
            >
              <motion.div animate={{ rotate: [0, 12, -12, 0], scale: [1, 1.15, 1] }} transition={{ duration: 0.8 }}>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <RibbonBow ribbonId={configuration.ribbonId || configuration.hamper?.ribbonId || 'satin_blush'} scale={1.1} />
                </div>
              </motion.div>
              <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.9rem', fontStyle: 'italic', color: '#561D2B', marginTop: '16px', fontWeight: 500 }}>
                Untying silk ribbon & unfolding your surprise...
              </h2>
            </motion.div>
          )}

          {/* STAGE 2: FULL ANIMATED GIFT COMPOSITION + WAX-SEALED LETTER */}
          {revealStage === 2 && (
            <motion.div
              key="stage-2"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div style={{ marginBottom: '16px' }}>
                <span style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '0.14em' }}>
                  Handcrafted Just For {recipient_name || 'You'}
                </span>
                <h1 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(1.9rem, 4vw, 2.5rem)', color: '#561D2B', marginTop: '4px', fontWeight: 400 }}>
                  {isBouquet
                    ? 'Your Blooming Botanical Bouquet'
                    : isHamper
                    ? 'Your Curated Atelier Hamper'
                    : configuration.dessertType === 'cake'
                    ? 'Your Celebration Cake'
                    : 'Your Tiered Cupcake Collection'}
                </h1>
              </div>

              {/* Revealed Scene */}
              <div style={{ margin: '24px auto', display: 'flex', justifyContent: 'center' }}>
                {isBouquet ? (
                  <LayeredBouquetScene
                    flowers={configuration.flowers || []}
                    foliageId={configuration.foliageId}
                    wrappingId={configuration.wrappingId}
                    ribbonId={configuration.ribbonId}
                    arrangementStyle={configuration.arrangementStyle || 'round'}
                    bouquetSize={configuration.bouquetSize || 1}
                    seed={configuration.seed || 42}
                    animateBloom={true}
                    note={configuration.note}
                    scale={1}
                  />
                ) : isHamper ? (
                  <CuratedHamperBoxScene {...(configuration.hamper || {})} scale={1} />
                ) : (
                  <HamperScene
                    hamperConfig={configuration.hamper || {}}
                    dessertType={configuration.dessertType || 'cake'}
                    cakeData={{
                      ...(configuration.cake || {}),
                      candlesLit,
                      onBlowCandles: handleBlowCandles,
                    }}
                    cupcakeData={configuration.cupcakeBox || {}}
                    scale={1}
                  />
                )}
              </div>

              {/* Interactive Candle Blowout Button for Cake */}
              {!isBouquet && !isHamper && configuration.dessertType === 'cake' && configuration.cake?.candleCount > 0 && (
                <div style={{ margin: '12px 0 24px' }}>
                  <button
                    type="button"
                    onClick={handleBlowCandles}
                    style={{
                      background: candlesLit ? '#FAF0E6' : '#ECF2EC',
                      border: `1px solid ${candlesLit ? '#E29578' : '#899F89'}`,
                      color: candlesLit ? '#8A1C24' : '#355338',
                      padding: '10px 22px',
                      borderRadius: '9999px',
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      minHeight: '42px',
                    }}
                  >
                    <Wind size={15} />
                    <span>{candlesLit ? 'Make a Wish & Blow Out Candles' : 'Wish Granted — Relight Candles'}</span>
                  </button>
                </div>
              )}

              {/* WAX-SEALED NOTE / LETTER WITH ANIMATED UNFOLD */}
              <div style={{ maxWidth: '580px', margin: '28px auto' }}>
                {!isLetterOpen && !isBouquet ? (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setIsLetterOpen(true)}
                    style={{
                      width: '100%',
                      padding: '32px 24px',
                      background: '#F4E8D8',
                      borderRadius: '18px',
                      border: '1px solid #DFCFC0',
                      boxShadow: '0 14px 32px rgba(86,29,43,0.08)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <div
                      style={{
                        width: '52px',
                        height: '52px',
                        borderRadius: '50%',
                        background: activeSeal.color,
                        color: '#FAF7F0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'DM Serif Display, serif',
                        fontSize: '1.15rem',
                      }}
                    >
                      {activeSeal.monogram}
                    </div>
                    <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.3rem', color: '#561D2B' }}>
                      Unfold Accompanying Sweet Letter
                    </span>
                  </motion.button>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      background: isBouquet ? '#FFFFFF' : activePaper.bg,
                      color: isBouquet ? '#3A281E' : activePaper.textColor,
                      borderRadius: '20px',
                      border: `1px solid ${isBouquet ? '#EADBCC' : activePaper.borderColor}`,
                      padding: '32px 28px',
                      boxShadow: '0 16px 40px rgba(86,29,43,0.07)',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#B8596E', marginBottom: '10px' }}>
                      <Mail size={15} />
                      <span style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        {isBouquet ? 'A Heartfelt Note For You' : configuration.letter?.title || 'A Sweet Letter For You'}
                      </span>
                    </div>

                    <div
                      style={{
                        fontFamily: isBouquet ? configuration.note?.font || 'Caveat, cursive' : configuration.letter?.font || 'Caveat, cursive',
                        fontSize: '1.35rem',
                        lineHeight: 1.6,
                        margin: '16px 0',
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {isBouquet
                        ? configuration.note?.text || 'Wishing you endless joy and beauty.'
                        : configuration.letter?.body || 'Wishing you sweetness in every moment.'}
                    </div>

                    <div style={{ textAlign: 'right', marginTop: '16px' }}>
                      <div style={{ fontSize: '0.92rem', color: '#756A69', fontStyle: 'italic' }}>Warmly,</div>
                      {configuration.letter?.signatureType === 'drawn' && configuration.letter?.signatureSvg && !isBouquet ? (
                        <img
                          src={configuration.letter.signatureSvg}
                          alt="Sender handwritten signature"
                          style={{ height: '42px', display: 'inline-block', marginTop: '4px' }}
                        />
                      ) : (
                        <div style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.55rem', color: '#561D2B', marginTop: '2px' }}>
                          {sender_name || configuration.letter?.senderName || 'With love'}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* RECIPIENT REACTION & THANK YOU REPLY */}
              <div style={{ maxWidth: '520px', margin: '28px auto', background: '#FAF5EE', padding: '24px', borderRadius: '18px', border: '1px solid #DFD5C6' }}>
                <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.25rem', color: '#561D2B', marginBottom: '12px', fontWeight: 400 }}>
                  Send a Note Back
                </h3>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  {[
                    { id: 'love', label: 'Love it', Icon: Heart },
                    { id: 'smile', label: 'Made me smile', Icon: Smile },
                    { id: 'delighted', label: 'So thoughtful', Icon: Sparkles },
                  ].map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleReaction(id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 16px',
                        borderRadius: '9999px',
                        background: selectedReaction === id ? '#561D2B' : '#FFFFFF',
                        color: selectedReaction === id ? '#FAF7F0' : '#561D2B',
                        border: '1px solid #DFD5C6',
                        fontWeight: 600,
                        fontSize: '0.84rem',
                        cursor: 'pointer',
                        minHeight: '40px',
                      }}
                    >
                      <Icon size={14} />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>

                {!thankYouSent ? (
                  <form onSubmit={handleSendThankYou} style={{ marginTop: '14px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <input
                      type="text"
                      placeholder="Write a thank-you note back..."
                      value={thankYouNote}
                      onChange={(e) => setThankYouNote(e.target.value)}
                      style={{ flex: 1, minWidth: '190px', padding: '10px 14px', borderRadius: '9999px', border: '1px solid #DFD5C6', fontSize: '0.85rem' }}
                    />
                    <button
                      type="submit"
                      style={{
                        background: '#561D2B',
                        color: '#FAF7F0',
                        border: 'none',
                        padding: '10px 18px',
                        borderRadius: '9999px',
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        minHeight: '40px',
                      }}
                    >
                      <Send size={13} />
                      <span>Send</span>
                    </button>
                  </form>
                ) : (
                  <div style={{ marginTop: '12px', color: '#355338', fontSize: '0.85rem', fontWeight: 600 }}>
                    Your thank-you reply has been sent.
                  </div>
                )}
              </div>

              {/* FOOTER CTAs */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '30px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={handleDownloadMemory}
                  style={{
                    background: '#FAF5EE',
                    color: '#561D2B',
                    border: '1px solid #DFD5C6',
                    padding: '11px 22px',
                    borderRadius: '9999px',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    minHeight: '44px',
                  }}
                >
                  <Download size={15} />
                  <span>Save Keepsake Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsLetterOpen(false);
                    setRevealStage(0);
                  }}
                  style={{
                    background: '#FFFFFF',
                    color: '#561D2B',
                    border: '1px solid #561D2B',
                    padding: '11px 22px',
                    borderRadius: '9999px',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    minHeight: '44px',
                  }}
                >
                  <RotateCcw size={15} />
                  <span>Replay Reveal</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/')}
                  style={{
                    background: '#561D2B',
                    color: '#FAF7F0',
                    border: 'none',
                    padding: '11px 26px',
                    borderRadius: '9999px',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    minHeight: '44px',
                  }}
                >
                  <span>Make a Gift Back</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
