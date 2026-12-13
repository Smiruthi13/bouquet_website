import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CUPCAKE_CONFIG, SPONGES_CONFIG, CREAMS_CONFIG, TOPPINGS_CONFIG } from '../../config/dessert.config';
import { FLOWERS_CONFIG } from '../../config/flowers.config';
import { HAMPER_CONFIG } from '../../config/hamper.config';
import { LayeredCupcakeScene, ToppingVector } from '../../components/studio/dessertAssets';
import { FlowerVector } from '../../components/studio/floralAssets';
import { HamperScene } from '../../components/studio/HamperScene';
import { SweetLetterStudio } from '../../components/studio/SweetLetterStudio';
import { createGift, updateGift, getGiftById, saveDraft, getDraft } from '../../lib/giftsApi';
import { calculateCupcakePricing, formatPrice } from '../../lib/pricing';
import { useNavigate, useRouter } from '../../lib/router';
import { StudioHeaderBar, StudioStepFooter, ShareGiftPanel } from '../../components/ui/AtelierUI';

const CUPCAKE_STEPS = [
  { id: 1, name: 'Stand & Packaging' },
  { id: 2, name: 'Cupcake Design' },
  { id: 3, name: 'Presentation Accents' },
  { id: 4, name: 'Sweet Letter' },
  { id: 5, name: 'Preview & Share' },
];

