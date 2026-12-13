import React, { useState, useEffect } from 'react';
import { listMyGifts, deleteGift, updateGift, createGift } from '../../lib/giftsApi';
import { useNavigate } from '../../lib/router';
import { QrCodeSvg } from '../../lib/qrCode';
import { formatPrice } from '../../lib/pricing';
import {
  Copy,
  ExternalLink,
  Trash2,
  QrCode,
  Search,
  Plus,
  X,
  Eye,
  EyeOff,
  Flower2,
  Sparkles,
} from 'lucide-react';

export const MyCreations = ({ currentUser }) => {
  const navigate = useNavigate();

  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all' | 'bouquet' | 'dessert' | 'hamper'
  const [activeQrModal, setActiveQrModal] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [copyFeedbackId, setCopyFeedbackId] = useState(null);

  const fetchCreations = async () => {
    setLoading(true);
    try {
      const list = await listMyGifts();
      setCreations(list || []);
    } catch (err) {
      console.error('Failed to load gifts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCreations();
  }, [currentUser]);

  const handleCopyLink = (slug, id) => {
    const url = `${window.location.origin}/gift/${slug}`;
    navigator.clipboard?.writeText(url);
    setCopyFeedbackId(id);
    setTimeout(() => setCopyFeedbackId(null), 2200);
  };

  const handleTogglePublic = async (gift) => {
    const nextState = gift.is_public === false ? true : false;
    await updateGift(gift.id, { is_public: nextState });
    fetchCreations();
  };

  const handleDuplicate = async (gift) => {
    await createGift({
      giftType: gift.gift_type,
      recipientName: `${gift.recipient_name || 'Someone Special'} (Copy)`,
      senderName: gift.sender_name,
      occasion: gift.occasion,
      configuration: gift.configuration,
    });
    fetchCreations();
  };

  const handleDelete = async (id) => {
    await deleteGift(id);
    setDeleteConfirmId(null);
    fetchCreations();
  };

  const filteredCreations = creations.filter((gift) => {
    const isHamper = gift.gift_type === 'hamper' || gift.configuration?.dessertType === 'hamper';
    const matchesType =
      filterType === 'all' ||
      (filterType === 'hamper' ? isHamper : gift.gift_type === filterType && !isHamper);
    const matchesSearch =
      !searchQuery ||
      gift.recipient_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gift.occasion?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const getEditRoute = (gift) => {
    if (gift.gift_type === 'bouquet') return `/create/bouquet?edit=${gift.id}`;
    if (gift.gift_type === 'hamper' || gift.configuration?.dessertType === 'hamper') {
      return `/create/hamper?edit=${gift.id}`;
    }
    return `/create/dessert/${gift.configuration?.dessertType === 'cupcake' ? 'cupcake' : 'cake'}?edit=${gift.id}`;
  };

  return (
    <div className="my-creations-page" style={{ minHeight: '100vh', background: '#FAF7F0', padding: '40px 24px 80px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px', marginBottom: '32px' }}>
          <div>
            <span style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '0.12em' }}>
              Atelier Dashboard
            </span>
            <h1 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.3rem', color: '#561D2B', marginTop: '4px', fontWeight: 400 }}>
              My Creations
            </h1>
            <p style={{ color: '#655A5B', fontSize: '0.94rem', marginTop: '4px' }}>
              Manage your saved bouquets, cakes, cupcakes, hampers, and shareable links.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => navigate('/create/bouquet')}
              style={{
                background: '#561D2B',
                color: '#FAF7F0',
                border: 'none',
                padding: '11px 20px',
                borderRadius: '9999px',
                fontSize: '0.86rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Plus size={15} />
              <span>Bouquet</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/create/dessert/cake')}
              style={{
                background: '#FFFFFF',
                color: '#561D2B',
                border: '1.5px solid #561D2B',
                padding: '11px 20px',
                borderRadius: '9999px',
                fontSize: '0.86rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Plus size={15} />
              <span>Cake</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/create/hamper')}
              style={{
                background: '#FFFFFF',
                color: '#561D2B',
                border: '1.5px solid #D48C9A',
                padding: '11px 20px',
                borderRadius: '9999px',
                fontSize: '0.86rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Plus size={15} />
              <span>Hamper</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', background: '#FFFFFF', padding: '14px 18px', borderRadius: '14px', border: '1px solid #EADBCC', marginBottom: '26px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {[
              { id: 'all', label: 'All Gifts' },
              { id: 'bouquet', label: 'Bouquets' },
              { id: 'dessert', label: 'Cakes & Cupcakes' },
              { id: 'hamper', label: 'Hampers' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterType(f.id)}
                style={{
                  background: filterType === f.id ? '#561D2B' : '#FAF5EE',
                  color: filterType === f.id ? '#FAF7F0' : '#561D2B',
                  border: 'none',
                  padding: '8px 15px',
                  borderRadius: '9999px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#FAF7F0', padding: '8px 14px', borderRadius: '9999px', border: '1px solid #DFD5C6', minWidth: '220px', flex: '0 1 280px' }}>
            <Search size={15} color="#8E8384" />
            <input
              type="text"
              placeholder="Search recipient or occasion..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '0.84rem', width: '100%', color: '#241C1B' }}
            />
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '64px 0', color: '#655A5B' }}>
            <Flower2 size={32} color="#B8596E" style={{ margin: '0 auto' }} />
            <p style={{ marginTop: '10px', fontStyle: 'italic', fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem' }}>
              Retrieving your creations...
            </p>
          </div>
        ) : filteredCreations.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '72px 24px', background: '#FFFFFF', borderRadius: '20px', border: '1px dashed #D48C9A' }}>
            <Sparkles size={32} color="#B8596E" style={{ margin: '0 auto 12px' }} />
            <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.75rem', color: '#561D2B', fontWeight: 400 }}>
              No creations yet
            </h2>
            <p style={{ color: '#655A5B', fontSize: '0.92rem', maxWidth: '420px', margin: '8px auto 24px' }}>
              Begin in any of our four digital gifting studios and your creations will appear here.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => navigate('/create/bouquet')}
                style={{ background: '#561D2B', color: '#FAF7F0', border: 'none', padding: '11px 22px', borderRadius: '9999px', fontWeight: 700, cursor: 'pointer' }}
              >
                Create Bouquet
              </button>
              <button
                type="button"
                onClick={() => navigate('/create/dessert')}
                style={{ background: '#FAF4EB', color: '#561D2B', border: '1.5px solid #561D2B', padding: '11px 22px', borderRadius: '9999px', fontWeight: 700, cursor: 'pointer' }}
              >
                Create Dessert
              </button>
              <button
                type="button"
                onClick={() => navigate('/create/hamper')}
                style={{ background: '#FFFFFF', color: '#561D2B', border: '1.5px solid #D48C9A', padding: '11px 22px', borderRadius: '9999px', fontWeight: 700, cursor: 'pointer' }}
              >
                Create Hamper
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', gap: '20px' }}>
            {filteredCreations.map((gift) => {
              const isBouquet = gift.gift_type === 'bouquet';
              const isHamper = gift.gift_type === 'hamper' || gift.configuration?.dessertType === 'hamper';
              const isOpened = Boolean(gift.first_opened_at);
              const isDisabled = gift.is_public === false;
              const isScheduled = gift.reveal_at && new Date(gift.reveal_at) > new Date();

              return (
                <div
                  key={gift.id}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '18px',
                    border: '1px solid #EADBCC',
                    padding: '22px',
                    boxShadow: '0 8px 22px rgba(86,29,43,0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          padding: '4px 10px',
                          borderRadius: '9999px',
                          background: isBouquet ? '#FAF0F2' : isHamper ? '#ECF2EC' : '#FFF5EB',
                          color: isBouquet ? '#B8596E' : isHamper ? '#355338' : '#A06526',
                        }}
                      >
                        {isBouquet
                          ? 'Floral Bouquet'
                          : isHamper
                          ? 'Atelier Hamper'
                          : gift.configuration?.dessertType === 'cupcake'
                          ? 'Cupcake Stand'
                          : 'Celebration Cake'}
                      </span>

                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          padding: '3px 9px',
                          borderRadius: '8px',
                          background: isDisabled ? '#FDF0F2' : isOpened ? '#ECF2EC' : isScheduled ? '#FFF9E6' : '#FAF5EE',
                          color: isDisabled ? '#9F182D' : isOpened ? '#355338' : isScheduled ? '#9A7210' : '#655A5B',
                        }}
                      >
                        {isDisabled ? 'Disabled' : isOpened ? 'Opened' : isScheduled ? 'Scheduled' : 'Ready to open'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' }}>
                      <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.3rem', color: '#561D2B', fontWeight: 400 }}>
                        For {gift.recipient_name || 'Someone Special'}
                      </h3>
                      {gift.configuration?.totalPrice && (
                        <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#8A5260' }}>
                          {formatPrice(gift.configuration.totalPrice)}
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: '0.78rem', color: '#8E8384', marginTop: '3px' }}>
                      {gift.occasion || 'Thoughtful Gift'} • {new Date(gift.created_at).toLocaleDateString()}
                    </p>

                    <div
                      style={{
                        margin: '14px 0',
                        padding: '10px 12px',
                        background: '#FAF7F0',
                        borderRadius: '10px',
                        fontSize: '0.82rem',
                        fontStyle: 'italic',
                        color: '#5C4236',
                        lineHeight: 1.4,
                        borderLeft: '3px solid #B8596E',
                      }}
                    >
                      "{(gift.configuration?.note?.text || gift.configuration?.letter?.body || 'A thoughtful gift crafted for you.').slice(0, 88)}..."
                    </div>
                  </div>

                  <div style={{ borderTop: '1px solid #F0E6D8', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        onClick={() => handleCopyLink(gift.public_slug, gift.id)}
                        style={{
                          background: copyFeedbackId === gift.id ? '#6D886E' : '#FAF5EE',
                          color: copyFeedbackId === gift.id ? '#FFFFFF' : '#561D2B',
                          border: 'none',
                          padding: '7px 11px',
                          borderRadius: '8px',
                          fontSize: '0.76rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <Copy size={12} />
                        <span>{copyFeedbackId === gift.id ? 'Copied' : 'Copy'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveQrModal(gift)}
                        aria-label="Show QR Code"
                        style={{ background: '#FAF5EE', color: '#561D2B', border: 'none', padding: '7px 9px', borderRadius: '8px', cursor: 'pointer' }}
                      >
                        <QrCode size={14} />
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate(getEditRoute(gift))}
                        style={{ background: '#FAF5EE', color: '#561D2B', border: 'none', padding: '7px 10px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.76rem', fontWeight: 600 }}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDuplicate(gift)}
                        style={{ background: '#FAF5EE', color: '#561D2B', border: 'none', padding: '7px 10px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.76rem', fontWeight: 600 }}
                      >
                        Copy Gift
                      </button>

                      <button
                        type="button"
                        onClick={() => handleTogglePublic(gift)}
                        title={isDisabled ? 'Enable public link' : 'Disable public link'}
                        aria-label={isDisabled ? 'Enable public link' : 'Disable public link'}
                        style={{ background: '#FAF5EE', color: '#561D2B', border: 'none', padding: '7px 9px', borderRadius: '8px', cursor: 'pointer' }}
                      >
                        {isDisabled ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate(`/gift/${gift.public_slug}`)}
                        aria-label="Open gift reveal"
                        style={{ background: '#FAF5EE', color: '#561D2B', border: 'none', padding: '7px 9px', borderRadius: '8px', cursor: 'pointer' }}
                      >
                        <ExternalLink size={14} />
                      </button>
                    </div>

                    {deleteConfirmId === gift.id ? (
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button
                          type="button"
                          onClick={() => handleDelete(gift.id)}
                          style={{ background: '#B8324F', color: '#FFF', border: 'none', padding: '5px 9px', borderRadius: '6px', fontSize: '0.72rem', cursor: 'pointer' }}
                        >
                          Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(null)}
                          style={{ background: '#EEE', color: '#333', border: 'none', padding: '5px 9px', borderRadius: '6px', fontSize: '0.72rem', cursor: 'pointer' }}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmId(gift.id)}
                        aria-label="Delete gift"
                        style={{ background: 'none', border: 'none', color: '#8E8384', cursor: 'pointer', padding: '6px' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* QR Modal */}
      {activeQrModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.48)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 120,
            padding: '20px',
          }}
          onClick={() => setActiveQrModal(null)}
        >
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '20px',
              padding: '32px',
              maxWidth: '360px',
              width: '100%',
              textAlign: 'center',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveQrModal(null)}
              style={{ position: 'absolute', top: '14px', right: '14px', background: 'none', border: 'none', cursor: 'pointer', color: '#655A5B' }}
            >
              <X size={18} />
            </button>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E' }}>
              Printable Card QR
            </span>
            <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.35rem', color: '#561D2B', marginTop: '4px', fontWeight: 400 }}>
              For {activeQrModal.recipient_name}
            </h3>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '18px 0' }}>
              <QrCodeSvg value={`${window.location.origin}/gift/${activeQrModal.public_slug}`} size={172} />
            </div>
            <button
              type="button"
              onClick={() => handleCopyLink(activeQrModal.public_slug, 'modal')}
              style={{
                width: '100%',
                background: '#561D2B',
                color: '#FAF7F0',
                border: 'none',
                padding: '11px',
                borderRadius: '9999px',
                fontWeight: 700,
                fontSize: '0.86rem',
                cursor: 'pointer',
              }}
            >
              Copy Share Link
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
