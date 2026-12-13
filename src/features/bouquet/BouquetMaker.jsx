import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FLOWERS_CONFIG, BOUQUET_STYLES_CONFIG } from '../../config/flowers.config';
import { FOLIAGE_CONFIG } from '../../config/foliage.config';
import { WRAPPING_CONFIG, RIBBONS_CONFIG } from '../../config/wrapping.config';
import { NOTE_CARDS_CONFIG } from '../../config/letterPapers.config';
import { OCCASIONS_CONFIG } from '../../config/occasions.config';
import { LayeredBouquetScene } from '../../components/studio/LayeredBouquetScene';
import { FlowerVector, FoliageVector } from '../../components/studio/floralAssets';
import { createGift, updateGift, getGiftById, saveDraft, getDraft } from '../../lib/giftsApi';
import { calculateBouquetPricing, formatPrice } from '../../lib/pricing';
import { useNavigate, useRouter } from '../../lib/router';
import {
  StudioHeaderBar,
  StudioStepFooter,
  ShareGiftPanel,
} from '../../components/ui/AtelierUI';
import {
  Sparkles,
  Shuffle,
  Undo2,
  Redo2,
  RotateCcw,
  AlertCircle,
  Check,
  Flower2,
} from 'lucide-react';

const STEPS = [
  { id: 1, name: 'Blooms' },
  { id: 2, name: 'Foliage & Shape' },
  { id: 3, name: 'Wrapping' },
  { id: 4, name: 'Ribbon' },
  { id: 5, name: 'Sweet Note' },
  { id: 6, name: 'Preview & Share' },
];

