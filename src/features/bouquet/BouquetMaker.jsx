import React, { useState, useEffect } from 'react';
import { FLOWERS_CONFIG } from '../../config/flowers.config';
import { FOLIAGE_CONFIG } from '../../config/foliage.config';
import { WRAPPING_CONFIG, RIBBONS_CONFIG } from '../../config/wrapping.config';
import { NOTE_CARDS_CONFIG } from '../../config/letterPapers.config';
import { OCCASIONS_CONFIG } from '../../config/occasions.config';
import { LayeredBouquetScene } from '../../components/studio/LayeredBouquetScene';
import { FlowerVector } from '../../components/studio/floralAssets';
import { createGift, saveDraft, getDraft } from '../../lib/giftsApi';
import { useNavigate } from '../../lib/router';
import {
  Sparkles,
  Shuffle,
  Undo2,
  Redo2,
  ArrowRight,
  ArrowLeft,
  Check,
  Heart,
  Share2,
  Copy,
  Calendar,
  Lock,
  RotateCcw,
  AlertCircle
} from 'lucide-react';
import { QrCodeSvg } from '../../lib/qrCode';

const STEPS = [
  { id: 1, name: 'Blooms' },
  { id: 2, name: 'Foliage' },
  { id: 3, name: 'Wrapping' },
  { id: 4, name: 'Ribbon' },
  { id: 5, name: 'Sweet Note' },
  { id: 6, name: 'Preview & Share' },
];

