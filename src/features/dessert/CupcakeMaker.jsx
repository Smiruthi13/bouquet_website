import React, { useState } from 'react';
import { CUPCAKE_CONFIG, SPONGES_CONFIG, CREAMS_CONFIG, TOPPINGS_CONFIG } from '../../config/dessert.config';
import { HAMPER_CONFIG } from '../../config/hamper.config';
import { LayeredCupcakeScene } from '../../components/studio/dessertAssets';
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
  Layers
} from 'lucide-react';

const CUPCAKE_STEPS = [
  { id: 1, name: 'Stand Size' },
  { id: 2, name: 'Cupcake Design' },
  { id: 3, name: 'Presentation & Stand' },
  { id: 4, name: 'Sweet Letter' },
  { id: 5, name: 'Preview & Share' },
];

export const CupcakeMaker = () => {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const [boxSize, setBoxSize] = useState(6); // Stand size: 1, 3, 6, 12
  const [selectedCupcakeIndex, setSelectedCupcakeIndex] = useState(0);

  // Cupcakes array state
  const [cupcakes, setCupcakes] = useState(() => {
    return Array(12).fill(null).map((_, i) => ({
      spongeId: 'vanilla',
      frostingId: i % 2 === 0 ? 'strawberry_cream' : 'vanilla_buttercream',
      pipingStyle: 'swirl',
      toppingId: i === 0 ? 'cherries' : i === 1 ? 'strawberries' : 'sprinkles',
      linerColor: '#F4C2C2',
    }));
  });

  const [allSame, setAllSame] = useState(false);

  // Presentation Stand Customization State (No Boxes)
  const [hamperConfig, setHamperConfig] = useState({
    styleId: 'tiered_stand',
    standColor: '#F8F6F0',
    topperText: 'Sweet Surprise! ✨',
    decorations: ['silk_ribbon', 'fairy_lights', 'floral_garnish'],
  });

  // Sweet Letter State
  const [letterData, setLetterData] = useState({
    recipientName: '',
    senderName: '',
    title: 'A sweet box of happiness for you',
    body: 'Hand-picked with love. May each little cupcake bring a smile to your face today!',
    paperId: 'pressed_flowers',
    font: 'Dancing Script, cursive',
    waxSealId: 'heart',
    signatureType: 'typed',
    signatureSvg: '',
  });

  // Gifting State
  const [isSaving, setIsSaving] = useState(false);
  const [savedGift, setSavedGift] = useState(null);
  const [passcode, setPasscode] = useState('');
  const [revealAt, setRevealAt] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  const activeCupcake = cupcakes[selectedCupcakeIndex] || cupcakes[0];

  const updateActiveCupcake = (field, value) => {
    setCupcakes(prev => {
      const copy = [...prev];
      if (allSame) {
        return copy.map(c => ({ ...c, [field]: value }));
      }
      copy[selectedCupcakeIndex] = { ...copy[selectedCupcakeIndex], [field]: value };
      return copy;
    });
  };

  const handleNextStep = () => {
    setCurrentStep(s => Math.min(CUPCAKE_STEPS.length, s + 1));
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
        occasion: 'Celebration',
        isPublic: true,
        revealAt: revealAt ? new Date(revealAt).toISOString() : null,
        passcode: passcode || null,
        configuration: {
          dessertType: 'cupcake',
          cupcakeBox: {
            boxSize,
            cupcakes: cupcakes.slice(0, boxSize),
          },
          hamper: hamperConfig,
          letter: letterData,
        },
      });

      if (result?.success) {
        setSavedGift(result.gift);
      }
    } catch (err) {
      console.error('Failed to save cupcake gift:', err);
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
    <div className="cupcake-maker-page" style={{ minHeight: '100vh', background: '#FAF7F2', paddingBottom: '80px' }}>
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
              <span style={{ fontSize: '0.8rem', color: '#6B6162' }}>Artisanal Cupcake Box Studio</span>
            </div>
            <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.4rem', color: '#561D2B' }}>
              Curate Your Cupcake Box
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#FAF5EE', padding: '6px 14px', borderRadius: '50px' }}>
            {CUPCAKE_STEPS.map((step) => {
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
                  {step.id < CUPCAKE_STEPS.length && <span style={{ color: '#D6C8B8', margin: '0 2px' }}>›</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div style={{ maxWidth: '1280px', margin: '32px auto', padding: '0 24px' }}>
        {currentStep === 4 ? (
          /* Step 4: Sweet Letter Studio */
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
              {currentStep === 3 ? (
                <HamperScene
                  hamperConfig={hamperConfig}
                  dessertType="cupcake"
                  cupcakeData={{ boxSize, cupcakes }}
                  scale={0.95}
                />
              ) : (
                <>
                  <LayeredCupcakeScene
                    boxSize={boxSize}
                    cupcakes={cupcakes}
                    selectedIndex={selectedCupcakeIndex}
                    onSelectCupcake={(idx) => setSelectedCupcakeIndex(idx)}
                    scale={1}
                  />
                  <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '12px' }}>
                    Tap any cupcake in the box above to customize it individually.
                  </div>
                </>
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
              {/* STEP 1: STAND SIZE (1, 3, 6, 12 NO BOXES) */}
              {currentStep === 1 && (
                <div>
                  <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                    1. Choose Tiered Stand Size
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#6B6162', marginBottom: '24px' }}>
                    Select how many artisanal cupcakes to arrange on your pedestal or tiered stand. (No boxes)
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '14px' }}>
                    {CUPCAKE_CONFIG.standSizes.map((st) => (
                      <div
                        key={st.count}
                        onClick={() => {
                          setBoxSize(st.count);
                          if (selectedCupcakeIndex >= st.count) setSelectedCupcakeIndex(0);
                        }}
                        style={{
                          background: boxSize === st.count ? '#FAF4EB' : '#FFFFFF',
                          border: boxSize === st.count ? '2px solid #561D2B' : '1px solid #E8DFD5',
                          borderRadius: '16px',
                          padding: '18px 16px',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                          <span style={{ fontSize: '1.9rem', fontFamily: 'DM Serif Display, serif', color: '#561D2B' }}>
                            {st.count}
                          </span>
                          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#B8596E', textTransform: 'uppercase' }}>
                            {st.count === 1 ? 'Cupcake' : 'Cupcakes'}
                          </span>
                        </div>
                        <div style={{ fontWeight: 600, fontSize: '0.95rem', color: '#3D271D', marginTop: '4px' }}>
                          {st.name}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#6B6162', marginTop: '4px' }}>
                          {st.desc}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: CUPCAKE DESIGN */}
              {currentStep === 2 && (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                      2. Design Cupcake #{selectedCupcakeIndex + 1}
                    </h3>
                    <label style={{ fontSize: '0.78rem', color: '#6B6162', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={allSame}
                        onChange={(e) => setAllSame(e.target.checked)}
                      />
                      <span>Apply to all on stand</span>
                    </label>
                  </div>

                  {/* Featured Hand-Painted Watercolour Style Preset */}
                  <div
                    style={{
                      background: '#FAF5EE',
                      border: '1px solid #DFD5C6',
                      borderRadius: '16px',
                      padding: '12px 16px',
                      marginBottom: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                    }}
                  >
                    <img
                      src="/assets/studio/ref-cupcake.png"
                      alt="Watercolour Cherry Cupcake"
                      style={{ width: '48px', height: '58px', objectFit: 'contain' }}
                    />
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#561D2B' }}>
                        Artisanal Hand-Painted Watercolour Style
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#6B6162' }}>
                        Soft pigment washes, visible paper grain, and glossy ripe cherries.
                      </div>
                    </div>
                  </div>

                  {/* Frosting Swirl Selection */}
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#3D271D', display: 'block', marginBottom: '8px' }}>
                      Frosting Flavour & Colour
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '8px' }}>
                      {CREAMS_CONFIG.map((c) => (
                        <div
                          key={c.id}
                          onClick={() => updateActiveCupcake('frostingId', c.id)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '8px 10px',
                            borderRadius: '10px',
                            background: activeCupcake.frostingId === c.id ? '#FAF4EB' : '#FFFFFF',
                            border: activeCupcake.frostingId === c.id ? '2px solid #561D2B' : '1px solid #EADBCC',
                            cursor: 'pointer',
                            fontSize: '0.8rem',
                          }}
                        >
                          <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: c.color, border: '1px solid #D8CDBC' }} />
                          <span>{c.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sponge Selection */}
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#3D271D', display: 'block', marginBottom: '8px' }}>
                      Baked Sponge
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '8px' }}>
                      {SPONGES_CONFIG.slice(0, 4).map((s) => (
                        <div
                          key={s.id}
                          onClick={() => updateActiveCupcake('spongeId', s.id)}
                          style={{
                            padding: '8px 10px',
                            borderRadius: '10px',
                            background: activeCupcake.spongeId === s.id ? '#FAF4EB' : '#FFFFFF',
                            border: activeCupcake.spongeId === s.id ? '2px solid #561D2B' : '1px solid #EADBCC',
                            cursor: 'pointer',
                            fontSize: '0.8rem',
                            textAlign: 'center',
                          }}
                        >
                          {s.name}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Topping Selection */}
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#3D271D', display: 'block', marginBottom: '8px' }}>
                      Crown Topping
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '8px' }}>
                      {TOPPINGS_CONFIG.slice(0, 8).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => updateActiveCupcake('toppingId', t.id)}
                          style={{
                            padding: '8px',
                            borderRadius: '10px',
                            background: activeCupcake.toppingId === t.id ? '#FAF0F2' : '#FFFFFF',
                            border: activeCupcake.toppingId === t.id ? '2px solid #561D2B' : '1px solid #E8DFD5',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            color: activeCupcake.toppingId === t.id ? '#561D2B' : '#333',
                          }}
                        >
                          <span>{t.emoji}</span>
                          <span>{t.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: PRESENTATION STAND & ACCENTS (NO BOXES) */}
              {currentStep === 3 && (
                <div>
                  <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                    3. Presentation Stand & Accents
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#6B6162', marginBottom: '20px' }}>
                    Frame your tiered stand with silk ribbons, edible flower petals, fairy lights, and custom topper. (No boxes)
                  </p>

                  {/* Stand Style */}
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#3D271D', display: 'block', marginBottom: '8px' }}>
                      Presentation Stand Style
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

                  {/* Stand Finish */}
                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#3D271D', display: 'block', marginBottom: '8px' }}>
                      Stand Finish & Tone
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

                  <div style={{ marginBottom: '20px' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#3D271D', display: 'block', marginBottom: '8px' }}>
                      Topper Message / Gift Tag
                    </label>
                    <input
                      type="text"
                      value={hamperConfig.topperText}
                      onChange={(e) => setHamperConfig(prev => ({ ...prev, topperText: e.target.value }))}
                      placeholder="e.g. Sweet Surprise! ✨"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #DFD5C6', fontSize: '0.9rem' }}
                    />
                  </div>
                </div>
              )}

              {/* STEP 5: FINAL PREVIEW & SHARE */}
              {currentStep === 5 && (
                <div>
                  <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                    5. Preview & Generate Shareable Link
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#6B6162', marginBottom: '20px' }}>
                    Your artisanal cupcake gift box and sweet letter are ready to share.
                  </p>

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
                        Your Cupcake Gift Link is Ready!
                      </h4>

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
                          }}
                        >
                          {copiedLink ? 'Copied!' : 'Copy'}
                        </button>
                      </div>

                      <div style={{ margin: '20px 0' }}>
                        <QrCodeSvg value={shareUrl} size={150} />
                      </div>

                      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                        <button
                          type="button"
                          onClick={() => navigate(`/gift/${savedGift.public_slug}`)}
                          style={{ background: '#561D2B', color: '#FAF7F2', border: 'none', padding: '10px 20px', borderRadius: '30px', fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer' }}
                        >
                          Preview Recipient Experience 🧁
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
                      <span>{isSaving ? 'Assembling Cupcake Box...' : 'Save & Generate Gift Link'}</span>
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

                {currentStep < CUPCAKE_STEPS.length && (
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
                    }}
                  >
                    <span>Next: {CUPCAKE_STEPS[currentStep]?.name}</span>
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
