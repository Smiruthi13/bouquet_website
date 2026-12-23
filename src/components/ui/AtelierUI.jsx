import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Lock,
  Calendar,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  ExternalLink,
  Share2,
  MessageCircle,
} from 'lucide-react';
import { QrCodeSvg } from '../../lib/qrCode';

export const AtelierBadge = ({ children, tone = 'rose' }) => {
  const palette =
    tone === 'sage'
      ? { bg: '#ECF2EC', border: '#BDD0BD', color: '#355338' }
      : tone === 'gold'
        ? { bg: '#FBF5E6', border: '#E4CE9C', color: '#8A631D' }
        : { bg: '#FDF5F6', border: 'rgba(184,89,110,0.28)', color: '#B8596E' };

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 12px',
        borderRadius: '9999px',
        background: palette.bg,
        border: `1px solid ${palette.border}`,
        color: palette.color,
        fontSize: '0.72rem',
        fontWeight: 700,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
      }}
    >
      {children}
    </span>
  );
};

export const StudioHeaderBar = ({
  studioName,
  subtitle,
  title,
  steps,
  currentStep,
  onSelectStep,
  canJumpToStep = () => true,
}) => {
  return (
    <div
      className="atelier-studio-header"
      style={{
        borderBottom: '1px solid rgba(86, 29, 43, 0.12)',
        background: 'rgba(255, 255, 255, 0.94)',
        backdropFilter: 'blur(10px)',
        padding: '14px 20px',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '0.1em' }}>
              {studioName}
            </span>
            <span style={{ color: '#D48C9A' }}>•</span>
            <span style={{ fontSize: '0.78rem', color: '#655A5B' }}>{subtitle}</span>
          </div>
          <h1 style={{ fontFamily: 'DM Serif Display, Georgia, serif', fontSize: 'clamp(1.2rem, 2.5vw, 1.55rem)', color: '#561D2B', fontWeight: 400, margin: '2px 0 0' }}>
            {title}
          </h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div
            role="navigation"
            aria-label="Studio steps"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              background: '#FAF5EE',
              padding: '5px 10px',
              borderRadius: '9999px',
              border: '1px solid rgba(86,29,43,0.1)',
              overflowX: 'auto',
              maxWidth: '100%',
            }}
          >
            {steps.map((step) => {
              const isPast = currentStep > step.id;
              const isCurrent = currentStep === step.id;
              const allowed = canJumpToStep(step.id);
              return (
                <button
                  key={step.id}
                  type="button"
                  aria-label={`Step ${step.id}: ${step.name}`}
                  onClick={() => allowed && onSelectStep(step.id)}
                  disabled={!allowed}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 8px',
                    borderRadius: '9999px',
                    background: isCurrent ? '#FFFFFF' : 'transparent',
                    boxShadow: isCurrent ? '0 2px 8px rgba(86,29,43,0.08)' : 'none',
                    cursor: allowed ? 'pointer' : 'not-allowed',
                                        border: 'none',
                    minHeight: '32px',
                  }}
                >
                  <span
                    style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      background: isCurrent ? '#561D2B' : isPast ? '#6D886E' : '#DED3C4',
                      color: isCurrent || isPast ? '#FFFFFF' : '#561D2B',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {isPast ? <Check size={12} /> : step.id}
                  </span>
                  {isCurrent && (
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#561D2B', whiteSpace: 'nowrap' }}>
                      {step.name}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export const StudioStepFooter = ({
  currentStep,
  totalSteps,
  nextStepName,
  onPrev,
  onNext,
  disableNext = false,
}) => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '28px',
      borderTop: '1px solid #EFE5D8',
      paddingTop: '18px',
      gap: '12px',
      flexWrap: 'wrap',
    }}
  >
    <button
      type="button"
      onClick={onPrev}
      disabled={currentStep === 1}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        background: 'transparent',
        border: '1px solid transparent',
        color: currentStep === 1 ? '#C8BCB0' : '#561D2B',
        fontWeight: 600,
        fontSize: '0.9rem',
        padding: '10px 14px',
        borderRadius: '9999px',
        cursor: currentStep === 1 ? 'not-allowed' : 'pointer',
        minHeight: '44px',
      }}
    >
      <ArrowLeft size={16} />
      <span>Back</span>
    </button>

    {currentStep < totalSteps && (
      <motion.button
        type="button"
        whileHover={disableNext ? {} : { y: -1 }}
        whileTap={disableNext ? {} : { scale: 0.98 }}
        onClick={onNext}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: disableNext ? '#9C8D8E' : '#561D2B',
          border: 'none',
          color: '#FAF7F0',
          padding: '12px 24px',
          borderRadius: '9999px',
          fontWeight: 700,
          fontSize: '0.9rem',
          cursor: 'pointer',
          boxShadow: '0 6px 18px rgba(86,29,43,0.18)',
          minHeight: '44px',
        }}
      >
        <span>Next: {nextStepName}</span>
        <ArrowRight size={16} />
      </motion.button>
    )}
  </div>
);