export const BouquetMaker = ({ currentUser, onRequireAuth }) => {
  const navigate = useNavigate();

  // Builder State
  const [currentStep, setCurrentStep] = useState(1);
  const [flowerCounts, setFlowerCounts] = useState(() => {
    // Check if there is a saved draft
    const draft = getDraft();
    if (draft?.giftType === 'bouquet' && draft.configuration?.flowers) {
      const map = {};
      let total = 0;
      draft.configuration.flowers.forEach(f => {
        if (total + f.qty <= 12) {
          map[f.id] = f.qty;
          total += f.qty;
        } else {
          map[f.id] = Math.max(0, 12 - total);
          total = 12;
        }
      });
      return map;
    }
    // Default starter: 6 stems (3 roses, 3 peonies) - elegant & within 12 max
    return { rose: 3, peony: 3 };
  });

  const [foliageId, setFoliageId] = useState('eucalyptus');
  const [wrappingId, setWrappingId] = useState('classic_kraft');
  const [ribbonId, setRibbonId] = useState('satin_blush');
  const [seed, setSeed] = useState(42);

  // Note Card State
  const [noteText, setNoteText] = useState('Wishing you a day as breathtakingly wonderful as you are.');
  const [recipientName, setRecipientName] = useState('');
  const [senderName, setSenderName] = useState('');
  const [noteCardStyle, setNoteCardStyle] = useState('pressed_paper');
  const [noteFont, setNoteFont] = useState('Caveat, cursive');
  const [occasion, setOccasion] = useState('Birthday');

  // Share & Save State
  const [isSaving, setIsSaving] = useState(false);
  const [savedGift, setSavedGift] = useState(null);
  const [passcode, setPasscode] = useState('');
  const [revealAt, setRevealAt] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [shakePrompt, setShakePrompt] = useState(false);

  // History for Undo/Redo
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // Compute Total Flowers
  const totalStems = Object.values(flowerCounts).reduce((sum, count) => sum + (count || 0), 0);

  // Auto-save draft on changes
  useEffect(() => {
    const flowersArray = Object.entries(flowerCounts)
      .filter(([_, qty]) => qty > 0)
      .map(([id, qty]) => ({ id, qty }));

    saveDraft('bouquet', {
      flowers: flowersArray,
      totalFlowers: totalStems,
      foliageId,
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
    });
  }, [flowerCounts, foliageId, wrappingId, ribbonId, seed, noteText, noteFont, noteCardStyle, recipientName, senderName, occasion, totalStems]);

  // Stem management handlers (Maximum 12 stems total, minimum 1 to proceed)
  const updateFlowerQty = (id, delta) => {
    setFlowerCounts(prev => {
      const current = prev[id] || 0;
      if (delta > 0 && totalStems >= 12) {
        return prev; // Bouquet already full
      }
      const allowedAdd = Math.max(0, 12 - totalStems);
      const effectiveDelta = delta > 0 ? Math.min(delta, allowedAdd) : delta;
      const next = Math.max(0, current + effectiveDelta);
      return { ...prev, [id]: next };
    });
  };

  const setFlowerExact = (id, val) => {
    const num = parseInt(val, 10);
    setFlowerCounts(prev => {
      const current = prev[id] || 0;
      if (isNaN(num)) return { ...prev, [id]: 0 };
      const currentOtherStems = totalStems - current;
      const maxAllowed = Math.max(0, 12 - currentOtherStems);
      const next = Math.max(0, Math.min(maxAllowed, num));
      return { ...prev, [id]: next };
    });
  };

  // Color Mood Presets (all calibrated to <= 12 stems)
  const applyMood = (mood) => {
    switch (mood) {
      case 'romantic':
        setFlowerCounts({ rose: 5, peony: 4, carnation: 2 });
        setWrappingId('blush_pink');
        setRibbonId('burgundy_velvet');
        break;
      case 'sunny':
        setFlowerCounts({ sunflower: 4, daisy: 4, chrysanthemum: 2 });
        setWrappingId('butter_yellow');
        setRibbonId('gold_metallic');
        break;
      case 'pastel':
        setFlowerCounts({ tulip: 3, hydrangea: 3, lavender: 2, babys_breath: 2 });
        setWrappingId('lavender');
        setRibbonId('satin_blush');
        break;
      case 'wild_garden':
      default:
        setFlowerCounts({ daisy: 3, lily: 3, lavender: 2, babys_breath: 2 });
        setWrappingId('classic_kraft');
        setRibbonId('rustic_twine');
        break;
    }
    setSeed(s => s + 7);
  };

  const handleSurpriseMe = () => {
    // Pick 3 random flowers totaling 8 to 10 stems
    const shuffled = [...FLOWERS_CONFIG].sort(() => 0.5 - Math.random());
    const picked = shuffled.slice(0, 3);
    const newCounts = {};
    picked.forEach((f, i) => {
      newCounts[f.id] = i === 0 ? 4 : i === 1 ? 3 : 2;
    });
    setFlowerCounts(newCounts);
    setSeed(Math.floor(Math.random() * 1000));
  };

  const handleNextStep = () => {
    if (currentStep === 1 && totalStems < 1) {
      setShakePrompt(true);
      setTimeout(() => setShakePrompt(false), 800);
      return;
    }
    setCurrentStep(s => Math.min(STEPS.length, s + 1));
  };

  const handlePrevStep = () => {
    setCurrentStep(s => Math.max(1, s - 1));
  };

  // Format array for bouquet scene
  const flowersArray = Object.entries(flowerCounts)
    .filter(([_, qty]) => qty > 0)
    .map(([id, qty]) => ({ id, qty }));

  // Generate & Save Gift Link
  const handleSaveAndGenerate = async () => {
    setIsSaving(true);
    try {
      const result = await createGift({
        giftType: 'bouquet',
        recipientName,
        senderName,
        occasion,
        isPublic: true,
        revealAt: revealAt ? new Date(revealAt).toISOString() : null,
        passcode: passcode || null,
        configuration: {
          flowers: flowersArray,
          totalFlowers: totalStems,
          foliageId,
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
        },
      });

      if (result?.success) {
        setSavedGift(result.gift);
      }
    } catch (err) {
      console.error('Failed to create gift:', err);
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
    <div className="petal-studio-page" style={{ minHeight: '100vh', background: '#FAF7F2', paddingBottom: '80px' }}>
      {/* Studio Header & Stepper */}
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
                Petal Studio
              </span>
              <span style={{ color: '#D48C9A' }}>•</span>
              <span style={{ fontSize: '0.8rem', color: '#6B6162' }}>Bespoke Digital Bouquet Maker</span>
            </div>
            <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.4rem', color: '#561D2B' }}>
              Arrange Your Blooms
            </h2>
          </div>

          {/* Stepper Pill */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#FAF5EE', padding: '6px 14px', borderRadius: '50px' }}>
            {STEPS.map((step) => {
              const isPast = currentStep > step.id;
              const isCurrent = currentStep === step.id;
              return (
                <div
                  key={step.id}
                  onClick={() => {
                    if (step.id === 1 || totalStems >= 1) setCurrentStep(step.id);
                  }}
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
                  {step.id < STEPS.length && <span style={{ color: '#D6C8B8', margin: '0 2px' }}>›</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Studio Body: Side-by-Side on Desktop, Stacked on Mobile */}
      <div style={{ maxWidth: '1280px', margin: '32px auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '40px', alignItems: 'start' }}>
          
          {/* LEFT COLUMN: Sticky Live Scene Preview */}
          <div
            className="studio-preview-col"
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
            {/* Live Bouquet Scene */}
            <LayeredBouquetScene
              flowers={flowersArray}
              foliageId={foliageId}
              wrappingId={wrappingId}
              ribbonId={ribbonId}
              seed={seed}
              note={{ text: noteText, font: noteFont }}
              scale={1}
            />

            {/* Quick Action Toolbar underneath preview */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '24px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={() => setSeed(s => s + 17)}
                className="studio-pill-btn"
                title="Shuffle floral stem arrangement angles"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#FAF5EE',
                  border: '1px solid #DFD4C6',
                  color: '#561D2B',
                  padding: '8px 16px',
                  borderRadius: '30px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <Shuffle size={14} />
                <span>Shuffle Placement</span>
              </button>

              <button
                type="button"
                onClick={handleSurpriseMe}
                className="studio-pill-btn"
                title="Pick a fresh harmonious mix"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#FDF5F6',
                  border: '1px solid #D48C9A',
                  color: '#B8596E',
                  padding: '8px 16px',
                  borderRadius: '30px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <Sparkles size={14} />
                <span>Surprise Me</span>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Step Controls */}
          <div
            className="studio-controls-col"
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              border: '1px solid rgba(184,89,110,0.14)',
              padding: '32px',
              boxShadow: '0 12px 35px rgba(86,29,43,0.06)',
            }}
          >
            {/* STEP 1: CHOOSE FLOWERS */}
            {currentStep === 1 && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                  <div>
                    <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                      1. Choose Your Blooms
                    </h3>
                    <p style={{ fontSize: '0.88rem', color: '#6B6162' }}>
                      Select freely up to <strong>12 stems</strong> total (repeats warmly encouraged).
                    </p>
                  </div>

                  {/* Stem Counter Progress Pill */}
                  <div
                    className={shakePrompt ? 'shake-animation' : ''}
                    style={{
                      background: totalStems >= 12 ? '#EBF1EA' : totalStems > 0 ? '#FAF5EE' : '#FDF5F6',
                      border: totalStems >= 12 ? '1px solid #96A896' : totalStems > 0 ? '1px solid #DFD5C6' : '1px solid #D48C9A',
                      padding: '8px 16px',
                      borderRadius: '50px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      color: totalStems >= 12 ? '#4A5B4C' : totalStems > 0 ? '#561D2B' : '#B8596E',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                    }}
                  >
                    <span>{totalStems} / 12 stems</span>
                    {totalStems >= 12 ? (
                      <span title="Bouquet is full at 12 stems">✨</span>
                    ) : totalStems > 0 ? (
                      <Check size={16} />
                    ) : (
                      <AlertCircle size={16} />
                    )}
                  </div>
                </div>

                {/* Colour Mood Presets */}
                <div style={{ marginTop: '16px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.78rem', color: '#6B6162', alignSelf: 'center', fontWeight: 600 }}>
                    Mood Fills:
                  </span>
                  {[
                    { id: 'romantic', label: 'Romantic Rose' },
                    { id: 'sunny', label: 'Sunny Radiance' },
                    { id: 'pastel', label: 'Pastel Lilac' },
                    { id: 'wild_garden', label: 'Wild Cottage' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => applyMood(m.id)}
                      style={{
                        background: '#FAF7F2',
                        border: '1px solid #DFD5C6',
                        padding: '4px 12px',
                        borderRadius: '16px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: '#561D2B',
                        cursor: 'pointer',
                      }}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {/* 12 Flower Selection Cards Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '14px', marginTop: '20px' }}>
                  {FLOWERS_CONFIG.map((flower) => {
                    const count = flowerCounts[flower.id] || 0;
                    const isMaxReached = totalStems >= 12;
                    return (
                      <div
                        key={flower.id}
                        style={{
                          background: count > 0 ? '#FAF4EB' : '#FFFFFF',
                          border: count > 0 ? '1.5px solid #561D2B' : '1px solid #EADBCC',
                          borderRadius: '16px',
                          padding: '12px 14px',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          gap: '8px',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{ width: '42px', height: '52px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <FlowerVector id={flower.id} color={flower.color} scale={0.65} />
                          </div>
                          <div>
                            <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.05rem', color: '#3D271D', lineHeight: 1.2 }}>
                              {flower.name}
                            </h4>
                            <p style={{ fontSize: '0.72rem', color: '#7A6E6A', lineHeight: 1.3 }}>
                              {flower.meaning}
                            </p>
                          </div>
                        </div>

                        {/* Quantity Stepper */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '4px' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#B8596E' }}>
                            {count > 0 ? `${count} selected` : 'None'}
                          </span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <button
                              type="button"
                              onClick={() => updateFlowerQty(flower.id, -1)}
                              disabled={count === 0}
                              style={{
                                width: '28px',
                                height: '28px',
                                borderRadius: '50%',
                                border: '1px solid #D6C8B8',
                                background: '#FFFFFF',
                                color: '#333',
                                cursor: count === 0 ? 'not-allowed' : 'pointer',
                                fontWeight: 700,
                              }}
                            >
                              -
                            </button>
                            <input
                              type="number"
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
                                fontSize: '0.85rem',
                                fontWeight: 700,
                              }}
                            />
                            <button
                              type="button"
                              onClick={() => updateFlowerQty(flower.id, 1)}
                              disabled={isMaxReached}
                              title={isMaxReached ? 'Bouquet is full (maximum 12 stems)' : 'Add one stem'}
                              style={{
                                width: '28px',
                                height: '28px',
                                borderRadius: '50%',
                                border: isMaxReached ? '1px solid #DFD5C6' : '1px solid #561D2B',
                                background: isMaxReached ? '#EADFCC' : '#561D2B',
                                color: isMaxReached ? '#888888' : '#FAF7F2',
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

                {totalStems === 0 ? (
                  <div style={{ marginTop: '16px', color: '#B8596E', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <AlertCircle size={15} />
                    <span>Please add at least 1 flower stem to start your bespoke bouquet.</span>
                  </div>
                ) : totalStems >= 12 ? (
                  <div style={{ marginTop: '16px', color: '#4A5B4C', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>✨ Bouquet is delightfully full at 12 stems! Click "Next" to choose your foliage.</span>
                  </div>
                ) : null}
              </div>
            )}

            {/* STEP 2: CHOOSE FOLIAGE */}
            {currentStep === 2 && (
              <div>
                <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                  2. Select Foliage Style
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#6B6162', marginBottom: '20px' }}>
                  Greenery frames your bouquet with natural organic texture. Pick 1 of 12 foliage styles.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '14px' }}>
                  {FOLIAGE_CONFIG.map((fol) => (
                    <div
                      key={fol.id}
                      onClick={() => setFoliageId(fol.id)}
                      style={{
                        background: foliageId === fol.id ? '#FAF4EB' : '#FFFFFF',
                        border: foliageId === fol.id ? '2px solid #561D2B' : '1px solid #E8DFD5',
                        borderRadius: '16px',
                        padding: '14px',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.05rem', color: '#3D271D' }}>
                        {fol.name}
                      </h4>
                      <p style={{ fontSize: '0.75rem', color: '#6B6162', marginTop: '4px' }}>
                        {fol.vibe}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 3: CHOOSE WRAPPING */}
            {currentStep === 3 && (
              <div>
                <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                  3. Select Luxury Wrapping Paper
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#6B6162', marginBottom: '20px' }}>
                  Bespoke Parisian wrapping folded around your bouquet. Choose 1 of 12 textures.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '14px' }}>
                  {WRAPPING_CONFIG.map((wrap) => (
                    <div
                      key={wrap.id}
                      onClick={() => setWrappingId(wrap.id)}
                      style={{
                        background: wrappingId === wrap.id ? '#FAF4EB' : '#FFFFFF',
                        border: wrappingId === wrap.id ? '2px solid #561D2B' : '1px solid #E8DFD5',
                        borderRadius: '16px',
                        padding: '14px',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div
                          style={{
                            width: '28px',
                            height: '28px',
                            borderRadius: '50%',
                            background: wrap.frontColor,
                            border: '1px solid ' + wrap.edgeColor,
                          }}
                        />
                        <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.05rem', color: '#3D271D' }}>
                          {wrap.name}
                        </h4>
                      </div>
                      <p style={{ fontSize: '0.75rem', color: '#6B6162', marginTop: '6px' }}>
                        {wrap.vibe}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 4: RIBBON & EXTRAS */}
            {currentStep === 4 && (
              <div>
                <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                  4. Hand-Tied Ribbon & Bow
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#6B6162', marginBottom: '20px' }}>
                  Tie your bouquet together with artisanal ribbon and delicate bows.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '14px' }}>
                  {RIBBONS_CONFIG.map((rib) => (
                    <div
                      key={rib.id}
                      onClick={() => setRibbonId(rib.id)}
                      style={{
                        background: ribbonId === rib.id ? '#FAF4EB' : '#FFFFFF',
                        border: ribbonId === rib.id ? '2px solid #561D2B' : '1px solid #E8DFD5',
                        borderRadius: '16px',
                        padding: '14px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                      }}
                    >
                      <div
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          background: rib.color,
                          boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
                        }}
                      />
                      <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.05rem', color: '#3D271D' }}>
                        {rib.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 5: SWEET NOTE */}
            {currentStep === 5 && (
              <div>
                <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                  5. Write a Heartfelt Note
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#6B6162', marginBottom: '16px' }}>
                  Tucked safely inside the wrapping folds. Your recipient will flip and read this in their reveal.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#333' }}>Recipient Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Maya"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #DFD5C6', marginTop: '4px' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#333' }}>Sender Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Jay"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #DFD5C6', marginTop: '4px' }}
                    />
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#333' }}>Note Message</label>
                    <span style={{ fontSize: '0.75rem', color: '#9B9192' }}>{noteText.length} / 500</span>
                  </div>
                  <textarea
                    rows={4}
                    maxLength={500}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Write a sweet message..."
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '10px',
                      border: '1px solid #DFD5C6',
                      marginTop: '4px',
                      fontFamily: noteFont,
                      fontSize: '1.15rem',
                      lineHeight: '1.5',
                    }}
                  />
                </div>

                {/* Font Choices */}
                <div style={{ marginTop: '16px' }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#333', display: 'block', marginBottom: '6px' }}>
                    Font Style
                  </label>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {[
                      { label: 'Handwritten (Caveat)', val: 'Caveat, cursive' },
                      { label: 'Poetic (Dancing Script)', val: 'Dancing Script, cursive' },
                      { label: 'Minimal (DM Sans)', val: 'DM Sans, sans-serif' },
                    ].map((f) => (
                      <button
                        key={f.val}
                        type="button"
                        onClick={() => setNoteFont(f.val)}
                        style={{
                          flex: 1,
                          padding: '8px',
                          borderRadius: '8px',
                          border: noteFont === f.val ? '2px solid #561D2B' : '1px solid #DFD5C6',
                          background: noteFont === f.val ? '#FAF4EB' : '#FFFFFF',
                          fontFamily: f.val,
                          fontSize: '0.95rem',
                          cursor: 'pointer',
                        }}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Occasion Prompts */}
                <div style={{ marginTop: '16px' }}>
                  <span style={{ fontSize: '0.78rem', color: '#6B6162', fontWeight: 600 }}>Help Me Write:</span>
                  <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', padding: '6px 0' }}>
                    {OCCASIONS_CONFIG.slice(0, 6).map((occ) => (
                      <button
                        key={occ.id}
                        type="button"
                        onClick={() => {
                          setOccasion(occ.name);
                          setNoteText(occ.defaultNote);
                        }}
                        style={{
                          whiteSpace: 'nowrap',
                          background: '#FAF5EE',
                          border: '1px solid #E8DFD5',
                          padding: '4px 12px',
                          borderRadius: '16px',
                          fontSize: '0.75rem',
                          color: '#561D2B',
                          cursor: 'pointer',
                        }}
                      >
                        {occ.icon} {occ.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: FINAL PREVIEW & SHARE */}
            {currentStep === 6 && (
              <div>
                <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.6rem', color: '#561D2B' }}>
                  6. Final Preview & Generate Link
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#6B6162', marginBottom: '20px' }}>
                  Your bespoke digital bouquet is assembled and ready to send.
                </p>

                {/* Options Accordion: Passcode & Schedule */}
                <div style={{ background: '#FAF7F2', borderRadius: '16px', padding: '16px', marginBottom: '20px', border: '1px solid #EADBCC' }}>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#561D2B', marginBottom: '10px' }}>
                    Optional Gifting Settings
                  </h4>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6B6162', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Lock size={12} /> Secret Passcode / PIN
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
                        <Calendar size={12} /> Schedule Reveal Date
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

                {/* If already generated, show share screen */}
                {savedGift ? (
                  <div style={{ background: '#FAF5EE', borderRadius: '16px', border: '2px solid #96A896', padding: '24px', textAlign: 'center' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#96A896', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                      <Check size={24} />
                    </div>
                    <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.4rem', color: '#561D2B' }}>
                      Your Gift Link is Ready!
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: '#6B6162', marginTop: '4px' }}>
                      Anyone with this unique link can open the animated bouquet reveal with zero login required.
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

                    {/* QR Code Presentation */}
                    <div style={{ margin: '20px 0' }}>
                      <QrCodeSvg value={shareUrl} size={150} />
                      <div style={{ fontSize: '0.75rem', color: '#8A7A78', marginTop: '6px' }}>
                        Scan or print this QR on a physical card
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                      <button
                        type="button"
                        onClick={() => navigate(`/gift/${savedGift.public_slug}`)}
                        style={{
                          background: '#561D2B',
                          color: '#FAF7F2',
                          border: 'none',
                          padding: '10px 20px',
                          borderRadius: '30px',
                          fontSize: '0.88rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        Preview Recipient Experience 🌸
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('/my-creations')}
                        style={{
                          background: '#FFFFFF',
                          color: '#561D2B',
                          border: '1px solid #561D2B',
                          padding: '10px 20px',
                          borderRadius: '30px',
                          fontSize: '0.88rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        View in My Creations
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Primary Save Button */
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
                    <span>{isSaving ? 'Creating Your Gift Link...' : 'Save & Generate Gift Link'}</span>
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

              {currentStep < STEPS.length && (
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
                  <span>Next: {STEPS[currentStep]?.name}</span>
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
