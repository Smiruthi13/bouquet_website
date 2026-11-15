import React, { useState, useEffect } from 'react';
import { getPublicGift, recordGiftOpen, submitGiftReaction } from '../../lib/giftsApi';
import { LayeredBouquetScene } from '../../components/studio/LayeredBouquetScene';
import { LayeredCakeScene, LayeredCupcakeScene } from '../../components/studio/dessertAssets';
import { HamperScene } from '../../components/studio/HamperScene';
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
  ArrowRight
} from 'lucide-react';

export const GiftReveal = ({ slug }) => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [giftState, setGiftState] = useState(null); // 'success', 'scheduled', 'passcode_required', 'expired', 'disabled', 'not_found'
  const [giftData, setGiftData] = useState(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState(null);

  // Unboxing & Animation Stages
  // 0: Wrapped Gift Box / Envelope with "Open Your Gift"
  // 1: Unboxing opening animation
  // 2: Full blooming reveal + Confetti burst
  const [revealStage, setRevealStage] = useState(0);

  // Candles State for Cake
  const [candlesLit, setCandlesLit] = useState(true);

  // Letter Flip / Unfold state
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  // Recipient Reaction & Thank You State
  const [selectedReaction, setSelectedReaction] = useState(null);
  const [thankYouNote, setThankYouNote] = useState('');
  const [thankYouSent, setThankYouSent] = useState(false);

  // Ambient Audio State (Off by default as required)
  const [isMuted, setIsMuted] = useState(true);

  // Fetch gift on load
  const loadGift = async (enteredPasscode = null) => {
    setLoading(true);
    setPasscodeError(null);
    try {
      const res = await getPublicGift(slug, enteredPasscode);
      setGiftState(res.status);

      if (res.status === 'success') {
        setGiftData(res);
        // Record open event
        recordGiftOpen(slug);
      } else if (res.status === 'passcode_invalid') {
        setPasscodeError('Incorrect passcode. Please try again.');
      }
    } catch (err) {
      console.error('Error fetching public gift:', err);
      setGiftState('not_found');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (slug) {
      loadGift();
    }
  }, [slug]);

  // Trigger celebration confetti
  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#E05283', '#F799B5', '#FFD166', '#96A896', '#FAF4EB'],
      });
    } catch (e) {}
  };

  // Open Gift Box Action
  const handleOpenGift = () => {
    setRevealStage(1);
    setTimeout(() => {
      setRevealStage(2);
      triggerConfetti();
    }, 900);
  };

  // Blow out candles action
  const handleBlowCandles = () => {
    if (candlesLit) {
      setCandlesLit(false);
      triggerConfetti();
    } else {
      setCandlesLit(true);
    }
  };

  // Download keepsake memory card
  const handleDownloadMemory = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');

    // Background parchment
    ctx.fillStyle = '#FAF5EC';
    ctx.fillRect(0, 0, 800, 600);

    // Decorative double border
    ctx.strokeStyle = '#D4C5B0';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, 752, 552);
    ctx.strokeStyle = '#561D2B';
    ctx.lineWidth = 1;
    ctx.strokeRect(32, 32, 736, 536);

    // Header branding
    ctx.fillStyle = '#561D2B';
    ctx.font = 'bold 24px serif';
    ctx.textAlign = 'center';
    ctx.fillText('PETAL & CRUMB', 400, 80);

    ctx.fillStyle = '#B8596E';
    ctx.font = 'italic 16px serif';
    ctx.fillText('A little world of thoughtful gifts', 400, 110);

    // Recipient line
    ctx.fillStyle = '#3A281E';
    ctx.font = '22px serif';
    ctx.fillText(`Dearest ${recipient_name || 'Someone Special'},`, 400, 180);

    // Note body (multiline wrap)
    const text = isBouquet
      ? configuration.note?.text || 'Wishing you endless joy and beauty.'
      : configuration.letter?.body || 'Wishing you sweetness in every moment.';

    ctx.font = 'italic 20px serif';
    const words = text.split(' ');
    let line = '';
    let y = 240;
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > 600 && n > 0) {
        ctx.fillText(line, 400, y);
        line = words[n] + ' ';
        y += 34;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, 400, y);

    // Sign off
    ctx.font = 'italic 22px cursive, serif';
    ctx.fillStyle = '#561D2B';
    ctx.fillText(`With love from ${sender_name || 'Someone Special'}`, 400, Math.max(y + 60, 480));

    // Date
    ctx.font = '14px sans-serif';
    ctx.fillStyle = '#9B9192';
    ctx.fillText(new Date().toLocaleDateString(undefined, { dateStyle: 'long' }), 400, 530);

    // Trigger download
    const link = document.createElement('a');
    link.download = `petal-and-crumb-gift-${slug}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  // Submit reaction
  const handleReaction = async (reaction) => {
    setSelectedReaction(reaction);
    await submitGiftReaction(slug, reaction, thankYouNote);
    triggerConfetti();
  };

  const handleSendThankYou = async (e) => {
    e.preventDefault();
    if (!selectedReaction && !thankYouNote) return;
    await submitGiftReaction(slug, selectedReaction || 'love', thankYouNote);
    setThankYouSent(true);
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#FAF7F2', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div className="blooming-loader" style={{ fontSize: '3rem', animation: 'spin 3s linear infinite' }}>
          🌸
        </div>
        <p style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', color: '#561D2B', marginTop: '16px', fontStyle: 'italic' }}>
          Preparing something special for you...
        </p>
      </div>
    );
  }

  // Graceful handling of Scheduled / Locked / Expired states
  if (giftState === 'scheduled') {
    return (
      <div style={{ minHeight: '100vh', background: '#FAF7F2', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div style={{ maxWidth: '440px', background: '#FFFFFF', padding: '40px 32px', borderRadius: '24px', textAlign: 'center', border: '1px solid #EADBCC', boxShadow: '0 20px 40px rgba(86,29,43,0.08)' }}>
          <Clock size={48} color="#B8596E" style={{ margin: '0 auto 16px' }} />
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.8rem', color: '#561D2B' }}>
            Not quite yet...
          </h2>
          <p style={{ color: '#6B6162', fontSize: '0.95rem', marginTop: '10px', lineHeight: '1.5' }}>
            A thoughtful surprise was prepared for you, but it is scheduled to bloom on:
          </p>
          <div style={{ margin: '20px 0', padding: '12px', background: '#FAF5EE', borderRadius: '12px', fontWeight: 700, color: '#561D2B', fontSize: '1rem' }}>
            {giftData?.reveal_at ? new Date(giftData.reveal_at).toLocaleString() : 'Soon'}
          </div>
          <p style={{ fontSize: '0.8rem', color: '#888' }}>
            Please return when the clock strikes to open your gift!
          </p>
        </div>
      </div>
    );
  }

  if (giftState === 'passcode_required' || giftState === 'passcode_invalid') {
    return (
      <div style={{ minHeight: '100vh', background: '#FAF7F2', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div style={{ maxWidth: '420px', width: '100%', background: '#FFFFFF', padding: '40px 32px', borderRadius: '24px', textAlign: 'center', border: '1px solid #EADBCC', boxShadow: '0 20px 40px rgba(86,29,43,0.08)' }}>
          <Lock size={44} color="#561D2B" style={{ margin: '0 auto 16px' }} />
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.8rem', color: '#561D2B' }}>
            Passcode Protected
          </h2>
          <p style={{ color: '#6B6162', fontSize: '0.9rem', marginTop: '8px' }}>
            The creator protected this gift with a secret passcode.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); loadGift(passcodeInput); }} style={{ marginTop: '24px' }}>
            <input
              type="password"
              placeholder="Enter passcode..."
              value={passcodeInput}
              onChange={(e) => setPasscodeInput(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: '12px',
                border: passcodeError ? '1.5px solid #D13368' : '1px solid #DFD5C6',
                textAlign: 'center',
                fontSize: '1.1rem',
                letterSpacing: '3px',
              }}
            />
            {passcodeError && (
              <p style={{ color: '#D13368', fontSize: '0.8rem', marginTop: '6px' }}>
                {passcodeError}
              </p>
            )}
            <button
              type="submit"
              style={{
                width: '100%',
                marginTop: '16px',
                background: '#561D2B',
                color: '#FAF7F2',
                border: 'none',
                padding: '12px',
                borderRadius: '50px',
                fontWeight: 700,
                fontSize: '0.95rem',
                cursor: 'pointer',
              }}
            >
              Unlock Gift ✨
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (giftState === 'network_error') {
    return (
      <div style={{ minHeight: '100vh', background: '#FAF7F2', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div style={{ maxWidth: '440px', background: '#FFFFFF', padding: '40px 32px', borderRadius: '24px', textAlign: 'center', border: '1px solid #EADBCC', boxShadow: '0 16px 40px rgba(86,29,43,0.06)' }}>
          <span style={{ fontSize: '3rem' }}>📡</span>
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.8rem', color: '#561D2B', marginTop: '12px' }}>
            Connection Error
          </h2>
          <p style={{ color: '#6B6162', fontSize: '0.9rem', marginTop: '10px', lineHeight: '1.5' }}>
            We could not reach the gift server to load this surprise. Please check your internet connection or retry.
          </p>
          <button
            type="button"
            onClick={() => loadGift()}
            style={{
              marginTop: '20px',
              background: '#561D2B',
              color: '#FAF7F2',
              border: 'none',
              padding: '10px 24px',
              borderRadius: '50px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (giftState === 'disabled' || giftState === 'expired' || giftState === 'not_found' || giftState === 'invalid_link' || !giftData) {
    const title =
      giftState === 'disabled'
        ? 'Gift Unavailable'
        : giftState === 'expired'
        ? 'Gift Expired'
        : giftState === 'invalid_link'
        ? 'Invalid Link'
        : 'Gift Not Found';

    const desc =
      giftState === 'disabled'
        ? 'This gift has been temporarily disabled by its creator.'
        : giftState === 'expired'
        ? 'This thoughtful gift was set to expire and is no longer available.'
        : giftState === 'invalid_link'
        ? 'The link provided was empty or malformed.'
        : 'This gift does not exist in our studio registry. Please check the slug or ask the creator for a fresh link.';

    return (
      <div style={{ minHeight: '100vh', background: '#FAF7F2', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
        <div style={{ maxWidth: '440px', background: '#FFFFFF', padding: '40px 32px', borderRadius: '24px', textAlign: 'center', border: '1px solid #EADBCC' }}>
          <span style={{ fontSize: '3rem' }}>🌸</span>
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.8rem', color: '#561D2B', marginTop: '12px' }}>
            {title}
          </h2>
          <p style={{ color: '#6B6162', fontSize: '0.9rem', marginTop: '10px' }}>
            {desc}
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            style={{
              marginTop: '20px',
              background: '#561D2B',
              color: '#FAF7F2',
              border: 'none',
              padding: '10px 24px',
              borderRadius: '50px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Visit Petal & Crumb Studio
          </button>
        </div>
      </div>
    );
  }

  const { gift_type, configuration = {}, sender_name, recipient_name } = giftData;
  const isBouquet = gift_type === 'bouquet';

  return (
    <div
      className="gift-reveal-screen"
      style={{
        minHeight: '100vh',
        background: 'radial-gradient(circle at 50% 30%, #FFFDF9 0%, #FAF2E9 100%)',
        position: 'relative',
        padding: '40px 20px 80px',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Audio Toggle */}
      <div style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 90 }}>
        <button
          type="button"
          onClick={() => setIsMuted(prev => !prev)}
          style={{
            background: 'rgba(255,255,255,0.85)',
            border: '1px solid #DFD5C6',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
            color: '#561D2B',
          }}
          title={isMuted ? 'Turn on gentle atmosphere sound' : 'Mute sound'}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        
        {/* STAGE 0: ENVELOPE / GIFT BOX INTRO */}
        {revealStage === 0 && (
          <div className="reveal-intro-card" style={{ padding: '60px 20px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1px' }}>
              Special Delivery for {recipient_name || 'You'}
            </span>
            <h1 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.8rem', color: '#561D2B', marginTop: '8px' }}>
              Someone made something special for you.
            </h1>
            {sender_name && (
              <p style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.6rem', color: '#7E384D', marginTop: '4px' }}>
                With love from {sender_name}
              </p>
            )}

            {/* Floating Gift Box / Wax Seal Presentation */}
            <div
              style={{
                width: '180px',
                height: '180px',
                borderRadius: '32px',
                background: '#FAF0E6',
                border: '2px solid #EADBCC',
                boxShadow: '0 24px 60px rgba(86,29,43,0.14)',
                margin: '40px auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                animation: 'floatSlow 4s ease-in-out infinite',
                cursor: 'pointer',
              }}
              onClick={handleOpenGift}
            >
              <div
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  background: '#8A1C24',
                  boxShadow: '0 6px 18px rgba(138,28,36,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FAF5EB',
                  fontSize: '2rem',
                }}
              >
                {isBouquet ? '🌸' : '🎂'}
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#6B4A38', marginTop: '14px' }}>
                Break Wax Seal
              </span>
            </div>

            <button
              type="button"
              onClick={handleOpenGift}
              style={{
                background: '#561D2B',
                color: '#FAF7F2',
                border: 'none',
                padding: '16px 36px',
                borderRadius: '50px',
                fontFamily: 'DM Sans, sans-serif',
                fontSize: '1.05rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 12px 30px rgba(86,29,43,0.25)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Gift size={20} />
              <span>Open Your Gift</span>
            </button>
          </div>
        )}

        {/* STAGE 1: UNBOXING TRANSITION */}
        {revealStage === 1 && (
          <div style={{ padding: '80px 20px' }}>
            <div style={{ fontSize: '3rem', animation: 'bounce 0.6s infinite alternate' }}>
              🎁
            </div>
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.8rem', fontStyle: 'italic', color: '#561D2B', marginTop: '16px' }}>
              Unwrapping your thoughtful surprise...
            </h3>
          </div>
        )}

        {/* STAGE 2: FULL REVEALED COMPOSITION */}
        {revealStage === 2 && (
          <div className="full-reveal-content" style={{ animation: 'fadeIn 0.8s ease-out' }}>
            <div style={{ marginBottom: '20px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1.5px' }}>
                Handcrafted Just For You
              </span>
              <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.4rem', color: '#561D2B', marginTop: '4px' }}>
                {isBouquet
                  ? 'Your Blooming Bouquet'
                  : configuration.dessertType === 'cake'
                  ? 'Your Handcrafted Cake'
                  : 'Your Tiered Cupcake Stand'}
              </h2>
            </div>

            {/* Main Visual Gift Scene */}
            <div style={{ margin: '30px auto', display: 'flex', justifyContent: 'center' }}>
              {isBouquet ? (
                <LayeredBouquetScene
                  flowers={configuration.flowers || []}
                  foliageId={configuration.foliageId}
                  wrappingId={configuration.wrappingId}
                  ribbonId={configuration.ribbonId}
                  seed={configuration.seed || 42}
                  animateBloom={true}
                  scale={1.05}
                />
              ) : (
                <HamperScene
                  hamperConfig={configuration.hamper || {}}
                  dessertType={configuration.dessertType || 'cake'}
                  cakeData={{
                    ...(configuration.cake || {}),
                    candlesLit,
                  }}
                  cupcakeData={configuration.cupcakeBox || {}}
                  scale={1}
                />
              )}
            </div>

            {/* Candle Blowout Prompt for Cake */}
            {!isBouquet && configuration.dessertType === 'cake' && configuration.cake?.candleCount > 0 && (
              <div style={{ margin: '16px 0' }}>
                <button
                  type="button"
                  onClick={handleBlowCandles}
                  style={{
                    background: candlesLit ? '#FAF0E6' : '#EBF1EA',
                    border: '1px solid ' + (candlesLit ? '#E29578' : '#96A896'),
                    color: candlesLit ? '#8A1C24' : '#4A5B4C',
                    padding: '8px 20px',
                    borderRadius: '50px',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
                  }}
                >
                  {candlesLit ? '💨 Tap to Blow Out the Candles & Make a Wish!' : '✨ Wish Granted! (Candles Blown Out)'}
                </button>
              </div>
            )}

            {/* SWEET NOTE / LETTER MODAL / FLIP COMPONENT */}
            <div style={{ maxWidth: '580px', margin: '40px auto', background: '#FFFFFF', borderRadius: '24px', border: '1px solid #EADBCC', padding: '36px 32px', boxShadow: '0 16px 40px rgba(86,29,43,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#B8596E', marginBottom: '8px' }}>
                <Mail size={16} />
                <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
                  A Note Attached Just For You
                </span>
              </div>

              {/* Note / Letter Body */}
              <div
                style={{
                  fontFamily: isBouquet ? configuration.note?.font || 'Caveat, cursive' : configuration.letter?.font || 'Caveat, cursive',
                  fontSize: '1.35rem',
                  lineHeight: '1.6',
                  color: '#3A281E',
                  margin: '20px 0',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {isBouquet
                  ? configuration.note?.text || 'Wishing you endless joy and beauty.'
                  : configuration.letter?.body || 'Wishing you sweetness in every moment.'}
              </div>

              <div style={{ textAlign: 'right', marginTop: '16px' }}>
                <div style={{ fontSize: '1rem', color: '#777', fontStyle: 'italic' }}>Forever and always,</div>
                <div style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.6rem', color: '#561D2B', marginTop: '2px' }}>
                  {sender_name || 'With love'}
                </div>
              </div>
            </div>

            {/* RECIPIENT REACTION BAR */}
            <div style={{ maxWidth: '500px', margin: '32px auto', background: '#FAF5EE', padding: '24px', borderRadius: '20px', border: '1px solid #DFD5C6' }}>
              <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.2rem', color: '#561D2B', marginBottom: '14px' }}>
                Send a Little Love Back
              </h4>

              {/* Reaction Buttons */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
                {[
                  { id: 'love', label: 'Love it!', emoji: '❤️' },
                  { id: 'smile', label: 'Made me smile', emoji: '😊' },
                  { id: 'hug', label: 'Warm Hug', emoji: '🫂' },
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleReaction(r.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 16px',
                      borderRadius: '50px',
                      background: selectedReaction === r.id ? '#561D2B' : '#FFFFFF',
                      color: selectedReaction === r.id ? '#FAF7F2' : '#561D2B',
                      border: '1px solid #DFD5C6',
                      fontWeight: 600,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                    }}
                  >
                    <span>{r.emoji}</span>
                    <span>{r.label}</span>
                  </button>
                ))}
              </div>

              {/* Thank You Note Input */}
              {!thankYouSent ? (
                <form onSubmit={handleSendThankYou} style={{ marginTop: '16px' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="text"
                      placeholder="Write a sweet thank-you note back..."
                      value={thankYouNote}
                      onChange={(e) => setThankYouNote(e.target.value)}
                      style={{
                        flex: 1,
                        padding: '10px 14px',
                        borderRadius: '24px',
                        border: '1px solid #DFD5C6',
                        fontSize: '0.85rem',
                      }}
                    />
                    <button
                      type="submit"
                      style={{
                        background: '#561D2B',
                        color: '#FAF7F2',
                        border: 'none',
                        padding: '10px 18px',
                        borderRadius: '24px',
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <Send size={13} />
                      <span>Send</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div style={{ marginTop: '14px', color: '#4A5B4C', fontSize: '0.85rem', fontWeight: 600 }}>
                  ✨ Your sweet reply has been sent to the sender!
                </div>
              )}
            </div>

            {/* CTAs: Save Memory + Replay reveal + "Make one back" */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '36px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={handleDownloadMemory}
                style={{
                  background: '#FAF5EE',
                  color: '#561D2B',
                  border: '1.5px solid #DFD5C6',
                  padding: '12px 24px',
                  borderRadius: '50px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span>Save Keepsake Card 💌</span>
              </button>

              <button
                type="button"
                onClick={() => setRevealStage(0)}
                style={{
                  background: '#FFFFFF',
                  color: '#561D2B',
                  border: '1px solid #561D2B',
                  padding: '12px 24px',
                  borderRadius: '50px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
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
                  color: '#FAF7F2',
                  border: 'none',
                  padding: '12px 28px',
                  borderRadius: '50px',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 8px 20px rgba(86,29,43,0.2)',
                }}
              >
                <span>Make a Gift Back</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