export const BouquetMaker = ({ currentUser }) => {
  const navigate = useNavigate();
  const { query } = useRouter();
  const editGiftId = query?.edit || null;

  const [currentStep, setCurrentStep] = useState(1);

  const initialDraft = useMemo(() => {
    if (editGiftId) return null;
    const d = getDraft();
    return d?.giftType === 'bouquet' ? d.configuration : null;
  }, [editGiftId]);

  const [flowerCounts, setFlowerCounts] = useState(() => {
    if (initialDraft?.flowers) {
      const map = {};
      let total = 0;
      initialDraft.flowers.forEach((f) => {
        if (total + f.qty <= 12) {
          map[f.id] = f.qty;
          total += f.qty;
        }
      });
      return map;
    }
    return { rose: 3, peony: 2, tulip: 2 };
  });

  const [flowerVariants, setFlowerVariants] = useState(() => {
    if (initialDraft?.flowers) {
      const vars = {};
      initialDraft.flowers.forEach((f) => {
        if (f.colorVariant) vars[f.id] = f.colorVariant;
      });
      return vars;
    }
    return {};
  });

  const [foliageId, setFoliageId] = useState(() => initialDraft?.foliageId || 'eucalyptus');
  const [arrangementStyle, setArrangementStyle] = useState(() => initialDraft?.arrangementStyle || 'round');
  const [bouquetSize, setBouquetSize] = useState(() => initialDraft?.bouquetSize || 1);
  const [wrappingId, setWrappingId] = useState(() => initialDraft?.wrappingId || 'classic_kraft');
  const [ribbonId, setRibbonId] = useState(() => initialDraft?.ribbonId || 'satin_blush');
  const [seed, setSeed] = useState(() => initialDraft?.seed || 42);

  // Note state
  const [noteText, setNoteText] = useState(
    () => initialDraft?.note?.text || 'Wishing you a day as luminous and unforgettable as you are.'
  );
  const [recipientName, setRecipientName] = useState(() => initialDraft?.recipientName || '');
  const [senderName, setSenderName] = useState(() => initialDraft?.senderName || '');
  const [noteCardStyle, setNoteCardStyle] = useState(() => initialDraft?.note?.cardStyle || 'pressed_paper');
  const [noteFont, setNoteFont] = useState(() => initialDraft?.note?.font || 'Caveat, cursive');
  const [occasion, setOccasion] = useState(() => initialDraft?.occasion || 'Birthday');

  // Share & edit state
  const [isSaving, setIsSaving] = useState(false);
  const [savedGift, setSavedGift] = useState(null);
  const [saveError, setSaveError] = useState(null);
  const [isLocalOnly, setIsLocalOnly] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [revealAt, setRevealAt] = useState('');
  const [shakePrompt, setShakePrompt] = useState(false);
  const [loadedEditId, setLoadedEditId] = useState(null);

  // Undo / Redo History for flower selections
  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const isUndoingRef = useRef(false);

  // Load saved gift if editing
  useEffect(() => {
    if (!editGiftId || editGiftId === loadedEditId) return;
    let active = true;
    getGiftById(editGiftId).then((gift) => {
      if (!active || !gift) return;
      const cfg = gift.configuration || {};
      const map = {};
      const vars = {};
      (cfg.flowers || []).forEach((f) => {
        map[f.id] = f.qty;
        if (f.colorVariant) vars[f.id] = f.colorVariant;
      });
      if (Object.keys(map).length > 0) setFlowerCounts(map);
      setFlowerVariants(vars);
      if (cfg.foliageId) setFoliageId(cfg.foliageId);
      if (cfg.arrangementStyle) setArrangementStyle(cfg.arrangementStyle);
      if (cfg.bouquetSize) setBouquetSize(cfg.bouquetSize);
      if (cfg.wrappingId) setWrappingId(cfg.wrappingId);
      if (cfg.ribbonId) setRibbonId(cfg.ribbonId);
      if (cfg.seed) setSeed(cfg.seed);
      if (cfg.note?.text) setNoteText(cfg.note.text);
      if (cfg.note?.font) setNoteFont(cfg.note.font);
      if (cfg.note?.cardStyle) setNoteCardStyle(cfg.note.cardStyle);
      setRecipientName(gift.recipient_name || cfg.recipientName || '');
      setSenderName(gift.sender_name || cfg.senderName || '');
      setOccasion(gift.occasion || cfg.occasion || 'Birthday');
      setLoadedEditId(editGiftId);
    });
    return () => {
      active = false;
    };
  }, [editGiftId, loadedEditId]);

  const totalStems = Object.values(flowerCounts).reduce((sum, c) => sum + (c || 0), 0);

  const flowersArray = useMemo(
    () =>
      Object.entries(flowerCounts)
        .filter(([, qty]) => qty > 0)
        .map(([id, qty]) => ({
          id,
          qty,
          ...(flowerVariants[id] ? { colorVariant: flowerVariants[id] } : {}),
        })),
    [flowerCounts, flowerVariants]
  );

  const pricing = useMemo(
    () =>
      calculateBouquetPricing({
        flowers: flowersArray,
        foliageId,
        wrappingId,
        ribbonId,
        arrangementStyle,
      }),
    [flowersArray, foliageId, wrappingId, ribbonId, arrangementStyle]
  );

  // Auto-save draft
  useEffect(() => {
    if (editGiftId) return;
    saveDraft('bouquet', {
      flowers: flowersArray,
      totalFlowers: totalStems,
      foliageId,
      arrangementStyle,
      bouquetSize,
      wrappingId,
      ribbonId,
      seed,
      note: {
        text: noteText,
        font: noteFont,
        cardStyle: noteCardStyle,
      },
      recipientName,
      senderName,
      occasion,
      totalPrice: pricing.total,
    });
  }, [
    editGiftId,
    flowersArray,
    totalStems,
    foliageId,
    arrangementStyle,
    bouquetSize,
    wrappingId,
    ribbonId,
    seed,
    noteText,
    noteFont,
    noteCardStyle,
    recipientName,
    senderName,
    occasion,
    pricing.total,
  ]);

  const commitFlowerChange = (updater) => {
    if (!isUndoingRef.current) {
      setHistory((prev) => [...prev.slice(-19), flowerCounts]);
      setRedoStack([]);
    }
    setFlowerCounts(updater);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    isUndoingRef.current = true;
    setRedoStack((r) => [flowerCounts, ...r]);
    setHistory((h) => h.slice(0, -1));
    setFlowerCounts(previous);
    setTimeout(() => {
      isUndoingRef.current = false;
    }, 0);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const [nextState, ...rest] = redoStack;
    isUndoingRef.current = true;
    setHistory((h) => [...h, flowerCounts]);
    setRedoStack(rest);
    setFlowerCounts(nextState);
    setTimeout(() => {
      isUndoingRef.current = false;
    }, 0);
  };

  const updateFlowerQty = (id, delta) => {
    commitFlowerChange((prev) => {
      const current = prev[id] || 0;
      const currentTotal = Object.values(prev).reduce((s, v) => s + (v || 0), 0);
      if (delta > 0 && currentTotal >= 12) return prev;
      const allowedAdd = Math.max(0, 12 - currentTotal);
      const effectiveDelta = delta > 0 ? Math.min(delta, allowedAdd) : delta;
      const next = Math.max(0, current + effectiveDelta);
      return { ...prev, [id]: next };
    });
  };

  const setFlowerExact = (id, val) => {
    const num = parseInt(val, 10);
    commitFlowerChange((prev) => {
      const current = prev[id] || 0;
      const currentTotal = Object.values(prev).reduce((s, v) => s + (v || 0), 0);
      if (Number.isNaN(num)) return { ...prev, [id]: 0 };
      const otherStems = currentTotal - current;
      const maxAllowed = Math.max(0, 12 - otherStems);
      const next = Math.max(0, Math.min(maxAllowed, num));
      return { ...prev, [id]: next };
    });
  };

  const applyMood = (mood) => {
    commitFlowerChange(() => {
      switch (mood) {
        case 'romantic':
          setWrappingId('blush_pink');
          setRibbonId('burgundy_velvet');
          setArrangementStyle('round');
          return { rose: 4, peony: 3, ranunculus: 2, babys_breath: 1 };
        case 'sunny':
          setWrappingId('butter_yellow');
          setRibbonId('gold_metallic');
          setArrangementStyle('loose_garden');
          return { sunflower: 3, daisy: 4, chrysanthemum: 3 };
        case 'pastel':
          setWrappingId('lavender');
          setRibbonId('satin_blush');
          setArrangementStyle('compact');
          return { tulip: 3, hydrangea: 2, orchid: 2, lavender: 2 };
        case 'wild_garden':
        default:
          setWrappingId('classic_kraft');
          setRibbonId('rustic_twine');
          setArrangementStyle('loose_garden');
          return { daisy: 3, lily: 2, gerbera: 2, lavender: 2, babys_breath: 1 };
      }
    });
    setSeed((s) => s + 11);
  };

  const handleSurpriseMe = () => {
    const shuffled = [...FLOWERS_CONFIG].sort(() => 0.5 - Math.random());
    const picked = shuffled.slice(0, 4);
    const newCounts = {
      [picked[0].id]: 3,
      [picked[1].id]: 3,
      [picked[2].id]: 2,
      [picked[3].id]: 2,
    };
    commitFlowerChange(() => newCounts);
    setSeed(Math.floor(Math.random() * 1000) + 1);
  };

  const handleReset = () => {
    commitFlowerChange(() => ({}));
    setSavedGift(null);
    setSaveError(null);
  };

  const handleNextStep = () => {
    if (currentStep === 1 && totalStems < 1) {
      setShakePrompt(true);
      setTimeout(() => setShakePrompt(false), 600);
      return;
    }
    setCurrentStep((s) => Math.min(STEPS.length, s + 1));
  };

  const handleSaveAndGenerate = async () => {
    if (totalStems < 1) {
      setCurrentStep(1);
      setShakePrompt(true);
      return;
    }
    setIsSaving(true);
    setSaveError(null);

    const configuration = {
      flowers: flowersArray,
      totalFlowers: totalStems,
      foliageId,
      arrangementStyle,
      bouquetSize,
      wrappingId,
      ribbonId,
      seed,
      note: {
        text: noteText,
        font: noteFont,
        cardStyle: noteCardStyle,
      },
      recipientName,
      senderName,
      occasion,
      totalPrice: pricing.total,
    };

    try {
      const result = editGiftId && currentUser
        ? await updateGift(editGiftId, {
            recipient_name: recipientName || 'Someone Special',
            sender_name: senderName || '',
            occasion,
            reveal_at: revealAt ? new Date(revealAt).toISOString() : null,
            ...(passcode ? { passcode } : {}),
            configuration,
          })
        : await createGift({
            giftType: 'bouquet',
            recipientName,
            senderName,
            occasion,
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
        setSaveError(result?.error || 'Could not save this bouquet. Please try again.');
      }
    } catch (err) {
      setSaveError(err.message || 'Unexpected error saving bouquet.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="petal-studio-page" style={{ minHeight: '100vh', background: '#FAF7F0', paddingBottom: '80px' }}>
      <StudioHeaderBar
        studioName="Petal Studio"
        subtitle="Botanical Bouquet Atelier"
        title="Arrange Your Blooms"
        steps={STEPS}
        currentStep={currentStep}
        onSelectStep={setCurrentStep}
        canJumpToStep={(id) => id === 1 || totalStems >= 1}
        pricing={pricing}
      />

      <div className="atelier-studio-container">
        <div className="atelier-studio-grid">
          {/* LEFT: Live Interactive Botanical Composition */}
          <div className="atelier-preview-card">
            <LayeredBouquetScene
              flowers={flowersArray}
              foliageId={foliageId}
              wrappingId={wrappingId}
              ribbonId={ribbonId}
              arrangementStyle={arrangementStyle}
              bouquetSize={bouquetSize}
              seed={seed}
              note={{ text: noteText, font: noteFont, cardStyle: noteCardStyle }}
              scale={1}
            />

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '18px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={() => setSeed((s) => s + 17)}
                title="Shuffle stem placement"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#FAF5EE',
                  border: '1px solid #DFD4C6',
                  color: '#561D2B',
                  padding: '8px 14px',
                  borderRadius: '9999px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  minHeight: '38px',
                }}
              >
                <Shuffle size={14} />
                <span>Rearrange</span>
              </button>

              <button
                type="button"
                onClick={handleSurpriseMe}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#FDF5F6',
                  border: '1px solid #D48C9A',
                  color: '#B8596E',
                  padding: '8px 14px',
                  borderRadius: '9999px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  minHeight: '38px',
                }}
              >
                <Sparkles size={14} />
                <span>Curated Mix</span>
              </button>

              <button
                type="button"
                onClick={handleUndo}
                disabled={history.length === 0}
                title="Undo"
                aria-label="Undo last flower change"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: '#FFFFFF',
                  border: '1px solid #DFD4C6',
                  color: history.length === 0 ? '#CCC2B6' : '#561D2B',
                  cursor: history.length === 0 ? 'not-allowed' : 'pointer',
                }}
              >
                <Undo2 size={14} />
              </button>

              <button
                type="button"
                onClick={handleRedo}
                disabled={redoStack.length === 0}
                title="Redo"
                aria-label="Redo flower change"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: '#FFFFFF',
                  border: '1px solid #DFD4C6',
                  color: redoStack.length === 0 ? '#CCC2B6' : '#561D2B',
                  cursor: redoStack.length === 0 ? 'not-allowed' : 'pointer',
                }}
              >
                <Redo2 size={14} />
              </button>

              <button
                type="button"
                onClick={handleReset}
                title="Clear all stems"
                aria-label="Reset stems"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: '#FFFFFF',
                  border: '1px solid #DFD4C6',
                  color: '#8E8384',
                  cursor: 'pointer',
                }}
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          {/* RIGHT: Interactive Stepper Panel */}
          <div className="atelier-controls-card">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {/* STEP 1: BOTANICAL FLOWER GALLERY */}
                {currentStep === 1 && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                      <div>
                        <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                          1. Choose Your Blooms
                        </h2>
                        <p style={{ fontSize: '0.86rem', color: '#655A5B', marginTop: '2px' }}>
                          Select between 1 and <strong>12 stems</strong> from our hand-illustrated botanical collection.
                        </p>
                      </div>

                      <div
                        className={shakePrompt ? 'shake-animation' : ''}
                        aria-live="polite"
                        style={{
                          background: totalStems >= 12 ? '#ECF2EC' : totalStems > 0 ? '#FAF5EE' : '#FDF5F6',
                          border: totalStems >= 12 ? '1px solid #8FA890' : totalStems > 0 ? '1px solid #DFD5C6' : '1px solid #D48C9A',
                          padding: '7px 14px',
                          borderRadius: '9999px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: totalStems >= 12 ? '#355338' : totalStems > 0 ? '#561D2B' : '#B8596E',
                          fontWeight: 700,
                          fontSize: '0.84rem',
                        }}
                      >
                        <Flower2 size={15} />
                        <span>{totalStems} / 12 stems</span>
                      </div>
                    </div>

                    {/* Mood Fills */}
                    <div style={{ marginTop: '14px', display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.75rem', color: '#655A5B', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        Palette Moods:
                      </span>
                      {[
                        { id: 'romantic', label: 'Romantic Rose' },
                        { id: 'sunny', label: 'Sunny Meadow' },
                        { id: 'pastel', label: 'Pastel Lilac' },
                        { id: 'wild_garden', label: 'Wild Cottage' },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => applyMood(m.id)}
                          style={{
                            background: '#FAF7F0',
                            border: '1px solid #DFD5C6',
                            padding: '5px 12px',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            color: '#561D2B',
                            cursor: 'pointer',
                            minHeight: '32px',
                          }}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>

                    {/* Selected summary chips (click to decrement like DigiBouquet) */}
                    {flowersArray.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '14px' }}>
                        {flowersArray.map((item) => {
                          const cfg = FLOWERS_CONFIG.find((f) => f.id === item.id);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => updateFlowerQty(item.id, -1)}
                              title="Tap to remove one stem"
                              style={{
                                background: '#FFFFFF',
                                border: '1px solid #561D2B',
                                color: '#561D2B',
                                borderRadius: '9999px',
                                padding: '3px 11px',
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: '0.04em',
                                cursor: 'pointer',
                              }}
                            >
                              {cfg?.name} ×{item.qty}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Botanical Flower Gallery Cards */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(215px, 1fr))', gap: '12px', marginTop: '18px' }}>
                      {FLOWERS_CONFIG.map((flower) => {
                        const count = flowerCounts[flower.id] || 0;
                        const isMaxReached = totalStems >= 12;
                        const activeVarId = flowerVariants[flower.id];
                        const activeVar = flower.colorVariants?.find((v) => v.id === activeVarId);

                        return (
                          <div
                            key={flower.id}
                            data-testid={`flower-card-${flower.id}`}
                            style={{
                              background: count > 0 ? '#FAF4EB' : '#FFFFFF',
                              border: count > 0 ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                              borderRadius: '14px',
                              padding: '12px',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              gap: '10px',
                              transition: 'border-color 0.2s ease, background 0.2s ease',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <div
                                onClick={() => !isMaxReached && updateFlowerQty(flower.id, 1)}
                                style={{
                                  width: '56px',
                                  height: '56px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  cursor: isMaxReached ? 'default' : 'pointer',
                                  flexShrink: 0,
                                }}
                              >
                                <FlowerVector
                                  id={flower.id}
                                  color={activeVar?.color || flower.color}
                                  washColor={activeVar?.wash || flower.washColor}
                                  scale={0.68}
                                  withStem={false}
                                />
                              </div>
                              <div style={{ minWidth: 0 }}>
                                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '6px' }}>
                                  <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1rem', color: '#241C1B', fontWeight: 400, margin: 0 }}>
                                    {flower.name}
                                  </h3>
                                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#8A5260', whiteSpace: 'nowrap' }}>
                                    {formatPrice(flower.price)}
                                  </span>
                                </div>
                                <p style={{ fontSize: '0.71rem', color: '#756A69', lineHeight: 1.3, marginTop: '2px' }}>
                                  {flower.meaning}
                                </p>

                                {/* Natural colour variation swatches */}
                                {flower.colorVariants && flower.colorVariants.length > 1 && (
                                  <div style={{ display: 'flex', gap: '5px', marginTop: '6px' }}>
                                    {flower.colorVariants.map((variant) => {
                                      const selected = (activeVarId || flower.colorVariants[0].id) === variant.id;
                                      return (
                                        <button
                                          key={variant.id}
                                          type="button"
                                          title={variant.label}
                                          aria-label={`${flower.name} ${variant.label}`}
                                          onClick={() =>
                                            setFlowerVariants((prev) => ({ ...prev, [flower.id]: variant.id }))
                                          }
                                          style={{
                                            width: '15px',
                                            height: '15px',
                                            borderRadius: '50%',
                                            background: variant.color,
                                            border: selected ? '2px solid #241C1B' : '1px solid rgba(0,0,0,0.2)',
                                            padding: 0,
                                            cursor: 'pointer',
                                          }}
                                        />
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <span style={{ fontSize: '0.74rem', fontWeight: 600, color: count > 0 ? '#561D2B' : '#8E8384' }}>
                                {count > 0 ? `${count} in bouquet` : 'Add stem'}
                              </span>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <button
                                  type="button"
                                  aria-label={`Remove ${flower.name}`}
                                  onClick={() => updateFlowerQty(flower.id, -1)}
                                  disabled={count === 0}
                                  style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    border: '1px solid #D6C8B8',
                                    background: '#FFFFFF',
                                    color: count === 0 ? '#C9BEB2' : '#241C1B',
                                    cursor: count === 0 ? 'not-allowed' : 'pointer',
                                    fontWeight: 700,
                                  }}
                                >
                                  -
                                </button>
                                <input
                                  type="number"
                                  aria-label={`${flower.name} quantity`}
                                  min={0}
                                  max={12}
                                  value={count}
                                  onChange={(e) => setFlowerExact(flower.id, e.target.value)}
                                  style={{
                                    width: '38px',
                                    textAlign: 'center',
                                    padding: '4px 0',
                                    borderRadius: '6px',
                                    border: '1px solid #D6C8B8',
                                    fontSize: '0.84rem',
                                    fontWeight: 700,
                                  }}
                                />
                                <button
                                  type="button"
                                  aria-label={`Add ${flower.name}`}
                                  onClick={() => updateFlowerQty(flower.id, 1)}
                                  disabled={isMaxReached}
                                  title={isMaxReached ? 'Maximum 12 stems reached' : `Add ${flower.name}`}
                                  style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    border: isMaxReached ? '1px solid #DFD5C6' : '1px solid #561D2B',
                                    background: isMaxReached ? '#EADFCC' : '#561D2B',
                                    color: isMaxReached ? '#888888' : '#FAF7F0',
                                    cursor: isMaxReached ? 'not-allowed' : 'pointer',
                                    fontWeight: 700,
                                  }}
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {totalStems === 0 && (
                      <div style={{ marginTop: '14px', color: '#B8596E', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <AlertCircle size={15} />
                        <span>Add at least 1 bloom to continue to Foliage & Composition.</span>
                      </div>
                    )}
                    {totalStems >= 12 && (
                      <div style={{ marginTop: '14px', color: '#355338', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Check size={15} />
                        <span>Maximum 12 stems reached — proceed to style your foliage and wrapping.</span>
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 2: FOLIAGE & ARRANGEMENT COMPOSITION */}
                {currentStep === 2 && (
                  <div>
                    <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                      2. Foliage, Silhouette & Scale
                    </h2>
                    <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                      Frame your flowers with botanical greenery and pick your bouquet silhouette.
                    </p>

                    {/* Arrangement Silhouette */}
                    <div style={{ marginBottom: '20px' }}>
                      <label style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#655A5B', display: 'block', marginBottom: '8px' }}>
                        Bouquet Composition
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))', gap: '10px' }}>
                        {BOUQUET_STYLES_CONFIG.map((st) => (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => setArrangementStyle(st.id)}
                            style={{
                              textAlign: 'left',
                              background: arrangementStyle === st.id ? '#FAF4EB' : '#FFFFFF',
                              border: arrangementStyle === st.id ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                              borderRadius: '12px',
                              padding: '12px',
                              cursor: 'pointer',
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.86rem', color: '#241C1B' }}>
                              <span>{st.name}</span>
                              <span>{st.price ? `+${formatPrice(st.price)}` : 'Included'}</span>
                            </div>
                            <div style={{ fontSize: '0.73rem', color: '#655A5B', marginTop: '4px' }}>{st.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Bouquet Scale */}
                    <div style={{ marginBottom: '20px' }}>
                      <label style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#655A5B', display: 'block', marginBottom: '8px' }}>
                        Bloom Proportions
                      </label>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {[
                          { label: 'Petite', val: 0.88 },
                          { label: 'Classic', val: 1 },
                          { label: 'Generous', val: 1.1 },
                        ].map((sz) => (
                          <button
                            key={sz.label}
                            type="button"
                            onClick={() => setBouquetSize(sz.val)}
                            style={{
                              flex: 1,
                              padding: '9px 12px',
                              borderRadius: '10px',
                              border: bouquetSize === sz.val ? '1.5px solid #561D2B' : '1px solid #DFD5C6',
                              background: bouquetSize === sz.val ? '#FAF4EB' : '#FFFFFF',
                              fontWeight: 600,
                              fontSize: '0.84rem',
                              color: '#241C1B',
                              cursor: 'pointer',
                              minHeight: '42px',
                            }}
                          >
                            {sz.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Foliage Grid with Vector Thumbnails */}
                    <label style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#655A5B', display: 'block', marginBottom: '8px' }}>
                      Botanical Greenery (12 Varieties)
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))', gap: '10px' }}>
                      {FOLIAGE_CONFIG.map((fol) => (
                        <button
                          key={fol.id}
                          type="button"
                          onClick={() => setFoliageId(fol.id)}
                          style={{
                            textAlign: 'left',
                            background: foliageId === fol.id ? '#FAF4EB' : '#FFFFFF',
                            border: foliageId === fol.id ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                            borderRadius: '12px',
                            padding: '10px 12px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                          }}
                        >
                          <div style={{ width: '36px', height: '48px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <FoliageVector id={fol.id} color={fol.color} scale={0.32} />
                          </div>
                          <div>
                            <div style={{ fontFamily: 'DM Serif Display, serif', fontSize: '0.95rem', color: '#241C1B' }}>
                              {fol.name}
                            </div>
                            <div style={{ fontSize: '0.7rem', color: '#655A5B', marginTop: '2px' }}>{fol.vibe}</div>
                            <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#3E5740', marginTop: '2px' }}>
                              +{formatPrice(fol.price)}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 3: WRAPPING */}
                {currentStep === 3 && (
                  <div>
                    <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                      3. Select Atelier Wrapping
                    </h2>
                    <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                      Every wrap updates both the backing fan and front folded cone in real time.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(195px, 1fr))', gap: '12px' }}>
                      {WRAPPING_CONFIG.map((wrap) => (
                        <button
                          key={wrap.id}
                          type="button"
                          onClick={() => setWrappingId(wrap.id)}
                          style={{
                            textAlign: 'left',
                            background: wrappingId === wrap.id ? '#FAF4EB' : '#FFFFFF',
                            border: wrappingId === wrap.id ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                            borderRadius: '12px',
                            padding: '12px',
                            cursor: 'pointer',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <div
                                style={{
                                  width: '28px',
                                  height: '28px',
                                  borderRadius: '8px',
                                  background: `linear-gradient(135deg, ${wrap.frontColor} 55%, ${wrap.backColor} 55%)`,
                                  border: `1.5px solid ${wrap.edgeColor}`,
                                  flexShrink: 0,
                                }}
                              />
                              <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1rem', color: '#241C1B' }}>
                                {wrap.name}
                              </span>
                            </div>
                            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#8A5260' }}>
                              {formatPrice(wrap.price)}
                            </span>
                          </div>
                          <p style={{ fontSize: '0.72rem', color: '#655A5B', marginTop: '6px' }}>{wrap.vibe}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 4: RIBBON */}
                {currentStep === 4 && (
                  <div>
                    <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                      4. Hand-Tied Ribbon & Bow
                    </h2>
                    <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                      Finish the waist of your bouquet with silk ribbon, velvet, or rustic twine.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(195px, 1fr))', gap: '12px' }}>
                      {RIBBONS_CONFIG.map((rib) => (
                        <button
                          key={rib.id}
                          type="button"
                          onClick={() => setRibbonId(rib.id)}
                          style={{
                            textAlign: 'left',
                            background: ribbonId === rib.id ? '#FAF4EB' : '#FFFFFF',
                            border: ribbonId === rib.id ? '1.5px solid #561D2B' : '1px solid #E8DFD5',
                            borderRadius: '12px',
                            padding: '14px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '10px',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div
                              style={{
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                background: rib.color,
                                border: `1.5px solid ${rib.dark}`,
                              }}
                            />
                            <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1rem', color: '#241C1B' }}>
                              {rib.name}
                            </span>
                          </div>
                          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#8A5260' }}>
                            {formatPrice(rib.price)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 5: SWEET NOTE */}
                {currentStep === 5 && (
                  <div>
                    <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                      5. Write Your Note Card
                    </h2>
                    <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '16px' }}>
                      Personalise the tucked card your recipient will read after blooming the bouquet.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', marginBottom: '14px' }}>
                      <div>
                        <label style={{ fontSize: '0.78rem', fontWeight: 600, color: '#241C1B' }}>Recipient Name</label>
                        <input
                          type="text"
                          placeholder="e.g. Maya"
                          value={recipientName}
                          onChange={(e) => setRecipientName(e.target.value)}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #DFD5C6', marginTop: '4px', minHeight: '42px' }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: '0.78rem', fontWeight: 600, color: '#241C1B' }}>Sender Name</label>
                        <input
                          type="text"
                          placeholder="e.g. Aarav"
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #DFD5C6', marginTop: '4px', minHeight: '42px' }}
                        />
                      </div>
                    </div>

                    <div style={{ marginBottom: '14px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label style={{ fontSize: '0.78rem', fontWeight: 600, color: '#241C1B' }}>Message</label>
                        <span style={{ fontSize: '0.74rem', color: '#8E8384' }}>{noteText.length} / 500</span>
                      </div>
                      <textarea
                        rows={4}
                        maxLength={500}
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '12px',
                          borderRadius: '10px',
                          border: '1px solid #DFD5C6',
                          marginTop: '4px',
                          fontFamily: noteFont,
                          fontSize: '1.12rem',
                          lineHeight: 1.5,
                        }}
                      />
                    </div>

                    {/* Note Card Paper Style */}
                    <div style={{ marginBottom: '14px' }}>
                      <label style={{ fontSize: '0.78rem', fontWeight: 600, color: '#241C1B', display: 'block', marginBottom: '6px' }}>
                        Card Paper
                      </label>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '8px' }}>
                        {NOTE_CARDS_CONFIG.map((card) => (
                          <button
                            key={card.id}
                            type="button"
                            onClick={() => setNoteCardStyle(card.id)}
                            style={{
                              padding: '8px 10px',
                              borderRadius: '8px',
                              background: card.bg,
                              color: card.text,
                              border: noteCardStyle === card.id ? '2px solid #561D2B' : `1px solid ${card.border}`,
                              fontSize: '0.76rem',
                              fontWeight: 600,
                              cursor: 'pointer',
                            }}
                          >
                            {card.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Typography */}
                    <div style={{ marginBottom: '14px' }}>
                      <label style={{ fontSize: '0.78rem', fontWeight: 600, color: '#241C1B', display: 'block', marginBottom: '6px' }}>
                        Typography
                      </label>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {[
                          { label: 'Handwritten', val: 'Caveat, cursive' },
                          { label: 'Calligraphy', val: 'Dancing Script, cursive' },
                          { label: 'Editorial Sans', val: 'DM Sans, sans-serif' },
                        ].map((f) => (
                          <button
                            key={f.val}
                            type="button"
                            onClick={() => setNoteFont(f.val)}
                            style={{
                              flex: 1,
                              minWidth: '105px',
                              padding: '8px 10px',
                              borderRadius: '8px',
                              border: noteFont === f.val ? '1.5px solid #561D2B' : '1px solid #DFD5C6',
                              background: noteFont === f.val ? '#FAF4EB' : '#FFFFFF',
                              fontFamily: f.val,
                              fontSize: '0.96rem',
                              cursor: 'pointer',
                              minHeight: '40px',
                            }}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Occasion Prompts */}
                    <div>
                      <span style={{ fontSize: '0.75rem', color: '#655A5B', fontWeight: 600 }}>Sentiment Starters:</span>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '6px' }}>
                        {OCCASIONS_CONFIG.slice(0, 6).map((occ) => (
                          <button
                            key={occ.id}
                            type="button"
                            onClick={() => {
                              setOccasion(occ.name);
                              setNoteText(occ.defaultNote);
                            }}
                            style={{
                              background: '#FAF5EE',
                              border: '1px solid #E8DFD5',
                              padding: '5px 11px',
                              borderRadius: '9999px',
                              fontSize: '0.74rem',
                              color: '#561D2B',
                              cursor: 'pointer',
                            }}
                          >
                            {occ.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 6: PREVIEW & SHARE */}
                {currentStep === 6 && (
                  <div>
                    <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.55rem', color: '#561D2B', fontWeight: 400 }}>
                      6. Final Preview & Gift Link
                    </h2>
                    <p style={{ fontSize: '0.86rem', color: '#655A5B', marginBottom: '18px' }}>
                      Review your botanical arrangement and generate a persistent link for your recipient.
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
                      saveButtonLabel="Save & Generate Bouquet Link"
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <StudioStepFooter
              currentStep={currentStep}
              totalSteps={STEPS.length}
              nextStepName={STEPS[currentStep]?.name}
              onPrev={() => setCurrentStep((s) => Math.max(1, s - 1))}
              onNext={handleNextStep}
              disableNext={currentStep === 1 && totalStems < 1}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
