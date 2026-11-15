import React, { useState } from 'react';
import { CAKE_STYLES, SPONGES_CONFIG, CREAMS_CONFIG, TOPPINGS_CONFIG } from '../../config/dessert.config';
import { HAMPER_CONFIG } from '../../config/hamper.config';
import { LayeredCakeScene } from '../../components/studio/dessertAssets';
import { HamperScene } from '../../components/studio/HamperScene';
import { SweetLetterStudio } from '../../components/studio/SweetLetterStudio';
import { createGift } from '../../lib/giftsApi';
import { useNavigate } from '../../lib/router';
import { QrCodeSvg } from '../../lib/qrCode';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Check,
  Copy,
  Lock,
  Calendar,
  RotateCcw
} from 'lucide-react';

const CAKE_STEPS = [
  { id: 1, name: 'Cake Style' },
  { id: 2, name: 'Sponge & Cream' },
  { id: 3, name: 'Toppings & Icing' },
  { id: 4, name: 'Presentation & Stand' },
  { id: 5, name: 'Sweet Letter' },
  { id: 6, name: 'Preview & Share' },
];

export const CakeMaker = () => {
  const navigate = useNavigate();

  // Builder Steps
  const [currentStep, setCurrentStep] = useState(1);

  // Cake Customization State
  const [styleId, setStyleId] = useState('round');
  const [spongeId, setSpongeId] = useState('chocolate');
  const [creamId, setCreamId] = useState('vanilla_buttercream');
  const [toppings, setToppings] = useState(['strawberries', 'candles']);
  const [cakeMessage, setCakeMessage] = useState({
    text: 'Happy Birthday!',
    font: 'Caveat, cursive',
    color: '#8A1C24',
    curved: true,
  });
  const [candleCount, setCandleCount] = useState(3);
  const [candlesLit, setCandlesLit] = useState(true);
  const [glassDome, setGlassDome] = useState(false);

  // Presentation Stand Customization State (No Boxes)
  const [hamperConfig, setHamperConfig] = useState({
    styleId: 'pedestal_stand',
    standColor: '#F8F6F0',
    topperText: 'Happy Birthday! 🎂',
    decorations: ['silk_ribbon', 'fairy_lights', 'floral_garnish'],
  });

  // Sweet Letter State
  const [letterData, setLetterData] = useState({
    recipientName: '',
    senderName: '',
    title: 'A little something sweet for you',
    body: 'Wishing you a day filled with all the sweetness, laughter, and joy in the world. Enjoy every single bite!',
    paperId: 'cream_lined',
    font: 'Caveat, cursive',
    waxSealId: 'rose',
    signatureType: 'typed',
    signatureSvg: '',
  });

  // Gifting & Link Sharing State
  const [isSaving, setIsSaving] = useState(false);
  const [savedGift, setSavedGift] = useState(null);
  const [passcode, setPasscode] = useState('');
  const [revealAt, setRevealAt] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  const toggleTopping = (topId) => {
    setToppings(prev => {
      if (prev.includes(topId)) {
        return prev.filter(t => t !== topId);
      } else {
        if (prev.length >= 6) return prev; // max 6 toppings
        return [...prev, topId];
      }
    });
  };

  const handleNextStep = () => {
    setCurrentStep(s => Math.min(CAKE_STEPS.length, s + 1));
  };

  const handlePrevStep = () => {
    setCurrentStep(s => Math.max(1, s - 1));
  };

  const handleSaveAndGenerate = async () => {
    setIsSaving(true);
    try {
      const result = await createGift({
        giftType: 'dessert',
        recipientName: letterData.recipientName || 'Someone Special',
        senderName: letterData.senderName || '',
        occasion: 'Birthday',
        isPublic: true,
        revealAt: revealAt ? new Date(revealAt).toISOString() : null,
        passcode: passcode || null,
        configuration: {
          dessertType: 'cake',
          cake: {
            styleId,
            spongeId,
            creamId,
            toppings,
            cakeMessage,
            candleCount,
          },
          hamper: hamperConfig,
          letter: letterData,
        },
      });

      if (result?.success) {
        setSavedGift(result.gift);
      }
    } catch (err) {
      console.error('Failed to save cake gift:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const shareUrl = savedGift ? `${window.location.origin}/gift/${savedGift.public_slug}` : '';

  const copyToClipboard = () => {
    if (!shareUrl) return;
    navigator.clipboard.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="cake-maker-page" style={{ minHeight: '100vh', background: '#FAF7F2', paddingBottom: '80px' }}>
      {/* Studio Header Stepper */}
      <div
        style={{
          borderBottom: '1px solid rgba(184, 89, 110, 0.15)',
          background: '#FFFFFF',
          padding: '16px 24px',
          position: 'sticky',
          top: 0,
          zIndex: 80,
          boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1px' }}>
                Crumb Studio
              </span>
              <span style={{ color: '#D48C9A' }}>•</span>
              <span style={{ fontSize: '0.8rem', color: '#6B6162' }}>Bespoke Cake & Hamper Maker</span>
            </div>
            <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.4rem', color: '#561D2B' }}>
              Bake Your Celebration Cake
            </h2>
          </div>

          {/* Stepper Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#FAF5EE', padding: '6px 14px', borderRadius: '50px' }}>
            {CAKE_STEPS.map((step) => {
              const isPast = currentStep > step.id;
              const isCurrent = currentStep === step.id;
              return (
                <div
                  key={step.id}
                  onClick={() => setCurrentStep(step.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    cursor: 'pointer',
                    opacity: isPast || isCurrent ? 1 : 0.45,
                  }}
                >
                  <span
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      background: isCurrent ? '#561D2B' : isPast ? '#96A896' : '#DFD4C6',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                    }}
                  >
                    {isPast ? <Check size={12} /> : step.id}
                  </span>
                  <span style={{ fontSize: '0.8rem', fontWeight: isCurrent ? 700 : 500, color: isCurrent ? '#561D2B' : '#6B6162', display: isCurrent ? 'inline' : 'none' }}>
                    {step.name}
                  </span>
                  {step.id < CAKE_STEPS.length && <span style={{ color: '#D6C8B8', margin: '0 2px' }}>›</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Builder Grid */}
      <div style={{ maxWidth: '1280px', margin: '32px auto', padding: '0 24px' }}>
        {currentStep === 5 ? (
          /* Step 5: Dedicated Sweet Letter Studio */
          <div style={{ background: '#FFFFFF', borderRadius: '24px', padding: '40px', border: '1px solid rgba(184,89,110,0.15)' }}>
            <SweetLetterStudio letterData={letterData} onChange={setLetterData} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px', borderTop: '1px solid #EADBCC', paddingTop: '20px' }}>
              <button
                type="button"
                onClick={handlePrevStep}
                style={{ background: 'none', border: 'none', color: '#561D2B', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <ArrowLeft size={16} /> Back to Hamper
              </button>
              <button
                type="button"
                onClick={handleNextStep}
                style={{ background: '#561D2B', color: '#FAF7F2', border: 'none', padding: '10px 24px', borderRadius: '50px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                <span>Next: Final Preview</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ) : (
          /* Side-by-side Layout for Steps 1, 2, 3, 4, 6 */
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '40px', alignItems: 'start' }}>
            
            {/* Live Visual Preview Panel */}
            <div
              style={{
                position: 'sticky',
                top: '110px',
                background: '#FFFFFF',
                borderRadius: '24px',
                border: '1px solid rgba(184,89,110,0.14)',
                padding: '32px 24px',
                boxShadow: '0 12px 35px rgba(86,29,43,0.06)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              {currentStep === 4 ? (
                /* Stand Presentation View with Nested Cake */
                <HamperScene
                  hamperConfig={hamperConfig}
                  dessertType="cake"
                  cakeData={{
                    styleId,
                    spongeId,
                    creamId,
                    toppings,
                    cakeMessage,
                    candleCount,
                    candlesLit,
                  }}
                  scale={0.95}
                />
              ) : (
                /* Pure Cake View on Pedestal Stand */
                <LayeredCakeScene
                  styleId={styleId}
                  spongeId={spongeId}
                  creamId={creamId}
                  toppings={toppings}
                  cakeMessage={cakeMessage}
                  candleCount={candleCount}
                  candlesLit={candlesLit}
                  onBlowCandles={() => setCandlesLit(prev => !prev)}
                  glassDome={glassDome}
                  onToggleGlassDome={() => setGlassDome(g => !g)}
                  scale={1}
                />
              )}
            </div>

            {/* Interactive Step Controls */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: '24px',
                border: '1px solid rgba(184,89,110,0.14)',
                padding: '32px',
                boxShadow: '0 12px 35px rgba(86,29,43,0.06)',
              }}
            >
              {/* STEP 1: CAKE STYLE */}
              {currentStep === 1 && (
                <div>
                  <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                    1. Select Cake Style
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#6B6162', marginBottom: '20px' }}>
                    Pick your desired silhouette and presentation style.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '14px' }}>
                    {CAKE_STYLES.map((st) => (
                      <div
                        key={st.id}
                        onClick={() => setStyleId(st.id)}
                        style={{
                          background: styleId === st.id ? '#FAF4EB' : '#FFFFFF',
                          border: styleId === st.id ? '2px solid #561D2B' : '1px solid #E8DFD5',
                          borderRadius: '16px',
                          padding: '16px',
                          cursor: 'pointer',
                        }}
                      >
                        <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.15rem', color: '#3D271D' }}>
                          {st.name}
                        </h4>
                        <p style={{ fontSize: '0.76rem', color: '#6B6162', marginTop: '6px', lineHeight: '1.4' }}>
                          {st.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: SPONGE & CREAM LAYERS */}
              {currentStep === 2 && (
                <div>
                  <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                    2. Sponge Flavour & Cream Coating
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#6B6162', marginBottom: '20px' }}>
                    Select the interior sponge and smooth outer frosting.
                  </p>

                  <div style={{ marginBottom: '24px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#3D271D', display: 'block', marginBottom: '10px' }}>
                      Baked Sponge Flavour
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '10px' }}>
                      {SPONGES_CONFIG.map((sp) => (
                        <div
                          key={sp.id}
                          onClick={() => setSpongeId(sp.id)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '10px 14px',
                            borderRadius: '12px',
                            background: spongeId === sp.id ? '#FAF4EB' : '#FFFFFF',
                            border: spongeId === sp.id ? '2px solid #561D2B' : '1px solid #EADBCC',
                            cursor: 'pointer',
                          }}
                        >
                          <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: sp.crumb, border: '1px solid ' + sp.color }} />
                          <div>
                            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#333' }}>{sp.name}</div>
                            <div style={{ fontSize: '0.7rem', color: '#777' }}>{sp.flavorNote}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#3D271D', display: 'block', marginBottom: '10px' }}>
                      Outer Frosting Cream
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '10px' }}>
                      {CREAMS_CONFIG.map((cr) => (
                        <div
                          key={cr.id}
                          onClick={() => setCreamId(cr.id)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '10px 14px',
                            borderRadius: '12px',
                            background: creamId === cr.id ? '#FAF4EB' : '#FFFFFF',
                            border: creamId === cr.id ? '2px solid #561D2B' : '1px solid #EADBCC',
                            cursor: 'pointer',
                          }}
                        >
                          <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: cr.color, border: '1px solid #D8CDBC' }} />
                          <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#333' }}>{cr.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: TOPPINGS & ICING MESSAGE */}
              {currentStep === 3 && (
                <div>
                  <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                    3. Toppings, Candles & Piped Message
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#6B6162', marginBottom: '20px' }}>
                    Decorate the top surface with fresh treats, interactive candles, and piped lettering.
                  </p>

                  {/* 12 Toppings Multi-Select */}
                  <div style={{ marginBottom: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#3D271D' }}>
                        Toppings (Select up to 6)
                      </label>
                      <span style={{ fontSize: '0.75rem', color: '#888' }}>{toppings.length} selected</span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '8px' }}>
                      {TOPPINGS_CONFIG.map((t) => {
                        const isSelected = toppings.includes(t.id);
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => toggleTopping(t.id)}
                            style={{
                              padding: '8px 10px',
                              borderRadius: '10px',
                              background: isSelected ? '#FAF0F2' : '#FFFFFF',
                              border: isSelected ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              fontSize: '0.78rem',
                              fontWeight: 600,
                              color: isSelected ? '#561D2B' : '#333',
                            }}
                          >
                            <span>{t.emoji}</span>
                            <span>{t.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Cake-Top Piped Message */}
                  <div style={{ marginBottom: '24px', background: '#FAF7F2', padding: '16px', borderRadius: '16px', border: '1px solid #EADBCC' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#561D2B', display: 'block', marginBottom: '8px' }}>
                      Cake-Top Piped Icing Message
                    </label>
                    <input
                      type="text"
                      maxLength={32}
                      value={cakeMessage.text}
                      onChange={(e) => setCakeMessage(prev => ({ ...prev, text: e.target.value }))}
                      placeholder="e.g. Happy Birthday!"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #DFD5C6', fontSize: '0.95rem' }}
                    />

                    {/* Presets */}
                    <div style={{ display: 'flex', gap: '6px', marginTop: '10px', flexWrap: 'wrap' }}>
                      {['Happy Birthday! 🎂', '18! ✨', 'Make a Wish! 🕯️', 'Best Day Ever! 💖', 'Love You! ❤️'].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setCakeMessage(prev => ({ ...prev, text: preset }))}
                          style={{
                            background: '#FFFFFF',
                            border: '1px solid #DFD5C6',
                            padding: '4px 10px',
                            borderRadius: '14px',
                            fontSize: '0.75rem',
                            color: '#561D2B',
                            cursor: 'pointer',
                          }}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>

                    {/* Curve Toggle */}
                    <div style={{ marginTop: '12px', display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <label style={{ fontSize: '0.8rem', color: '#555', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={cakeMessage.curved}
                          onChange={(e) => setCakeMessage(prev => ({ ...prev, curved: e.target.checked }))}
                        />
                        <span>Piped in Arc Curve</span>
                      </label>
                    </div>
                  </div>

                  {/* Candle Count Stepper */}
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#3D271D', display: 'block', marginBottom: '6px' }}>
                      Pastel Birthday Candles
                    </label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <button
                        type="button"
                        onClick={() => setCandleCount(c => Math.max(0, c - 1))}
                        style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #DFD5C6', background: '#FFFFFF', cursor: 'pointer', fontWeight: 700 }}
                      >
                        -
                      </button>
                      <span style={{ fontSize: '1rem', fontWeight: 700, color: '#561D2B' }}>
                        {candleCount} {candleCount === 1 ? 'candle' : 'candles'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCandleCount(c => Math.min(10, c + 1))}
                        style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #561D2B', background: '#561D2B', color: '#FAF7F2', cursor: 'pointer', fontWeight: 700 }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: PRESENTATION STAND & ACCENTS (NO BOXES) */}
              {currentStep === 4 && (
                <div>
                  <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                    4. Presentation Stand & Accents
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#6B6162', marginBottom: '20px' }}>
                    Present your cake on a sculpted porcelain pedestal or marble serving platter with silk ribbon and custom topper. (No boxes)
                  </p>

                  {/* Presentation Stand Styles */}
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#3D271D', display: 'block', marginBottom: '8px' }}>
                      Stand & Platter Style
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '10px' }}>
                      {HAMPER_CONFIG.styles.map((s) => (
                        <div
                          key={s.id}
                          onClick={() => setHamperConfig(prev => ({ ...prev, styleId: s.id }))}
                          style={{
                            padding: '12px',
                            borderRadius: '12px',
                            background: hamperConfig.styleId === s.id ? '#FAF4EB' : '#FFFFFF',
                            border: hamperConfig.styleId === s.id ? '2px solid #561D2B' : '1px solid #EADBCC',
                            cursor: 'pointer',
                          }}
                        >
                          <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#3D271D' }}>{s.name}</div>
                          <div style={{ fontSize: '0.72rem', color: '#6B6162', marginTop: '4px' }}>{s.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stand Finishes / Colors */}
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#3D271D', display: 'block', marginBottom: '8px' }}>
                      Stand Finish & Marble Tone
                    </label>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      {HAMPER_CONFIG.standColors.map((b) => (
                        <div
                          key={b.id}
                          onClick={() => setHamperConfig(prev => ({ ...prev, standColor: b.color, boxColor: b.color }))}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '6px 14px',
                            borderRadius: '20px',
                            background: (hamperConfig.standColor === b.color || hamperConfig.boxColor === b.color) ? '#FAF4EB' : '#FFFFFF',
                            border: (hamperConfig.standColor === b.color || hamperConfig.boxColor === b.color) ? '2px solid #561D2B' : '1px solid #DFD5C6',
                            cursor: 'pointer',
                            fontSize: '0.8rem',
                          }}
                        >
                          <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: b.color, border: '1px solid rgba(0,0,0,0.1)' }} />
                          <span>{b.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Topper Text */}
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#3D271D', display: 'block', marginBottom: '8px' }}>
                      Presentation Topper / Inscribed Tag
                    </label>
                    <input
                      type="text"
                      value={hamperConfig.topperText}
                      onChange={(e) => setHamperConfig(prev => ({ ...prev, topperText: e.target.value }))}
                      placeholder="e.g. Happy Birthday! 🎂"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #DFD5C6', fontSize: '0.9rem' }}
                    />
                  </div>
                </div>
              )}

              {/* STEP 6: FINAL PREVIEW & SHARE */}
              {currentStep === 6 && (
                <div>
                  <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                    6. Preview & Generate Shareable Link
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#6B6162', marginBottom: '20px' }}>
                    Your bespoke cake, celebratory hamper, and handwritten letter are ready.
                  </p>

                  {/* Optional Passcode & Reveal Date */}
                  <div style={{ background: '#FAF7F2', borderRadius: '16px', padding: '16px', marginBottom: '20px', border: '1px solid #EADBCC' }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#561D2B', marginBottom: '10px' }}>
                      Optional Gifting Settings
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                      <div>
                        <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6B6162', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Lock size={12} /> Secret Passcode
                        </label>
                        <input
                          type="password"
                          placeholder="e.g. 1234 (optional)"
                          value={passcode}
                          onChange={(e) => setPasscode(e.target.value)}
                          style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #DFD5C6', marginTop: '4px', fontSize: '0.85rem' }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6B6162', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Calendar size={12} /> Scheduled Reveal Date
                        </label>
                        <input
                          type="datetime-local"
                          value={revealAt}
                          onChange={(e) => setRevealAt(e.target.value)}
                          style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #DFD5C6', marginTop: '4px', fontSize: '0.85rem' }}
                        />
                      </div>
                    </div>
                  </div>

                  {savedGift ? (
                    <div style={{ background: '#FAF5EE', borderRadius: '16px', border: '2px solid #96A896', padding: '24px', textAlign: 'center' }}>
                      <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#96A896', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                        <Check size={24} />
                      </div>
                      <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.4rem', color: '#561D2B' }}>
                        Your Dessert Gift Link is Ready!
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: '#6B6162', marginTop: '4px' }}>
                        Your recipient will unbox this cake, blow out the candles with confetti, and open your letter.
                      </p>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#FFFFFF', padding: '8px 12px', borderRadius: '12px', border: '1px solid #DFD5C6', margin: '18px 0' }}>
                        <input
                          type="text"
                          readOnly
                          value={shareUrl}
                          style={{ flex: 1, border: 'none', outline: 'none', fontSize: '0.85rem', color: '#333' }}
                        />
                        <button
                          type="button"
                          onClick={copyToClipboard}
                          style={{
                            background: '#561D2B',
                            color: '#FAF7F2',
                            border: 'none',
                            padding: '8px 14px',
                            borderRadius: '8px',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                          }}
                        >
                          <Copy size={13} />
                          <span>{copiedLink ? 'Copied!' : 'Copy'}</span>
                        </button>
                      </div>

                      <div style={{ margin: '20px 0' }}>
                        <QrCodeSvg value={shareUrl} size={150} />
                        <div style={{ fontSize: '0.75rem', color: '#8A7A78', marginTop: '6px' }}>
                          Scan to preview or print on card
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                        <button
                          type="button"
                          onClick={() => navigate(`/gift/${savedGift.public_slug}`)}
                          style={{ background: '#561D2B', color: '#FAF7F2', border: 'none', padding: '10px 20px', borderRadius: '30px', fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer' }}
                        >
                          Preview Recipient Experience 🎂
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate('/my-creations')}
                          style={{ background: '#FFFFFF', color: '#561D2B', border: '1px solid #561D2B', padding: '10px 20px', borderRadius: '30px', fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer' }}
                        >
                          My Creations
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={handleSaveAndGenerate}
                      style={{
                        width: '100%',
                        background: '#561D2B',
                        color: '#FAF7F2',
                        border: 'none',
                        padding: '14px 24px',
                        borderRadius: '50px',
                        fontSize: '1rem',
                        fontWeight: 700,
                        cursor: isSaving ? 'wait' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        boxShadow: '0 8px 25px rgba(86,29,43,0.25)',
                      }}
                    >
                      <Sparkles size={18} />
                      <span>{isSaving ? 'Baking & Packaging Gift...' : 'Save & Generate Gift Link'}</span>
                    </button>
                  )}
                </div>
              )}

              {/* Stepper Navigation Footer Buttons */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '32px', borderTop: '1px solid #F0E6D8', paddingTop: '20px' }}>
                <button
                  type="button"
                  onClick={handlePrevStep}
                  disabled={currentStep === 1}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'none',
                    border: 'none',
                    color: currentStep === 1 ? '#D6C8B8' : '#561D2B',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    cursor: currentStep === 1 ? 'not-allowed' : 'pointer',
                  }}
                >
                  <ArrowLeft size={16} /> Back
                </button>

                {currentStep < CAKE_STEPS.length && (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      background: '#561D2B',
                      border: 'none',
                      color: '#FAF7F2',
                      padding: '10px 22px',
                      borderRadius: '50px',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      boxShadow: '0 4px 15px rgba(86,29,43,0.18)',
                    }}
                  >
                    <span>Next: {CAKE_STEPS[currentStep]?.name}</span>
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
