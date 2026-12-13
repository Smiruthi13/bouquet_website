import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CAKE_STYLES,
  CAKE_SIZES,
  SPONGES_CONFIG,
  CREAMS_CONFIG,
  TOPPINGS_CONFIG,
} from '../../config/dessert.config';
import { FLOWERS_CONFIG } from '../../config/flowers.config';
import { HAMPER_CONFIG } from '../../config/hamper.config';
import { LayeredCakeScene, ToppingVector } from '../../components/studio/dessertAssets';
import { FlowerVector } from '../../components/studio/floralAssets';
import { HamperScene } from '../../components/studio/HamperScene';
import { SweetLetterStudio } from '../../components/studio/SweetLetterStudio';
import { createGift, updateGift, getGiftById, saveDraft, getDraft } from '../../lib/giftsApi';
import { calculateCakePricing, formatPrice } from '../../lib/pricing';
import { useNavigate, useRouter } from '../../lib/router';
import { StudioHeaderBar, StudioStepFooter, ShareGiftPanel } from '../../components/ui/AtelierUI';

const CAKE_STEPS = [
  { id: 1, name: 'Style & Size' },
  { id: 2, name: 'Sponge & Cream' },
  { id: 3, name: 'Decor & Message' },
  { id: 4, name: 'Stand Styling' },
  { id: 5, name: 'Sweet Letter' },
  { id: 6, name: 'Preview & Share' },
];