export const ShareGiftPanel = ({
  passcode,
  onPasscodeChange,
  revealAt,
  onRevealAtChange,
  savedGift,
  isSaving,
  saveError,
  onSave,
  onNavigateGift,
  saveButtonLabel = 'Create Gift Link',
}) => {
  const [copied, setCopied] = useState(false);

  const publicOrigin =
    import.meta.env.VITE_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
    (typeof window !== 'undefined' ? window.location.origin : '');
  const shareUrl = savedGift ? `${publicOrigin}${savedGift.path}` : '';

  const isLocalOnly = /^https?:\/\/(localhost|127\.|\[::1\])/.test(publicOrigin);
  const whatsAppUrl = `https://wa.me/?text=${encodeURIComponent(`I made something special for you. Tap to open it: ${shareUrl}`)}`;

  const copyLink = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleNativeShare = async () => {
    if (!shareUrl || !navigator.share) return;
    try {
      await navigator.share({
        title: 'Someone crafted a gift for you | Petal & Crumb',
        text: 'Open your handcrafted digital gift from Petal & Crumb.',
        url: shareUrl,
      });
    } catch {
      // User dismissed share sheet
    }
  };

  return (
    <div>
      {/* Security & Scheduling Settings */}
      <div
        style={{
          background: '#FAF7F0',
          borderRadius: '14px',
          padding: '16px',
          marginBottom: '18px',
          border: '1px solid #E8DCCD',
        }}
      >
        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#561D2B', marginBottom: '10px' }}>
          Privacy & Delivery Timing
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
          <div>
            <label style={{ fontSize: '0.74rem', fontWeight: 600, color: '#655A5B', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Lock size={12} /> Optional Passcode
            </label>
            <input
              type="password"
              placeholder="Secret PIN (optional)"
              value={passcode}
              onChange={(e) => onPasscodeChange(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: '8px',
                border: '1px solid #DCCFC0',
                background: '#FFFFFF',
                marginTop: '4px',
                fontSize: '0.85rem',
                minHeight: '40px',
              }}
            />
          </div>
          <div>
            <label style={{ fontSize: '0.74rem', fontWeight: 600, color: '#655A5B', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Calendar size={12} /> Schedule Reveal
            </label>
            <input
              type="datetime-local"
              value={revealAt}
              onChange={(e) => onRevealAtChange(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: '8px',
                border: '1px solid #DCCFC0',
                background: '#FFFFFF',
                marginTop: '4px',
                fontSize: '0.85rem',
                minHeight: '40px',
              }}
            />
          </div>
        </div>
      </div>

      {saveError && (
        <div
          role="alert"
          style={{
            background: '#FDF0F2',
            border: '1px solid #E09AA8',
            color: '#7E1A2D',
            padding: '12px 14px',
            borderRadius: '12px',
            fontSize: '0.83rem',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px',
            lineHeight: 1.45,
          }}
        >
          <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>{saveError}</div>
        </div>
      )}

      {savedGift ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: '#FAF5EE',
            borderRadius: '16px',
            border: '1.5px solid #7C967E',
            padding: '22px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: '#6D886E',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 10px',
            }}
          >
            <Check size={20} />
          </div>
          <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.35rem', color: '#561D2B', fontWeight: 400 }}>
            Your Gift Link Is Ready
          </h4>
          <p style={{ fontSize: '0.83rem', color: '#655A5B', marginTop: '4px' }}>
            Your whole gift is packed inside this link, so it opens on any phone or computer. Copy all of it: it is long on purpose.
          </p>
          {isLocalOnly && (
            <p role="note" style={{ fontSize: '0.8rem', color: '#7E1A2D', marginTop: '8px', fontWeight: 600 }}>
              You are running the site on your own computer, so this link only opens here. Create the gift on the live site to share it.
            </p>
          )}

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: '#FFFFFF',
              padding: '6px 10px',
              borderRadius: '10px',
              border: '1px solid #DCCFC0',
              margin: '16px 0',
            }}
          >
            <input
              type="text"
              readOnly
              value={shareUrl}
              aria-label="Shareable gift URL"
              style={{ flex: 1, border: 'none', outline: 'none', fontSize: '0.82rem', color: '#241C1B', minWidth: 0 }}
            />
            <button
              type="button"
              onClick={copyLink}
              style={{
                background: '#561D2B',
                color: '#FAF7F0',
                border: 'none',
                padding: '8px 14px',
                borderRadius: '8px',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                minHeight: '38px',
              }}
            >
              <Copy size={13} />
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div style={{ margin: '14px 0' }}>
            <QrCodeSvg value={shareUrl} />
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '14px' }}>
            <button
              type="button"
              onClick={onNavigateGift}
              style={{
                background: '#561D2B',
                color: '#FAF7F0',
                border: 'none',
                padding: '10px 18px',
                borderRadius: '9999px',
                fontSize: '0.84rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                minHeight: '42px',
              }}
            >
              <ExternalLink size={14} />
              <span>Open Reveal</span>
            </button>
            <a className="share-whatsapp-btn" href={whatsAppUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={14} />
              <span>Send on WhatsApp</span>
            </a>
            {typeof navigator !== 'undefined' && navigator.share && (
              <button
                type="button"
                onClick={handleNativeShare}
                style={{
                  background: '#FFFFFF',
                  color: '#561D2B',
                  border: '1px solid #561D2B',
                  padding: '10px 16px',
                  borderRadius: '9999px',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  minHeight: '42px',
                }}
              >
                <Share2 size={14} />
                <span>Share</span>
              </button>
            )}
          </div>
        </motion.div>
      ) : (
        <motion.button
          type="button"
          whileHover={isSaving ? {} : { y: -1 }}
          whileTap={isSaving ? {} : { scale: 0.99 }}
          disabled={isSaving}
          onClick={onSave}
          style={{
            width: '100%',
            background: '#561D2B',
            color: '#FAF7F0',
            border: 'none',
            padding: '14px 24px',
            borderRadius: '9999px',
            fontSize: '0.96rem',
            fontWeight: 700,
            cursor: isSaving ? 'wait' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: '0 10px 26px rgba(86,29,43,0.22)',
            minHeight: '48px',
          }}
        >
          <Sparkles size={17} />
          <span>{isSaving ? 'Creating link...' : saveButtonLabel}</span>
        </motion.button>
      )}
    </div>
  );
};
