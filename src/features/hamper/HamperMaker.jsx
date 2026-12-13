import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HAMPER_CONFIG, HAMPER_ITEMS_CONFIG } from '../../config/hamper.config';
import { FLOWERS_CONFIG } from '../../config/flowers.config';
import { WRAPPING_CONFIG, RIBBONS_CONFIG } from '../../config/wrapping.config';
import { CREAMS_CONFIG } from '../../config/dessert.config';
import { CuratedHamperBoxScene } from '../../components/studio/HamperScene';
import { FlowerVector } from '../../components/studio/floralAssets';
import { SweetLetterStudio } from '../../components/studio/SweetLetterStudio';
import { createGift, updateGift, getGiftById, saveDraft, getDraft } from '../../lib/giftsApi';
import { calculateHamperPricing, formatPrice } from '../../lib/pricing';
import { useNavigate, useRouter } from '../../lib/router';
import { StudioHeaderBar, StudioStepFooter, ShareGiftPanel } from '../../components/ui/AtelierUI';

const HAMPER_STEPS = [
  { id: 1, name: 'Box & Liner' },
  { id: 2, name: 'Blooms & Patisserie' },
  { id: 3, name: 'Treats & Ribbon' },
  { id: 4, name: 'Sweet Letter' },
  { id: 5, name: 'Preview & Share' },
];