export const CakeMaker = ({ currentUser }) => {
  const navigate = useNavigate();
  const { query } = useRouter();
  const editGiftId = query?.edit || null;

  const initialDraft = useMemo(() => {
    if (editGiftId) return null;
    const d = getDraft();
    return d?.giftType === 'dessert' && d.configuration?.dessertType === 'cake' ? d.configuration : null;
  }, [editGiftId]);

  const [currentStep, setCurrentStep] = useState(1);

  const [styleId, setStyleId] = useState(() => initialDraft?.cake?.styleId || 'round');
  const [sizeId, setSizeId] = useState(() => initialDraft?.cake?.sizeId || 'classic_6');
  const [layers, setLayers] = useState(() => initialDraft?.cake?.layers || 2);
  const [spongeId, setSpongeId] = useState(() => initialDraft?.cake?.spongeId || 'chocolate');
  const [fillingId, setFillingId] = useState(() => initialDraft?.cake?.fillingId || 'vanilla_buttercream');
  const [creamId, setCreamId] = useState(() => initialDraft?.cake?.creamId || 'vanilla_buttercream');
  const [toppings, setToppings] = useState(() => initialDraft?.cake?.toppings || ['strawberries', 'decorative_pearls']);
  const [floralDecor, setFloralDecor] = useState(() => initialDraft?.cake?.floralDecor || ['rose']);
  const [cakeMessage, setCakeMessage] = useState(
    () =>
      initialDraft?.cake?.cakeMessage || {
        text: 'Happy Birthday!',
        font: 'Caveat, cursive',
        color: '#8A1C24',
        curved: true,
      }
  );
  const [candleCount, setCandleCount] = useState(() => initialDraft?.cake?.candleCount ?? 3);
  const [candlesLit, setCandlesLit] = useState(true);
  const [glassDome, setGlassDome] = useState(() => Boolean(initialDraft?.hamper?.decorations?.includes('glass_dome')));

  const [hamperConfig, setHamperConfig] = useState(
    () =>
      initialDraft?.hamper || {
        styleId: 'pedestal_stand',
        standColor: '#F8F5EE',
        topperText: 'Happy Birthday',
        decorations: ['silk_ribbon', 'floral_garnish'],
      }
  );

  const [letterData, setLetterData] = useState(
    () =>
      initialDraft?.letter || {
        recipientName: '',
        senderName: '',
        title: 'A little something sweet for you',
        body: 'Wishing you a day filled with warmth, laughter, and joy in every single slice.',
        paperId: 'cream_lined',
        font: 'Caveat, cursive',
        waxSealId: 'rose',
        signatureType: 'typed',
        signatureSvg: '',
      }
  );

  const [isSaving, setIsSaving] = useState(false);
  const [savedGift, setSavedGift] = useState(null);
  const [saveError, setSaveError] = useState(null);
  const [isLocalOnly, setIsLocalOnly] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [revealAt, setRevealAt] = useState('');
  const [loadedEditId, setLoadedEditId] = useState(null);

  useEffect(() => {
    if (!editGiftId || editGiftId === loadedEditId) return;
    let active = true;
    getGiftById(editGiftId).then((gift) => {
      if (!active || !gift) return;
      const cfg = gift.configuration || {};
      const c = cfg.cake || {};
      if (c.styleId) setStyleId(c.styleId);
      if (c.sizeId) setSizeId(c.sizeId);
      if (c.layers) setLayers(c.layers);
      if (c.spongeId) setSpongeId(c.spongeId);
      if (c.fillingId) setFillingId(c.fillingId);
      if (c.creamId) setCreamId(c.creamId);
      if (c.toppings) setToppings(c.toppings);
      if (c.floralDecor) setFloralDecor(c.floralDecor);
      if (c.cakeMessage) setCakeMessage(c.cakeMessage);
      if (typeof c.candleCount === 'number') setCandleCount(c.candleCount);
      if (cfg.hamper) setHamperConfig(cfg.hamper);
      if (cfg.letter) setLetterData(cfg.letter);
      setLoadedEditId(editGiftId);
    });
    return () => {
      active = false;
    };
  }, [editGiftId, loadedEditId]);

  const pricing = useMemo(
    () =>
      calculateCakePricing({
        styleId,
        sizeId,
        layers,
        spongeId,
        fillingId,
        creamId,
        toppings,
        floralDecor,
        candleCount,
        standStyleId: hamperConfig.styleId,
      }),
    [styleId, sizeId, layers, spongeId, fillingId, creamId, toppings, floralDecor, candleCount, hamperConfig.styleId]
  );

  useEffect(() => {
    if (editGiftId) return;
    saveDraft('dessert', {
      dessertType: 'cake',
      cake: {
        styleId,
        sizeId,
        layers,
        spongeId,
        fillingId,
        creamId,
        toppings,
        floralDecor,
        cakeMessage,
        candleCount,
      },
      hamper: hamperConfig,
      letter: letterData,
      totalPrice: pricing.total,
    });
  }, [
    editGiftId,
    styleId,
    sizeId,
    layers,
    spongeId,
    fillingId,
    creamId,
    toppings,
    floralDecor,
    cakeMessage,
    candleCount,
    hamperConfig,
    letterData,
    pricing.total,
  ]);

  const toggleTopping = (topId) => {
    setToppings((prev) => {
      if (prev.includes(topId)) return prev.filter((t) => t !== topId);
      if (prev.length >= 6) return prev;
      return [...prev, topId];
    });
  };

  const toggleFloralDecor = (flId) => {
    setFloralDecor((prev) => {
      if (prev.includes(flId)) return prev.filter((id) => id !== flId);
      if (prev.length >= 4) return prev;
      return [...prev, flId];
    });
  };

  const toggleDecoration = (decId) => {
    setHamperConfig((prev) => {
      const current = prev.decorations || [];
      const next = current.includes(decId) ? current.filter((d) => d !== decId) : [...current, decId];
      if (decId === 'glass_dome') setGlassDome(next.includes('glass_dome'));
      return { ...prev, decorations: next };
    });
  };

  const handleSaveAndGenerate = async () => {
    setIsSaving(true);
    setSaveError(null);

    const configuration = {
      dessertType: 'cake',
      cake: {
        styleId,
        sizeId,
        layers,
        spongeId,
        fillingId,
        creamId,
        toppings,
        floralDecor,
        cakeMessage,
        candleCount,
      },
      hamper: hamperConfig,
      letter: letterData,
      totalPrice: pricing.total,
    };

    try {
      const result = editGiftId && currentUser
        ? await updateGift(editGiftId, {
            recipient_name: letterData.recipientName || 'Someone Special',
            sender_name: letterData.senderName || '',
            occasion: 'Birthday',
            reveal_at: revealAt ? new Date(revealAt).toISOString() : null,
            ...(passcode ? { passcode } : {}),
            configuration,
          })
        : await createGift({
            giftType: 'dessert',
            recipientName: letterData.recipientName || 'Someone Special',
            senderName: letterData.senderName || '',
            occasion: 'Birthday',
            isPublic: true,
            revealAt: revealAt ? new Date(revealAt).toISOString() : null,
            passcode: passcode || null,
            configuration,
          });

      if (result?.success && result.gift) {
        setSavedGift(result.gift);
        setIsLocalOnly(Boolean(result.localOnly));
        if (result.error) setSaveError(result.error);
      } else {
        setSaveError(result?.error || 'Could not save this cake gift. Please try again.');
      }
    } catch (err) {
      setSaveError(err.message || 'Unexpected error saving cake gift.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="cake-maker-page" style={{ minHeight: '100vh', background: '#FAF7F0', paddingBottom: '80px' }}>
      <StudioHeaderBar
        studioName="Cake Studio"
        subtitle="Crumb Studio Patisserie"
        title="Design Your Celebration Cake"
        steps={CAKE_STEPS}
        currentStep={currentStep}
        onSelectStep={setCurrentStep}
        pricing={pricing}
      />

      <div className="atelier-studio-container">
        {currentStep === 5 ? (
          <div className="atelier-controls-card">
            <SweetLetterStudio letterData={letterData} onChange={setLetterData} />
            <StudioStepFooter
              currentStep={currentStep}
              totalSteps={CAKE_STEPS.length}
              nextStepName={CAKE_STEPS[currentStep]?.name}
              onPrev={() => setCurrentStep(4)}
              onNext={() => setCurrentStep(6)}
            />
          </div>
        ) : (
          <div className="atelier-studio-grid">
            {/* LEFT: Live Cake Visual Preview */}
            <div className="atelier-preview-card">
              {currentStep === 4 ? (
                <HamperScene
                  hamperConfig={hamperConfig}
                  dessertType="cake"
                  cakeData={{
                    styleId,
                    sizeId,
                    layers,
                    spongeId,
                    fillingId,
                    creamId,
                    toppings,
                    floralDecor,
                    cakeMessage,
                    candleCount,
                    candlesLit,
                  }}
                  scale={0.95}
                />
              ) : (
                <LayeredCakeScene
                  styleId={styleId}
                  sizeId={sizeId}
                  layers={layers}
                  spongeId={spongeId}
                  fillingId={fillingId}
                  creamId={creamId}
                  toppings={toppings}
                  floralDecor={floralDecor}
                  cakeMessage={cakeMessage}
                  candleCount={candleCount}
                  candlesLit={candlesLit}
                  onBlowCandles={() => setCandlesLit((prev) => !prev)}
                  glassDome={glassDome}
                  onToggleGlassDome={() => setGlassDome((g) => !g)}
                  scale={1}
                />
              )}
            </div>

            {/* RIGHT: Controls */}
            <div className="atelier-controls-card">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* STEP 1: STYLE & SIZE & LAYERS */}
                  {currentStep === 1 && (
                    <div>
                      <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                        1. Cake Silhouette, Size & Layers
                      </h2>
                      <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                        Pick your silhouette, serving size, and sponge tier depth.
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))', gap: '12px', marginBottom: '20px' }}>
                        {CAKE_STYLES.map((st) => (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => setStyleId(st.id)}
                            style={{
                              textAlign: 'left',
                              background: styleId === st.id ? '#FAF4EB' : '#FFFFFF',
                              border: styleId === st.id ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                              borderRadius: '14px',
                              padding: '14px',
                              cursor: 'pointer',
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
                              <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.05rem', color: '#241C1B' }}>
                                {st.name}
                              </span>
                              <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#8A5260' }}>
                                {formatPrice(st.basePrice)}
                              </span>
                            </div>
                            <p style={{ fontSize: '0.74rem', color: '#655A5B', marginTop: '4px', lineHeight: 1.4 }}>{st.desc}</p>
                          </button>
                        ))}
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '6px' }}>
                            Cake Size
                          </label>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            {CAKE_SIZES.map((sz) => (
                              <button
                                key={sz.id}
                                type="button"
                                onClick={() => setSizeId(sz.id)}
                                style={{
                                  textAlign: 'left',
                                  padding: '8px 12px',
                                  borderRadius: '10px',
                                  border: sizeId === sz.id ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                                  background: sizeId === sz.id ? '#FAF4EB' : '#FFFFFF',
                                  fontSize: '0.82rem',
                                  fontWeight: 600,
                                  cursor: 'pointer',
                                }}
                              >
                                {sz.name}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '6px' }}>
                            Interior Sponge Layers
                          </label>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            {[2, 3, 4].map((num) => (
                              <button
                                key={num}
                                type="button"
                                onClick={() => setLayers(num)}
                                style={{
                                  flex: 1,
                                  padding: '12px 10px',
                                  borderRadius: '10px',
                                  border: layers === num ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                                  background: layers === num ? '#FAF4EB' : '#FFFFFF',
                                  fontSize: '0.86rem',
                                  fontWeight: 700,
                                  color: '#561D2B',
                                  cursor: 'pointer',
                                }}
                              >
                                {num} Layers
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: SPONGE, FILLING & FROSTING */}
                  {currentStep === 2 && (
                    <div>
                      <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                        2. Sponge, Filling & Outer Frosting
                      </h2>
                      <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                        Look at the cutaway window on the cake preview as you adjust each layer.
                      </p>

                      {/* Sponge */}
                      <div style={{ marginBottom: '20px' }}>
                        <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Baked Sponge Crumb
                        </label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))', gap: '8px' }}>
                          {SPONGES_CONFIG.map((sp) => (
                            <button
                              key={sp.id}
                              type="button"
                              onClick={() => setSpongeId(sp.id)}
                              style={{
                                textAlign: 'left',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                padding: '9px 11px',
                                borderRadius: '10px',
                                background: spongeId === sp.id ? '#FAF4EB' : '#FFFFFF',
                                border: spongeId === sp.id ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                                cursor: 'pointer',
                              }}
                            >
                              <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: sp.crumb, border: `1px solid ${sp.color}`, flexShrink: 0 }} />
                              <div>
                                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#241C1B' }}>{sp.name}</div>
                                <div style={{ fontSize: '0.68rem', color: '#756A69' }}>
                                  {sp.premiumPrice ? `+${formatPrice(sp.premiumPrice)}` : 'Classic'}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Interior Filling */}
                      <div style={{ marginBottom: '20px' }}>
                        <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Interior Cream Filling
                        </label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {CREAMS_CONFIG.map((cr) => (
                            <button
                              key={`fill-${cr.id}`}
                              type="button"
                              onClick={() => setFillingId(cr.id)}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '7px 12px',
                                borderRadius: '9999px',
                                background: fillingId === cr.id ? '#FAF4EB' : '#FFFFFF',
                                border: fillingId === cr.id ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                                cursor: 'pointer',
                                fontSize: '0.78rem',
                                fontWeight: 600,
                              }}
                            >
                              <span style={{ width: '14px', height: '14px', borderRadius: '50%', background: cr.color, border: `1px solid ${cr.border}` }} />
                              <span>{cr.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Outer Coat */}
                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Outer Frosting Coat
                        </label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))', gap: '8px' }}>
                          {CREAMS_CONFIG.map((cr) => (
                            <button
                              key={cr.id}
                              type="button"
                              onClick={() => setCreamId(cr.id)}
                              style={{
                                textAlign: 'left',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                padding: '9px 11px',
                                borderRadius: '10px',
                                background: creamId === cr.id ? '#FAF4EB' : '#FFFFFF',
                                border: creamId === cr.id ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                                cursor: 'pointer',
                              }}
                            >
                              <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: cr.color, border: `1px solid ${cr.border}`, flexShrink: 0 }} />
                              <div>
                                <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#241C1B' }}>{cr.name}</div>
                                <div style={{ fontSize: '0.68rem', color: '#756A69' }}>
                                  {cr.premiumPrice ? `+${formatPrice(cr.premiumPrice)}` : 'Classic'}
                                </div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: TOPPINGS, FLORALS, PIPED MESSAGE & CANDLES */}
                  {currentStep === 3 && (
                    <div>
                      <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                        3. Patisserie Toppings, Florals & Icing Text
                      </h2>
                      <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                        Pair fresh fruit & confections with pressed botanical flowers and piped lettering.
                      </p>

                      {/* 12 Patisserie Toppings */}
                      <div style={{ marginBottom: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                          <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#241C1B' }}>
                            Toppings & Glazes (Up to 6)
                          </label>
                          <span style={{ fontSize: '0.74rem', color: '#8E8384' }}>{toppings.length} / 6</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '8px' }}>
                          {TOPPINGS_CONFIG.map((t) => {
                            const selected = toppings.includes(t.id);
                            return (
                              <button
                                key={t.id}
                                type="button"
                                onClick={() => toggleTopping(t.id)}
                                style={{
                                  padding: '8px 10px',
                                  borderRadius: '10px',
                                  background: selected ? '#FAF0F2' : '#FFFFFF',
                                  border: selected ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '8px',
                                  fontSize: '0.76rem',
                                  fontWeight: 600,
                                  color: selected ? '#561D2B' : '#241C1B',
                                  textAlign: 'left',
                                }}
                              >
                                <div style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                  <ToppingVector id={t.id} scale={0.7} />
                                </div>
                                <div>
                                  <div>{t.name}</div>
                                  <div style={{ fontSize: '0.66rem', color: '#8A5260' }}>+{formatPrice(t.price)}</div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Botanical Floral Cake Accents */}
                      <div style={{ marginBottom: '20px' }}>
                        <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Botanical Flower Accents (Up to 4)
                        </label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {FLOWERS_CONFIG.slice(0, 8).map((fl) => {
                            const active = floralDecor.includes(fl.id);
                            return (
                              <button
                                key={fl.id}
                                type="button"
                                onClick={() => toggleFloralDecor(fl.id)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '6px',
                                  padding: '5px 10px',
                                  borderRadius: '9999px',
                                  border: active ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                                  background: active ? '#FAF4EB' : '#FFFFFF',
                                  fontSize: '0.76rem',
                                  fontWeight: 600,
                                  cursor: 'pointer',
                                }}
                              >
                                <FlowerVector id={fl.id} color={fl.color} washColor={fl.washColor} scale={0.32} withStem={false} />
                                <span>{fl.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Cake-top Piped Message */}
                      <div style={{ marginBottom: '20px', background: '#FAF7F0', padding: '14px', borderRadius: '14px', border: '1px solid #EADBCC' }}>
                        <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#561D2B', display: 'block', marginBottom: '6px' }}>
                          Piped Icing Message
                        </label>
                        <input
                          type="text"
                          maxLength={32}
                          value={cakeMessage.text}
                          onChange={(e) => setCakeMessage((p) => ({ ...p, text: e.target.value }))}
                          placeholder="e.g. Happy Birthday!"
                          style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #DFD5C6', background: '#FFFFFF', fontSize: '0.92rem' }}
                        />
                        <div style={{ display: 'flex', gap: '6px', marginTop: '8px', flexWrap: 'wrap' }}>
                          {['Happy Birthday!', 'Make a Wish', 'Celebrate Today', 'All My Love'].map((preset) => (
                            <button
                              key={preset}
                              type="button"
                              onClick={() => setCakeMessage((p) => ({ ...p, text: preset }))}
                              style={{
                                background: '#FFFFFF',
                                border: '1px solid #DFD5C6',
                                padding: '4px 10px',
                                borderRadius: '9999px',
                                fontSize: '0.72rem',
                                color: '#561D2B',
                                cursor: 'pointer',
                              }}
                            >
                              {preset}
                            </button>
                          ))}
                        </div>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '10px', flexWrap: 'wrap' }}>
                          <label style={{ fontSize: '0.78rem', color: '#4B4142', display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                            <input
                              type="checkbox"
                              checked={cakeMessage.curved}
                              onChange={(e) => setCakeMessage((p) => ({ ...p, curved: e.target.checked }))}
                            />
                            <span>Arch text along cake top</span>
                          </label>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ fontSize: '0.76rem', color: '#4B4142' }}>Icing Colour:</span>
                            {['#8A1C24', '#561D2B', '#3E5740', '#C59A4B', '#241C1B'].map((col) => (
                              <button
                                key={col}
                                type="button"
                                onClick={() => setCakeMessage((p) => ({ ...p, color: col }))}
                                style={{
                                  width: '18px',
                                  height: '18px',
                                  borderRadius: '50%',
                                  background: col,
                                  border: cakeMessage.color === col ? '2px solid #241C1B' : '1px solid #CCC',
                                  cursor: 'pointer',
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Candles */}
                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '6px' }}>
                          Beeswax Candles ({candleCount})
                        </label>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <button
                            type="button"
                            onClick={() => setCandleCount((c) => Math.max(0, c - 1))}
                            style={{ width: '34px', height: '34px', borderRadius: '50%', border: '1px solid #DFD5C6', background: '#FFFFFF', cursor: 'pointer', fontWeight: 700 }}
                          >
                            -
                          </button>
                          <span style={{ fontWeight: 700, color: '#561D2B' }}>{candleCount} candles</span>
                          <button
                            type="button"
                            onClick={() => setCandleCount((c) => Math.min(8, c + 1))}
                            style={{ width: '34px', height: '34px', borderRadius: '50%', border: '1px solid #561D2B', background: '#561D2B', color: '#FAF7F0', cursor: 'pointer', fontWeight: 700 }}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 4: STAND PRESENTATION */}
                  {currentStep === 4 && (
                    <div>
                      <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                        4. Pedestal Stand & Finishing Accents
                      </h2>
                      <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                        Choose your presentation stand, marble finish, topper tag, and botanical table styling.
                      </p>

                      <div style={{ marginBottom: '18px' }}>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Stand & Platter Style
                        </label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))', gap: '10px' }}>
                          {HAMPER_CONFIG.styles.map((s) => (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => setHamperConfig((prev) => ({ ...prev, styleId: s.id }))}
                              style={{
                                textAlign: 'left',
                                padding: '12px',
                                borderRadius: '12px',
                                background: hamperConfig.styleId === s.id ? '#FAF4EB' : '#FFFFFF',
                                border: hamperConfig.styleId === s.id ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                                cursor: 'pointer',
                              }}
                            >
                              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.84rem', color: '#241C1B' }}>
                                <span>{s.name}</span>
                                <span>+{formatPrice(s.price)}</span>
                              </div>
                              <div style={{ fontSize: '0.72rem', color: '#655A5B', marginTop: '3px' }}>{s.desc}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div style={{ marginBottom: '18px' }}>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Porcelain / Marble Finish
                        </label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {HAMPER_CONFIG.standColors.map((b) => (
                            <button
                              key={b.id}
                              type="button"
                              onClick={() => setHamperConfig((prev) => ({ ...prev, standColor: b.color }))}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '7px',
                                padding: '6px 12px',
                                borderRadius: '9999px',
                                background: hamperConfig.standColor === b.color ? '#FAF4EB' : '#FFFFFF',
                                border: hamperConfig.standColor === b.color ? '1.5px solid #561D2B' : '1px solid #DFD5C6',
                                cursor: 'pointer',
                                fontSize: '0.78rem',
                              }}
                            >
                              <span style={{ width: '14px', height: '14px', borderRadius: '50%', background: b.color, border: '1px solid rgba(0,0,0,0.16)' }} />
                              <span>{b.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div style={{ marginBottom: '18px' }}>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Topper Plaque Text
                        </label>
                        <input
                          type="text"
                          value={hamperConfig.topperText}
                          onChange={(e) => setHamperConfig((prev) => ({ ...prev, topperText: e.target.value }))}
                          placeholder="e.g. Happy Birthday"
                          style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #DFD5C6' }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Stand Finishing Touches
                        </label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {HAMPER_CONFIG.decorations.map((dec) => {
                            const active = (hamperConfig.decorations || []).includes(dec.id);
                            return (
                              <button
                                key={dec.id}
                                type="button"
                                onClick={() => toggleDecoration(dec.id)}
                                style={{
                                  padding: '6px 12px',
                                  borderRadius: '9999px',
                                  border: active ? '1.5px solid #561D2B' : '1px solid #DFD5C6',
                                  background: active ? '#FAF4EB' : '#FFFFFF',
                                  fontSize: '0.76rem',
                                  fontWeight: 600,
                                  cursor: 'pointer',
                                }}
                              >
                                {dec.name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 6: FINAL PREVIEW & SHARE */}
                  {currentStep === 6 && (
                    <div>
                      <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                        6. Final Preview & Gift Link
                      </h2>
                      <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                        Your celebration cake, porcelain stand, and wax-sealed letter are ready.
                      </p>

                      <ShareGiftPanel
                        passcode={passcode}
                        onPasscodeChange={setPasscode}
                        revealAt={revealAt}
                        onRevealAtChange={setRevealAt}
                        savedGift={savedGift}
                        isEditing={Boolean(editGiftId)}
                        isSaving={isSaving}
                        saveError={saveError}
                        isLocalOnly={isLocalOnly}
                        onSave={handleSaveAndGenerate}
                        onNavigateGift={() => navigate(`/gift/${savedGift.public_slug}`)}
                        onNavigateDashboard={() => navigate('/my-creations')}
                        pricing={pricing}
                        saveButtonLabel="Save & Generate Cake Link"
                      />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <StudioStepFooter
                currentStep={currentStep}
                totalSteps={CAKE_STEPS.length}
                nextStepName={CAKE_STEPS[currentStep]?.name}
                onPrev={() => setCurrentStep((s) => Math.max(1, s - 1))}
                onNext={() => setCurrentStep((s) => Math.min(CAKE_STEPS.length, s + 1))}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
