import React, { useState, useRef, useEffect } from 'react';
import { LETTER_PAPERS_CONFIG, WAX_SEALS_CONFIG } from '../../config/letterPapers.config';
import { RotateCcw, Mail } from 'lucide-react';

export const SweetLetterStudio = ({
  letterData = {},
  onChange,
  className = '',
}) => {
  const {
    recipientName = '',
    senderName = '',
    title = 'A little something for you',
    body = '',
    paperId = 'cream_lined',
    font = 'Caveat, cursive',
    waxSealId = 'rose',
    signatureType = 'typed', // 'typed' or 'drawn'
    signatureSvg = '',
  } = letterData;

  const [isDrawing, setIsDrawing] = useState(false);
  const [envelopePreviewOpen, setEnvelopePreviewOpen] = useState(false);
  const canvasRef = useRef(null);
  // Kept as pen strokes, not a bitmap, so the signature adds little to the gift link's length
  const strokesRef = useRef([]);

  const activePaper = LETTER_PAPERS_CONFIG.find(p => p.id === paperId) || LETTER_PAPERS_CONFIG[0];
  const activeSeal = WAX_SEALS_CONFIG.find(s => s.id === waxSealId) || WAX_SEALS_CONFIG[0];

  const updateField = (field, value) => {
    if (onChange) {
      onChange({ ...letterData, [field]: value });
    }
  };

  // Canvas signature handling
  useEffect(() => {
    if (signatureType === 'drawn' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.strokeStyle = activePaper.textColor || '#3A281E';
    }
  }, [signatureType, activePaper]);

  // The canvas is stretched to its column, so convert screen position to canvas pixels
  const toCanvasPoint = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    return [
      Math.round(((e.clientX - rect.left) / rect.width) * canvas.width),
      Math.round(((e.clientY - rect.top) / rect.height) * canvas.height),
    ];
  };

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture?.(e.pointerId);
    const point = toCanvasPoint(e, canvas);
    const ctx = canvas.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(...point);
    strokesRef.current.push([point]);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const point = toCanvasPoint(e, canvas);
    const ctx = canvas.getContext('2d');
    ctx.lineTo(...point);
    ctx.stroke();
    const stroke = strokesRef.current[strokesRef.current.length - 1];
    const last = stroke[stroke.length - 1];
    if (Math.hypot(point[0] - last[0], point[1] - last[1]) >= 3) stroke.push(point);
  };

  const stopDrawing = () => {
    if (isDrawing && canvasRef.current) {
      setIsDrawing(false);
      const { width, height } = canvasRef.current;
      const path = strokesRef.current.map((pts) => `M${pts.map((pt) => pt.join(' ')).join('L')}`).join('');
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"><path d="${path}" fill="none" stroke="${activePaper.textColor || '#3A281E'}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      updateField('signatureSvg', `data:image/svg+xml,${encodeURIComponent(svg)}`);
    }
  };

  const clearSignature = () => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      strokesRef.current = [];
      updateField('signatureSvg', '');
    }
  };

  return (
    <div className={`sweet-letter-studio ${className}`} style={{ width: '100%' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '32px' }}>
        {/* LEFT COLUMN: Controls & Inputs */}
        <div className="letter-controls" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1px' }}>
              The Emotional Centerpiece
            </span>
            <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.8rem', color: '#561D2B', marginTop: '4px' }}>
              Write a Sweet Letter
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#6B6162' }}>
              Your recipient will open this delicate wax-sealed letter in their digital reveal experience.
            </p>
          </div>

          {/* Recipient & Sender */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#333' }}>To (Recipient)</label>
              <input
                type="text"
                placeholder="e.g. Dearest Maya"
                value={recipientName}
                onChange={(e) => updateField('recipientName', e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  border: '1px solid #DFD4C6',
                  marginTop: '4px',
                  fontFamily: 'inherit',
                  fontSize: '0.9rem',
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#333' }}>From (Sender)</label>
              <input
                type="text"
                placeholder="e.g. With love, Jay"
                value={senderName}
                onChange={(e) => updateField('senderName', e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  border: '1px solid #DFD4C6',
                  marginTop: '4px',
                  fontFamily: 'inherit',
                  fontSize: '0.9rem',
                }}
              />
            </div>
          </div>

          {/* Letter Title */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#333' }}>Letter Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => updateField('title', e.target.value)}
              placeholder="e.g. Open when you need a smile"
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '10px',
                border: '1px solid #DFD4C6',
                marginTop: '4px',
                fontFamily: 'inherit',
                fontSize: '0.9rem',
              }}
            />
          </div>

          {/* Letter Body */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#333' }}>Letter Message</label>
              <span style={{ fontSize: '0.75rem', color: body.length > 750 ? '#B0121D' : '#9B9192' }}>
                {body.length} / 800
              </span>
            </div>
            <textarea
              rows={6}
              value={body}
              maxLength={800}
              onChange={(e) => updateField('body', e.target.value)}
              placeholder="Pour your heart out... write memories, wishes, or words that mean the world to you both."
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '12px',
                border: '1px solid #DFD4C6',
                marginTop: '4px',
                fontFamily: font,
                fontSize: '1.15rem',
                lineHeight: '1.6',
                resize: 'vertical',
                backgroundColor: '#FFFDF9',
              }}
            />
          </div>

          {/* Paper Styles */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#333', display: 'block', marginBottom: '8px' }}>
              Parchment & Paper Design
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              {LETTER_PAPERS_CONFIG.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => updateField('paperId', p.id)}
                  style={{
                    padding: '8px 10px',
                    borderRadius: '10px',
                    background: p.bg,
                    border: paperId === p.id ? '2px solid #561D2B' : '1px solid ' + p.borderColor,
                    color: p.textColor,
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    boxShadow: paperId === p.id ? '0 4px 12px rgba(86,29,43,0.18)' : 'none',
                    textAlign: 'center',
                  }}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          {/* Typography Choice */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#333', display: 'block', marginBottom: '8px' }}>
              Handwriting Script
            </label>
            <div style={{ display: 'flex', gap: '10px' }}>
              {[
                { label: 'Caveat (Casual)', val: 'Caveat, cursive' },
                { label: 'Dancing Script (Poetic)', val: 'Dancing Script, cursive' },
                { label: 'DM Sans (Minimal)', val: 'DM Sans, sans-serif' },
              ].map((f) => (
                <button
                  key={f.val}
                  type="button"
                  onClick={() => updateField('font', f.val)}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: font === f.val ? '2px solid #561D2B' : '1px solid #DFD4C6',
                    background: font === f.val ? '#FAF4EB' : '#FFFFFF',
                    fontFamily: f.val,
                    fontSize: '1rem',
                    cursor: 'pointer',
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Wax Seals */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#333', display: 'block', marginBottom: '8px' }}>
              Wax Seal Stamp
            </label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {WAX_SEALS_CONFIG.map((seal) => (
                <button
                  key={seal.id}
                  type="button"
                  onClick={() => updateField('waxSealId', seal.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '6px 13px',
                    borderRadius: '20px',
                    border: waxSealId === seal.id ? '2px solid #561D2B' : '1px solid #E0D4C5',
                    background: waxSealId === seal.id ? '#FAF0F2' : '#FFFFFF',
                    cursor: 'pointer',
                    fontSize: '0.82rem',
                  }}
                >
                  <span
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: seal.color,
                      color: '#FAF7F0',
                      fontSize: '0.62rem',
                      fontFamily: 'DM Serif Display, serif',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {seal.monogram}
                  </span>
                  <span style={{ fontWeight: 500 }}>{seal.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Signature Option: Typed vs Canvas Drawn */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#333' }}>
                Handwritten Signature
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => updateField('signatureType', 'typed')}
                  style={{
                    fontSize: '0.75rem',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    border: signatureType === 'typed' ? '1px solid #561D2B' : '1px solid #E0D4C5',
                    background: signatureType === 'typed' ? '#FAF0F2' : '#FFFFFF',
                    cursor: 'pointer',
                  }}
                >
                  Typed Script
                </button>
                <button
                  type="button"
                  onClick={() => updateField('signatureType', 'drawn')}
                  style={{
                    fontSize: '0.75rem',
                    padding: '4px 8px',
                    borderRadius: '6px',
                    border: signatureType === 'drawn' ? '1px solid #561D2B' : '1px solid #E0D4C5',
                    background: signatureType === 'drawn' ? '#FAF0F2' : '#FFFFFF',
                    cursor: 'pointer',
                  }}
                >
                  Draw it
                </button>
              </div>
            </div>

            {signatureType === 'drawn' ? (
              <div style={{ position: 'relative' }}>
                <canvas
                  ref={canvasRef}
                  width={320}
                  height={80}
                  onPointerDown={startDrawing}
                  onPointerMove={draw}
                  onPointerUp={stopDrawing}
                  onPointerCancel={stopDrawing}
                  style={{
                    border: '1px dashed #B8596E',
                    borderRadius: '8px',
                    background: '#FFFFFF',
                    cursor: 'crosshair',
                    display: 'block',
                    width: '100%',
                    touchAction: 'none',
                  }}
                />
                <button
                  type="button"
                  onClick={clearSignature}
                  style={{
                    position: 'absolute',
                    top: '6px',
                    right: '6px',
                    background: 'none',
                    border: 'none',
                    color: '#9B9192',
                    cursor: 'pointer',
                    fontSize: '0.75rem',
                  }}
                >
                  <RotateCcw size={13} /> Clear
                </button>
              </div>
            ) : null}
          </div>
        </div>

        {/* RIGHT COLUMN: Realistic Letter Preview with Wax Seal and Envelope Fold */}
        <div className="letter-live-preview" style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#6B6162', textTransform: 'uppercase' }}>
              Live Letter Preview
            </span>
            <button
              type="button"
              onClick={() => setEnvelopePreviewOpen(prev => !prev)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.8rem',
                color: '#561D2B',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              <Mail size={14} />
              <span>{envelopePreviewOpen ? 'View Unfolded Letter' : 'Preview Envelope View'}</span>
            </button>
          </div>

          {!envelopePreviewOpen ? (
            /* Unfolded Parchment Sheet */
            <div
              className="parchment-sheet"
              style={{
                background: activePaper.bg,
                color: activePaper.textColor,
                padding: '36px 32px',
                borderRadius: '8px',
                border: `1px solid ${activePaper.borderColor}`,
                boxShadow: '0 16px 40px rgba(0,0,0,0.1), inset 0 0 40px rgba(0,0,0,0.02)',
                position: 'relative',
                minHeight: '380px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              {/* Header */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.25rem', color: '#561D2B' }}>
                    {title || 'A little something for you'}
                  </h4>
                  {/* Wax seal ornament in corner */}
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      background: activeSeal.color,
                      color: '#FAF5EB',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'DM Serif Display, serif',
                      fontSize: '0.9rem',
                      boxShadow: '0 4px 10px rgba(0,0,0,0.22)',
                    }}
                  >
                    {activeSeal.monogram}
                  </div>
                </div>

                <div style={{ marginTop: '14px', fontSize: '1.05rem', fontFamily: font, fontWeight: 600 }}>
                  {recipientName ? `Dearest ${recipientName},` : 'Dearest One,'}
                </div>

                {/* Message Body */}
                <div
                  style={{
                    marginTop: '12px',
                    fontFamily: font,
                    fontSize: '1.25rem',
                    lineHeight: '1.6',
                    whiteSpace: 'pre-wrap',
                    minHeight: '140px',
                  }}
                >
                  {body || 'Your heartfelt words will be written here in beautiful script...'}
                </div>
              </div>

              {/* Signature Footer */}
              <div style={{ marginTop: '24px', textAlign: 'right' }}>
                <div style={{ fontSize: '1.1rem', fontFamily: font }}>With all my love,</div>
                {signatureType === 'drawn' && signatureSvg ? (
                  <img src={signatureSvg} alt="Drawn signature" style={{ height: '40px', display: 'inline-block', marginTop: '4px' }} />
                ) : (
                  <div style={{ fontSize: '1.5rem', fontFamily: 'Dancing Script, cursive', color: '#561D2B', marginTop: '2px' }}>
                    {senderName || 'Forever yours'}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Folded Wax-Sealed Envelope Preview */
            <div
              style={{
                width: '100%',
                height: '300px',
                background: '#FAF0E6',
                borderRadius: '12px',
                border: '1px solid #DFD2C4',
                boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              {/* Envelope flap folds */}
              <svg viewBox="0 0 340 220" width="100%" height="100%">
                <path d="M 0 0 L 170 120 L 340 0 L 340 220 L 0 220 Z" fill="#F4E6D8" />
                <path d="M 0 0 L 170 120 L 340 0 Z" fill="#EADBCC" stroke="#DFCFBE" strokeWidth="1" />
              </svg>

              {/* Central Wax Seal */}
              <div
                style={{
                  position: 'absolute',
                  top: '46%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: activeSeal.color,
                  boxShadow: '0 6px 18px rgba(0,0,0,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FAF5EB',
                  fontFamily: 'DM Serif Display, serif',
                  fontSize: '1.15rem',
                  border: '2px solid rgba(255,255,255,0.25)',
                }}
              >
                {activeSeal.monogram}

              </div>

              <div
                style={{
                  position: 'absolute',
                  bottom: '24px',
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1.1rem',
                  fontStyle: 'italic',
                  color: '#6B4A38',
                }}
              >
                To {recipientName || 'Someone Special'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