export const HamperMaker = ({ currentUser }) => {
  const navigate = useNavigate();
  const { query } = useRouter();
  const editGiftId = query?.edit || null;

  const initialDraft = useMemo(() => {
    if (editGiftId) return null;
    const d = getDraft();
    return d?.giftType === 'hamper' ? d.configuration : null;
  }, [editGiftId]);

  const [currentStep, setCurrentStep] = useState(1);

  const [boxStyleId, setBoxStyleId] = useState(() => initialDraft?.hamper?.boxStyleId || 'keepsake_chest');
  const [boxColor, setBoxColor] = useState(() => initialDraft?.hamper?.boxColor || '#F8F5EE');
  const [wrappingId, setWrappingId] = useState(() => initialDraft?.hamper?.wrappingId || 'blush_pink');
  const [ribbonId, setRibbonId] = useState(() => initialDraft?.hamper?.ribbonId || 'satin_blush');

  const [selectedFlowers, setSelectedFlowers] = useState(
    () => initialDraft?.hamper?.selectedFlowers || [{ id: 'rose', qty: 2 }, { id: 'peony', qty: 1 }]
  );
  const [includeCake, setIncludeCake] = useState(() => initialDraft?.hamper?.includeCake ?? true);
  const [cakeStyle, setCakeStyle] = useState(() => initialDraft?.hamper?.cakeStyle || 'bento');
  const [cupcakeCount, setCupcakeCount] = useState(() => initialDraft?.hamper?.cupcakeCount ?? 2);
  const [cupcakeFlavorId, setCupcakeFlavorId] = useState(() => initialDraft?.hamper?.cupcakeFlavorId || 'strawberry_cream');

  const [selectedTreats, setSelectedTreats] = useState(
    () => initialDraft?.hamper?.selectedTreats || ['truffle_box', 'chamomile_tin']
  );
  const [decorations, setDecorations] = useState(
    () => initialDraft?.hamper?.decorations || ['silk_ribbon', 'floral_garnish', 'message_tag']
  );
  const [topperText, setTopperText] = useState(() => initialDraft?.hamper?.topperText || 'Warmest Wishes');

  const [letterData, setLetterData] = useState(
    () =>
      initialDraft?.letter || {
        recipientName: '',
        senderName: '',
        title: 'Curated with love for you',
        body: 'Everything inside this hamper was chosen with you in mind—blooms, sweets, and quiet comforts.',
        paperId: 'cream_lined',
        font: 'Caveat, cursive',
        waxSealId: 'monogram',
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
      const h = cfg.hamper || {};
      if (h.boxStyleId) setBoxStyleId(h.boxStyleId);
      if (h.boxColor) setBoxColor(h.boxColor);
      if (h.wrappingId) setWrappingId(h.wrappingId);
      if (h.ribbonId) setRibbonId(h.ribbonId);
      if (h.selectedFlowers) setSelectedFlowers(h.selectedFlowers);
      if (typeof h.includeCake === 'boolean') setIncludeCake(h.includeCake);
      if (h.cakeStyle) setCakeStyle(h.cakeStyle);
      if (typeof h.cupcakeCount === 'number') setCupcakeCount(h.cupcakeCount);
      if (h.cupcakeFlavorId) setCupcakeFlavorId(h.cupcakeFlavorId);
      if (h.selectedTreats) setSelectedTreats(h.selectedTreats);
      if (h.decorations) setDecorations(h.decorations);
      if (h.topperText) setTopperText(h.topperText);
      if (cfg.letter) setLetterData(cfg.letter);
      setLoadedEditId(editGiftId);
    });
    return () => {
      active = false;
    };
  }, [editGiftId, loadedEditId]);

  const pricing = useMemo(
    () =>
      calculateHamperPricing({
        boxStyleId,
        selectedFlowers,
        includeCake,
        cakeStyle,
        cupcakeCount,
        selectedTreats,
        wrappingId,
        ribbonId,
        decorations,
      }),
    [boxStyleId, selectedFlowers, includeCake, cakeStyle, cupcakeCount, selectedTreats, wrappingId, ribbonId, decorations]
  );

  useEffect(() => {
    if (editGiftId) return;
    saveDraft('hamper', {
      hamper: {
        boxStyleId,
        boxColor,
        wrappingId,
        ribbonId,
        selectedFlowers,
        includeCake,
        cakeStyle,
        cupcakeCount,
        cupcakeFlavorId,
        selectedTreats,
        decorations,
        topperText,
      },
      letter: letterData,
      totalPrice: pricing.total,
    });
  }, [
    editGiftId,
    boxStyleId,
    boxColor,
    wrappingId,
    ribbonId,
    selectedFlowers,
    includeCake,
    cakeStyle,
    cupcakeCount,
    cupcakeFlavorId,
    selectedTreats,
    decorations,
    topperText,
    letterData,
    pricing.total,
  ]);

  const toggleFlowerInHamper = (flowerId) => {
    setSelectedFlowers((prev) => {
      const exists = prev.find((f) => f.id === flowerId);
      if (exists) return prev.filter((f) => f.id !== flowerId);
      if (prev.length >= 4) return prev;
      return [...prev, { id: flowerId, qty: 1 }];
    });
  };

  const toggleTreat = (treatId) => {
    setSelectedTreats((prev) => {
      if (prev.includes(treatId)) return prev.filter((t) => t !== treatId);
      if (prev.length >= 4) return prev;
      return [...prev, treatId];
    });
  };

  const toggleDecor = (decId) => {
    setDecorations((prev) =>
      prev.includes(decId) ? prev.filter((d) => d !== decId) : [...prev, decId]
    );
  };

  const handleSaveAndGenerate = async () => {
    setIsSaving(true);
    setSaveError(null);

    const configuration = {
      dessertType: 'hamper',
      hamper: {
        boxStyleId,
        boxColor,
        wrappingId,
        ribbonId,
        selectedFlowers,
        includeCake,
        cakeStyle,
        cupcakeCount,
        cupcakeFlavorId,
        selectedTreats,
        decorations,
        topperText,
      },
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
            giftType: 'hamper',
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
        setSaveError(result?.error || 'Could not save this hamper gift.');
      }
    } catch (err) {
      setSaveError(err.message || 'Unexpected error saving hamper.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="hamper-maker-page" style={{ minHeight: '100vh', background: '#FAF7F0', paddingBottom: '80px' }}>
      <StudioHeaderBar
        studioName="Hamper Studio"
        subtitle="Department 04 • Gift Curation"
        title="Curate a Keepsake Hamper"
        steps={HAMPER_STEPS}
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
              totalSteps={HAMPER_STEPS.length}
              nextStepName={HAMPER_STEPS[currentStep]?.name}
              onPrev={() => setCurrentStep(3)}
              onNext={() => setCurrentStep(5)}
            />
          </div>
        ) : (
          <div className="atelier-studio-grid">
            {/* LEFT: Live Curated Hamper Scene */}
            <div className="atelier-preview-card">
              <CuratedHamperBoxScene
                boxStyleId={boxStyleId}
                boxColor={boxColor}
                wrappingId={wrappingId}
                ribbonId={ribbonId}
                selectedFlowers={selectedFlowers}
                includeCake={includeCake}
                cakeStyle={cakeStyle}
                cupcakeCount={cupcakeCount}
                cupcakeFlavorId={cupcakeFlavorId}
                selectedTreats={selectedTreats}
                decorations={decorations}
                topperText={topperText}
                scale={1}
              />
            </div>

            {/* RIGHT: Step Controls */}
            <div className="atelier-controls-card">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* STEP 1: BOX, COLOUR & LINER */}
                  {currentStep === 1 && (
                    <div>
                      <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                        1. Vessel Style, Finish & Liner
                      </h2>
                      <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                        Select your keepsake chest, willow hamper, couture hatbox, or marble gallery tray.
                      </p>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '12px', marginBottom: '20px' }}>
                        {HAMPER_CONFIG.boxes.map((bx) => (
                          <button
                            key={bx.id}
                            type="button"
                            onClick={() => setBoxStyleId(bx.id)}
                            style={{
                              textAlign: 'left',
                              padding: '14px',
                              borderRadius: '14px',
                              background: boxStyleId === bx.id ? '#FAF4EB' : '#FFFFFF',
                              border: boxStyleId === bx.id ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                              cursor: 'pointer',
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
                              <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.02rem', color: '#241C1B' }}>
                                {bx.name}
                              </span>
                              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#8A5260' }}>
                                {formatPrice(bx.price)}
                              </span>
                            </div>
                            <p style={{ fontSize: '0.73rem', color: '#655A5B', marginTop: '4px' }}>{bx.desc}</p>
                          </button>
                        ))}
                      </div>

                      <div style={{ marginBottom: '18px' }}>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Vessel Colour
                        </label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {HAMPER_CONFIG.standColors.map((col) => (
                            <button
                              key={col.id}
                              type="button"
                              onClick={() => setBoxColor(col.color)}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '7px',
                                padding: '6px 12px',
                                borderRadius: '9999px',
                                background: boxColor === col.color ? '#FAF4EB' : '#FFFFFF',
                                border: boxColor === col.color ? '1.5px solid #561D2B' : '1px solid #DFD5C6',
                                cursor: 'pointer',
                                fontSize: '0.78rem',
                              }}
                            >
                              <span style={{ width: '14px', height: '14px', borderRadius: '50%', background: col.color, border: '1px solid rgba(0,0,0,0.2)' }} />
                              <span>{col.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Tissue Wrapping Lining
                        </label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {WRAPPING_CONFIG.slice(0, 8).map((w) => (
                            <button
                              key={w.id}
                              type="button"
                              onClick={() => setWrappingId(w.id)}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '6px 12px',
                                borderRadius: '9999px',
                                background: wrappingId === w.id ? '#FAF4EB' : '#FFFFFF',
                                border: wrappingId === w.id ? '1.5px solid #561D2B' : '1px solid #DFD5C6',
                                cursor: 'pointer',
                                fontSize: '0.76rem',
                              }}
                            >
                              <span style={{ width: '12px', height: '12px', borderRadius: '4px', background: w.frontColor, border: `1px solid ${w.edgeColor}` }} />
                              <span>{w.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: FLOWERS, CAKE & CUPCAKES INSIDE HAMPER */}
                  {currentStep === 2 && (
                    <div>
                      <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                        2. Select Blooms, Cake & Cupcakes
                      </h2>
                      <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                        Fill your vessel with up to 4 fresh botanical stems alongside custom cake and cupcakes.
                      </p>

                      {/* Flowers */}
                      <div style={{ marginBottom: '20px' }}>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Botanical Stems (Pick up to 4 varieties)
                        </label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '8px' }}>
                          {FLOWERS_CONFIG.slice(0, 8).map((fl) => {
                            const active = selectedFlowers.some((s) => s.id === fl.id);
                            return (
                              <button
                                key={fl.id}
                                type="button"
                                onClick={() => toggleFlowerInHamper(fl.id)}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '8px',
                                  padding: '8px 10px',
                                  borderRadius: '10px',
                                  background: active ? '#FAF4EB' : '#FFFFFF',
                                  border: active ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                                  cursor: 'pointer',
                                  textAlign: 'left',
                                  fontSize: '0.76rem',
                                  fontWeight: 600,
                                }}
                              >
                                <FlowerVector id={fl.id} scale={0.34} withStem={false} />
                                <div>
                                  <div>{fl.name}</div>
                                  <div style={{ fontSize: '0.66rem', color: '#8A5260' }}>+{formatPrice(fl.price)}</div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Cake inside Hamper */}
                      <div style={{ background: '#FAF7F0', padding: '14px', borderRadius: '14px', border: '1px solid #E8DCCD', marginBottom: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <label style={{ fontSize: '0.84rem', fontWeight: 700, color: '#561D2B', display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                            <input
                              type="checkbox"
                              checked={includeCake}
                              onChange={(e) => setIncludeCake(e.target.checked)}
                            />
                            <span>Include Celebration Cake Inside Hamper</span>
                          </label>
                          <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#8A5260' }}>
                            {includeCake ? (cakeStyle === 'round' ? '+₹980' : '+₹690') : 'Optional'}
                          </span>
                        </div>

                        {includeCake && (
                          <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                            {[
                              { id: 'bento', label: 'Petite Bento Cake (₹690)' },
                              { id: 'round', label: 'Classic Round Cake (₹980)' },
                            ].map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setCakeStyle(opt.id)}
                                style={{
                                  flex: 1,
                                  padding: '8px 10px',
                                  borderRadius: '8px',
                                  background: cakeStyle === opt.id ? '#FFFFFF' : 'transparent',
                                  border: cakeStyle === opt.id ? '1.5px solid #561D2B' : '1px solid #DFD5C6',
                                  fontSize: '0.78rem',
                                  fontWeight: 600,
                                  cursor: 'pointer',
                                }}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Cupcakes inside Hamper */}
                      <div style={{ background: '#FAF7F0', padding: '14px', borderRadius: '14px', border: '1px solid #E8DCCD' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                          <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#561D2B' }}>
                            Cupcakes Inside Hamper ({cupcakeCount})
                          </span>
                          <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#8A5260' }}>
                            {cupcakeCount * 145 > 0 ? `+${formatPrice(cupcakeCount * 145)}` : 'None'}
                          </span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                          {[0, 1, 2, 3, 4].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => setCupcakeCount(num)}
                              style={{
                                flex: 1,
                                padding: '8px 0',
                                borderRadius: '8px',
                                background: cupcakeCount === num ? '#561D2B' : '#FFFFFF',
                                color: cupcakeCount === num ? '#FAF7F0' : '#241C1B',
                                border: '1px solid #DFD5C6',
                                fontWeight: 700,
                                fontSize: '0.82rem',
                                cursor: 'pointer',
                              }}
                            >
                              {num}
                            </button>
                          ))}
                        </div>
                        {cupcakeCount > 0 && (
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            {CREAMS_CONFIG.slice(0, 5).map((cr) => (
                              <button
                                key={cr.id}
                                type="button"
                                onClick={() => setCupcakeFlavorId(cr.id)}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '5px',
                                  padding: '4px 10px',
                                  borderRadius: '9999px',
                                  background: cupcakeFlavorId === cr.id ? '#FFFFFF' : 'transparent',
                                  border: cupcakeFlavorId === cr.id ? '1.5px solid #561D2B' : '1px solid #DFD5C6',
                                  fontSize: '0.72rem',
                                  cursor: 'pointer',
                                }}
                              >
                                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: cr.color, border: `1px solid ${cr.border}` }} />
                                <span>{cr.name}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* STEP 3: ARTISAN TREATS, RIBBON & TAG */}
                  {currentStep === 3 && (
                    <div>
                      <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                        3. Artisan Additions, Ribbon & Tag
                      </h2>
                      <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                        Tuck gourmet confections, tea blends, and hand-tied silk ribbons into your hamper.
                      </p>

                      <div style={{ marginBottom: '20px' }}>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Artisan Items (Select up to 4)
                        </label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(195px, 1fr))', gap: '10px' }}>
                          {HAMPER_ITEMS_CONFIG.map((item) => {
                            const active = selectedTreats.includes(item.id);
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => toggleTreat(item.id)}
                                style={{
                                  textAlign: 'left',
                                  padding: '12px',
                                  borderRadius: '12px',
                                  background: active ? '#FAF4EB' : '#FFFFFF',
                                  border: active ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                                  cursor: 'pointer',
                                }}
                              >
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.84rem', color: '#241C1B' }}>
                                  <span>{item.name}</span>
                                  <span>+{formatPrice(item.price)}</span>
                                </div>
                                <div style={{ fontSize: '0.72rem', color: '#655A5B', marginTop: '3px' }}>{item.desc}</div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div style={{ marginBottom: '18px' }}>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Silk Ribbon Tie
                        </label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {RIBBONS_CONFIG.map((rib) => (
                            <button
                              key={rib.id}
                              type="button"
                              onClick={() => setRibbonId(rib.id)}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '6px 12px',
                                borderRadius: '9999px',
                                background: ribbonId === rib.id ? '#FAF4EB' : '#FFFFFF',
                                border: ribbonId === rib.id ? '1.5px solid #561D2B' : '1px solid #DFD5C6',
                                fontSize: '0.76rem',
                                cursor: 'pointer',
                              }}
                            >
                              <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: rib.color }} />
                              <span>{rib.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div style={{ marginBottom: '18px' }}>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '8px' }}>
                          Hamper Finishing Accents
                        </label>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                          {HAMPER_CONFIG.decorations
                            .filter((d) => !d.cloche)
                            .map((dec) => {
                              const active = decorations.includes(dec.id);
                              return (
                                <button
                                  key={dec.id}
                                  type="button"
                                  onClick={() => toggleDecor(dec.id)}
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

                      <div>
                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: '#241C1B', display: 'block', marginBottom: '6px' }}>
                          Inscribed Calligraphic Tag
                        </label>
                        <input
                          type="text"
                          maxLength={22}
                          value={topperText}
                          onChange={(e) => setTopperText(e.target.value)}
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
                        Everything is nestled inside your keepsake hamper. Generate your recipient link below.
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
                        saveButtonLabel="Save & Generate Hamper Link"
                      />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <StudioStepFooter
                currentStep={currentStep}
                totalSteps={HAMPER_STEPS.length}
                nextStepName={HAMPER_STEPS[currentStep]?.name}
                onPrev={() => setCurrentStep((s) => Math.max(1, s - 1))}
                onNext={() => setCurrentStep((s) => Math.min(HAMPER_STEPS.length, s + 1))}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