export const CupcakeMaker = ({ currentUser }) => {
  const navigate = useNavigate();
  const { query } = useRouter();
  const editGiftId = query?.edit || null;

  const initialDraft = useMemo(() => {
    if (editGiftId) return null;
    const d = getDraft();
    return d?.giftType === 'dessert' && d.configuration?.dessertType === 'cupcake' ? d.configuration : null;
  }, [editGiftId]);

  const [currentStep, setCurrentStep] = useState(1);
  const [boxSize, setBoxSize] = useState(() => initialDraft?.cupcakeBox?.boxSize || 6);
  const [packagingId, setPackagingId] = useState(() => initialDraft?.cupcakeBox?.packagingId || 'tiered_stand');
  const [selectedCupcakeIndex, setSelectedCupcakeIndex] = useState(0);

  const [cupcakes, setCupcakes] = useState(() => {
    if (initialDraft?.cupcakeBox?.cupcakes) {
      const padded = [...initialDraft.cupcakeBox.cupcakes];
      while (padded.length < 12) {
        padded.push({
          spongeId: 'vanilla',
          frostingId: 'vanilla_buttercream',
          pipingStyle: 'swirl',
          toppingId: 'sprinkles',
          linerColor: '#F8F4EC',
          floralAccentId: '',
          flagText: '',
        });
      }
      return padded;
    }
    return Array.from({ length: 12 }, (_, i) => ({
      spongeId: 'vanilla',
      frostingId: i % 2 === 0 ? 'strawberry_cream' : 'vanilla_buttercream',
      pipingStyle: i % 2 === 0 ? 'rosette' : 'swirl',
      toppingId: i === 0 ? 'cherries' : i === 1 ? 'strawberries' : 'sprinkles',
      linerColor: i % 2 === 0 ? '#EBBEBF' : '#F8F4EC',
      floralAccentId: i === 1 ? 'rose' : '',
      flagText: '',
    }));
  });

  const [allSame, setAllSame] = useState(false);

  const [hamperConfig, setHamperConfig] = useState(
    () =>
      initialDraft?.hamper || {
        styleId: 'tiered_stand',
        standColor: '#F8F5EE',
        topperText: 'Sweet Surprise',
        decorations: ['silk_ribbon', 'floral_garnish'],
      }
  );

  const [letterData, setLetterData] = useState(
    () =>
      initialDraft?.letter || {
        recipientName: '',
        senderName: '',
        title: 'A sweet assortment curated for you',
        body: 'Hand-piped with love. May every bite brighten your day!',
        paperId: 'pressed_flowers',
        font: 'Dancing Script, cursive',
        waxSealId: 'heart',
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
      const box = cfg.cupcakeBox || {};
      if (box.boxSize) setBoxSize(box.boxSize);
      if (box.packagingId) setPackagingId(box.packagingId);
      if (Array.isArray(box.cupcakes) && box.cupcakes.length > 0) {
        const padded = [...box.cupcakes];
        while (padded.length < 12) {
          padded.push({ ...padded[0] });
        }
        setCupcakes(padded);
      }
      if (cfg.hamper) setHamperConfig(cfg.hamper);
      if (cfg.letter) setLetterData(cfg.letter);
      setLoadedEditId(editGiftId);
    });
    return () => {
      active = false;
    };
  }, [editGiftId, loadedEditId]);

  const activeCupcake = cupcakes[selectedCupcakeIndex] || cupcakes[0];

  const pricing = useMemo(
    () => calculateCupcakePricing({ boxSize, cupcakes, packagingId }),
    [boxSize, cupcakes, packagingId]
  );

  useEffect(() => {
    if (editGiftId) return;
    saveDraft('dessert', {
      dessertType: 'cupcake',
      cupcakeBox: {
        boxSize,
        packagingId,
        cupcakes: cupcakes.slice(0, boxSize),
      },
      hamper: hamperConfig,
      letter: letterData,
      totalPrice: pricing.total,
    });
  }, [editGiftId, boxSize, packagingId, cupcakes, hamperConfig, letterData, pricing.total]);

  const updateActiveCupcake = (field, value) => {
    setCupcakes((prev) => {
      const copy = [...prev];
      if (allSame) {
        return copy.map((c) => ({ ...c, [field]: value }));
      }
      copy[selectedCupcakeIndex] = { ...copy[selectedCupcakeIndex], [field]: value };
      return copy;
    });
  };

  const handleSaveAndGenerate = async () => {
    setIsSaving(true);
    setSaveError(null);

    const configuration = {
      dessertType: 'cupcake',
      cupcakeBox: {
        boxSize,
        packagingId,
        cupcakes: cupcakes.slice(0, boxSize),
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
            occasion: 'Celebration',
            reveal_at: revealAt ? new Date(revealAt).toISOString() : null,
            ...(passcode ? { passcode } : {}),
            configuration,
          })
        : await createGift({
            giftType: 'dessert',
            recipientName: letterData.recipientName || 'Someone Special',
            senderName: letterData.senderName || '',
            occasion: 'Celebration',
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
        setSaveError(result?.error || 'Could not save this cupcake gift.');
      }
    } catch (err) {
      setSaveError(err.message || 'Unexpected error saving cupcake collection.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="cupcake-maker-page" style={{ minHeight: '100vh', background: '#FAF7F0', paddingBottom: '80px' }}>
      <StudioHeaderBar
        studioName="Cupcake Studio"
        subtitle="Crumb Studio Patisserie"
        title="Curate Your Cupcake Collection"
        steps={CUPCAKE_STEPS}
        currentStep={currentStep}
        onSelectStep={setCurrentStep}
        pricing={pricing}
      />

      <div className="atelier-studio-container">
        {currentStep === 4 ? (
          <div className="atelier-controls-card">
            <SweetLetterStudio letterData={letterData} onChange={setLetterData} />
            <StudioStepFooter
              currentStep={currentStep}
              totalSteps={CUPCAKE_STEPS.length}
              nextStepName={CUPCAKE_STEPS[currentStep]?.name}
              onPrev={() => setCurrentStep(3)}
              onNext={() => setCurrentStep(5)}
            />
          </div>
        ) : (
          <div className="atelier-studio-grid">
            {/* LEFT: Tiered Cupcake Stand Preview */}
            <div className="atelier-preview-card">
              {currentStep === 3 ? (
                <HamperScene
                  hamperConfig={hamperConfig}
                  dessertType="cupcake"
                  cupcakeData={{ boxSize, packagingId, cupcakes }}
                  scale={0.95}
                />
              ) : (
                <>
                  <LayeredCupcakeScene
                    boxSize={boxSize}
                    packagingId={packagingId}
                    cupcakes={cupcakes}
                    selectedIndex={selectedCupcakeIndex}
                    onSelectCupcake={(idx) => setSelectedCupcakeIndex(idx)}
                    scale={1}
                  />
                  <div style={{ fontSize: '0.78rem', color: '#655A5B', marginTop: '10px', textAlign: 'center' }}>
                    Tap any cupcake on the stand to edit it individually (currently editing #{selectedCupcakeIndex + 1}).
                  </div>
                </>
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
                  {/* STEP 1: QUANTITY & PACKAGING */}
                  {currentStep === 1 && (
                    <div>
                      <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                        1. Assortment Quantity & Presentation
                      </h2>
                      <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                        Choose your porcelain stand capacity and protective display finish.
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))', gap: '12px', marginBottom: '22px' }}>
                        {CUPCAKE_CONFIG.standSizes.map((st) => (
                          <button
                            key={st.count}
                            type="button"
                            onClick={() => {
                              setBoxSize(st.count);
                              if (selectedCupcakeIndex >= st.count) setSelectedCupcakeIndex(0);
                            }}
                            style={{
                              textAlign: 'left',
                              background: boxSize === st.count ? '#FAF4EB' : '#FFFFFF',
                              border: boxSize === st.count ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                              borderRadius: '14px',
                              padding: '16px',
                              cursor: 'pointer',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                                <span style={{ fontSize: '1.8rem', fontFamily: 'DM Serif Display, serif', color: '#561D2B' }}>
                                  {st.count}
                                </span>
                                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#B8596E', textTransform: 'uppercase' }}>
                                  {st.count === 1 ? 'Cupcake' : 'Cupcakes'}
                                </span>
                              </div>
                              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#8A5260' }}>
                                +{formatPrice(st.standFee)}
                              </span>
                            </div>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#241C1B', marginTop: '4px' }}>{st.name}</div>
                            <div style={{ fontSize: '0.74rem', color: '#655A5B', marginTop: '3px' }}>{st.desc}</div>
                          </button>
                        ))}
                      </div>

                      <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                        Presentation Packaging
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))', gap: '10px' }}>
                        {CUPCAKE_CONFIG.packagingOptions.map((pk) => (
                          <button
                            key={pk.id}
                            type="button"
                            onClick={() => setPackagingId(pk.id)}
                            style={{
                              textAlign: 'left',
                              padding: '12px',
                              borderRadius: '12px',
                              background: packagingId === pk.id ? '#FAF4EB' : '#FFFFFF',
                              border: packagingId === pk.id ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                              cursor: 'pointer',
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.84rem', color: '#241C1B' }}>
                              <span>{pk.name}</span>
                              <span>{pk.price ? `+${formatPrice(pk.price)}` : 'Included'}</span>
                            </div>
                            <div style={{ fontSize: '0.72rem', color: '#655A5B', marginTop: '3px' }}>{pk.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* STEP 2: INDIVIDUAL CUPCAKE DESIGN */}
                  {currentStep === 2 && (
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                        <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                          2. Customise Cupcake #{selectedCupcakeIndex + 1}
                        </h2>
                        <label style={{ fontSize: '0.78rem', color: '#655A5B', display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={allSame}
                            onChange={(e) => setAllSame(e.target.checked)}
                          />
                          <span>Apply changes to all {boxSize}</span>
                        </label>
                      </div>

                      {/* Quick Cupcake Index Pills */}
                      {boxSize > 1 && (
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
                          {Array.from({ length: boxSize }, (_, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setSelectedCupcakeIndex(i)}
                              style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                border: selectedCupcakeIndex === i ? '1.5px solid #561D2B' : '1px solid #DFD5C6',
                                background: selectedCupcakeIndex === i ? '#561D2B' : '#FFFFFF',
                                color: selectedCupcakeIndex === i ? '#FAF7F0' : '#561D2B',
                                fontSize: '0.76rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                              }}
                            >
                              {i + 1}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Piping Style */}
                      <div style={{ marginBottom: '18px' }}>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Piping Technique
                        </label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '8px' }}>
                          {CUPCAKE_CONFIG.pipingStyles.map((ps) => (
                            <button
                              key={ps.id}
                              type="button"
                              onClick={() => updateActiveCupcake('pipingStyle', ps.id)}
                              style={{
                                textAlign: 'left',
                                padding: '9px 11px',
                                borderRadius: '10px',
                                background: activeCupcake.pipingStyle === ps.id ? '#FAF4EB' : '#FFFFFF',
                                border: activeCupcake.pipingStyle === ps.id ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                                cursor: 'pointer',
                              }}
                            >
                              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#241C1B' }}>{ps.name}</div>
                              <div style={{ fontSize: '0.68rem', color: '#756A69' }}>{ps.desc}</div>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Frosting Flavour & Custom Tint */}
                      <div style={{ marginBottom: '18px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B' }}>
                            Frosting Cream & Colour
                          </label>
                          <label style={{ fontSize: '0.74rem', color: '#655A5B', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                            <span>Custom tint</span>
                            <input
                              type="color"
                              value={activeCupcake.frostingColor || '#FAD2E1'}
                              onChange={(e) => updateActiveCupcake('frostingColor', e.target.value)}
                              style={{ width: '24px', height: '24px', border: 'none', padding: 0, cursor: 'pointer', background: 'transparent' }}
                            />
                          </label>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '8px' }}>
                          {CREAMS_CONFIG.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => {
                                setCupcakes((prev) => {
                                  const apply = (item) => ({ ...item, frostingId: c.id, frostingColor: '' });
                                  if (allSame) return prev.map(apply);
                                  const copy = [...prev];
                                  copy[selectedCupcakeIndex] = apply(copy[selectedCupcakeIndex]);
                                  return copy;
                                });
                              }}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '8px 10px',
                                borderRadius: '10px',
                                background: activeCupcake.frostingId === c.id && !activeCupcake.frostingColor ? '#FAF4EB' : '#FFFFFF',
                                border: activeCupcake.frostingId === c.id && !activeCupcake.frostingColor ? '1.5px solid #561D2B' : '1px solid #EADBCC',
                                cursor: 'pointer',
                                fontSize: '0.76rem',
                                fontWeight: 600,
                                textAlign: 'left',
                              }}
                            >
                              <span style={{ width: '16px', height: '16px', borderRadius: '50%', background: c.color, border: `1px solid ${c.border}`, flexShrink: 0 }} />
                              <span>{c.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Baked Sponge & Liner */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '18px' }}>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '6px' }}>
                            Sponge Flavour
                          </label>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                            {SPONGES_CONFIG.slice(0, 6).map((s) => (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => updateActiveCupcake('spongeId', s.id)}
                                style={{
                                  padding: '7px 8px',
                                  borderRadius: '8px',
                                  background: activeCupcake.spongeId === s.id ? '#FAF4EB' : '#FFFFFF',
                                  border: activeCupcake.spongeId === s.id ? '1.5px solid #561D2B' : '1px solid #EADBCC',
                                  cursor: 'pointer',
                                  fontSize: '0.74rem',
                                  fontWeight: 600,
                                }}
                              >
                                {s.name}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '6px' }}>
                            Fluted Liner Paper
                          </label>
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            {CUPCAKE_CONFIG.linerColors.map((ln) => (
                              <button
                                key={ln.id}
                                type="button"
                                onClick={() => updateActiveCupcake('linerColor', ln.color)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '5px',
                                  padding: '5px 10px',
                                  borderRadius: '9999px',
                                  border: activeCupcake.linerColor === ln.color ? '1.5px solid #561D2B' : '1px solid #DFD5C6',
                                  background: '#FFFFFF',
                                  fontSize: '0.72rem',
                                  cursor: 'pointer',
                                }}
                              >
                                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: ln.color, border: '1px solid rgba(0,0,0,0.2)' }} />
                                <span>{ln.name}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Topping + Optional Floral Accent + Flag Message */}
                      <div style={{ marginBottom: '18px' }}>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Crown Topping
                        </label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(145px, 1fr))', gap: '8px' }}>
                          {TOPPINGS_CONFIG.slice(0, 8).map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => updateActiveCupcake('toppingId', t.id)}
                              style={{
                                padding: '7px 9px',
                                borderRadius: '10px',
                                background: activeCupcake.toppingId === t.id ? '#FAF0F2' : '#FFFFFF',
                                border: activeCupcake.toppingId === t.id ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                fontSize: '0.75rem',
                                fontWeight: 600,
                                textAlign: 'left',
                              }}
                            >
                              <ToppingVector id={t.id} scale={0.65} />
                              <span>{t.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '6px' }}>
                            Botanical Flower Garnish
                          </label>
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            <button
                              type="button"
                              onClick={() => updateActiveCupcake('floralAccentId', '')}
                              style={{
                                padding: '5px 10px',
                                borderRadius: '9999px',
                                border: !activeCupcake.floralAccentId ? '1.5px solid #561D2B' : '1px solid #DFD5C6',
                                background: '#FFFFFF',
                                fontSize: '0.72rem',
                                cursor: 'pointer',
                              }}
                            >
                              None
                            </button>
                            {FLOWERS_CONFIG.slice(0, 4).map((fl) => (
                              <button
                                key={fl.id}
                                type="button"
                                onClick={() => updateActiveCupcake('floralAccentId', fl.id)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  padding: '4px 9px',
                                  borderRadius: '9999px',
                                  border: activeCupcake.floralAccentId === fl.id ? '1.5px solid #561D2B' : '1px solid #DFD5C6',
                                  background: '#FFFFFF',
                                  fontSize: '0.72rem',
                                  cursor: 'pointer',
                                }}
                              >
                                <FlowerVector id={fl.id} scale={0.28} withStem={false} />
                                <span>{fl.name.split(' ').pop()}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '6px' }}>
                            Topper Flag Message (optional)
                          </label>
                          <input
                            type="text"
                            maxLength={9}
                            placeholder="e.g. Yay! or Love"
                            value={activeCupcake.flagText || ''}
                            onChange={(e) => updateActiveCupcake('flagText', e.target.value)}
                            style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #DFD5C6', fontSize: '0.84rem' }}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: PRESENTATION ACCENTS */}
                  {currentStep === 3 && (
                    <div>
                      <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                        3. Stand Styling & Topper Plaque
                      </h2>
                      <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                        Coordinate the porcelain finish and decorative accents for your tiered stand.
                      </p>

                      <div style={{ marginBottom: '18px' }}>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Porcelain Finish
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

                      <div>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Stand Topper Tag
                        </label>
                        <input
                          type="text"
                          value={hamperConfig.topperText}
                          onChange={(e) => setHamperConfig((prev) => ({ ...prev, topperText: e.target.value }))}
                          style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #DFD5C6' }}
                        />
                      </div>
                    </div>
                  )}

                  {/* STEP 5: PREVIEW & SHARE */}
                  {currentStep === 5 && (
                    <div>
                      <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                        5. Final Preview & Gift Link
                      </h2>
                      <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                        Share your tiered cupcake assortment and personal letter.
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
                        saveButtonLabel="Save & Generate Cupcake Link"
                      />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <StudioStepFooter
                currentStep={currentStep}
                totalSteps={CUPCAKE_STEPS.length}
                nextStepName={CUPCAKE_STEPS[currentStep]?.name}
                onPrev={() => setCurrentStep((s) => Math.max(1, s - 1))}
                onNext={() => setCurrentStep((s) => Math.min(CUPCAKE_STEPS.length, s + 1))}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
