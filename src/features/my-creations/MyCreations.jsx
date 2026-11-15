import React, { useState, useEffect } from 'react';
import { listMyGifts, deleteGift, updateGift, createGift } from '../../lib/giftsApi';
import { useNavigate } from '../../lib/router';
import { QrCodeSvg } from '../../lib/qrCode';
import {
  Sparkles,
  Gift,
  Copy,
  ExternalLink,
  Trash2,
  QrCode,
  Search,
  Filter,
  Plus,
  Clock,
  Check,
  Eye,
  Lock,
  Layers,
  X
} from 'lucide-react';

export const MyCreations = ({ currentUser, onRequireAuth }) => {
  const navigate = useNavigate();

  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all'); // 'all', 'bouquet', 'dessert'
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

  // Copy shareable link
  const handleCopyLink = (slug, id) => {
    const url = `${window.location.origin}/gift/${slug}`;
    navigator.clipboard.writeText(url);
    setCopyFeedbackId(id);
    setTimeout(() => setCopyFeedbackId(null), 2200);
  };

  // Toggle active / disabled status
  const handleTogglePublic = async (gift) => {
    const nextState = !gift.is_public;
    await updateGift(gift.id, { is_public: nextState });
    fetchCreations();
  };

  // Duplicate gift
  const handleDuplicate = async (gift) => {
    await createGift({
      giftType: gift.gift_type,
      recipientName: `${gift.recipient_name} (Copy)`,
      senderName: gift.sender_name,
      occasion: gift.occasion,
      configuration: gift.configuration,
    });
    fetchCreations();
  };

  // Delete gift
  const handleDelete = async (id) => {
    await deleteGift(id);
    setDeleteConfirmId(null);
    fetchCreations();
  };

  // Filtering & Search
  const filteredCreations = creations.filter(gift => {
    const matchesType = filterType === 'all' || gift.gift_type === filterType;
    const matchesSearch =
      !searchQuery ||
      gift.recipient_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gift.occasion?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="my-creations-page" style={{ minHeight: '100vh', background: '#FAF7F2', padding: '40px 24px 80px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Top Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px', marginBottom: '36px' }}>
          <div>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E', letterSpacing: '1.2px' }}>
              Atelier Dashboard
            </span>
            <h1 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.4rem', color: '#561D2B', marginTop: '4px' }}>
              My Creations
            </h1>
            <p style={{ color: '#6B6162', fontSize: '0.95rem', marginTop: '4px' }}>
              Manage your handcrafted bouquets, celebratory hampers, and shareable recipient links.
            </p>
          </div>

          {/* New Creation Dropdown/Buttons */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              type="button"
              onClick={() => navigate('/create/bouquet')}
              style={{
                background: '#561D2B',
                color: '#FAF7F2',
                border: 'none',
                padding: '12px 22px',
                borderRadius: '50px',
                fontSize: '0.9rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 6px 18px rgba(86,29,43,0.18)',
              }}
            >
              <Plus size={16} />
              <span>Create Bouquet</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/create/dessert')}
              style={{
                background: '#FAF4EB',
                color: '#561D2B',
                border: '1.5px solid #561D2B',
                padding: '12px 22px',
                borderRadius: '50px',
                fontSize: '0.9rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Plus size={16} />
              <span>Create Dessert</span>
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', background: '#FFFFFF', padding: '16px 20px', borderRadius: '16px', border: '1px solid #EADBCC', marginBottom: '28px' }}>
          
          {/* Type Filter Pills */}
          <div style={{ display: 'flex', gap: '8px' }}>
            {[
              { id: 'all', label: 'All Gifts' },
              { id: 'bouquet', label: 'Bouquets 🌸' },
              { id: 'dessert', label: 'Cakes & Hampers 🎂' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterType(f.id)}
                style={{
                  background: filterType === f.id ? '#561D2B' : '#FAF5EE',
                  color: filterType === f.id ? '#FAF7F2' : '#561D2B',
                  border: 'none',
                  padding: '8px 16px',
                  borderRadius: '30px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#FAF7F2', padding: '8px 14px', borderRadius: '30px', border: '1px solid #DFD5C6', minWidth: '240px' }}>
            <Search size={15} color="#888" />
            <input
              type="text"
              placeholder="Search recipient or occasion..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '0.85rem', width: '100%', color: '#333' }}
            />
          </div>
        </div>

        {/* Creations Grid */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#6B6162' }}>
            <span style={{ fontSize: '2rem' }}>🌸</span>
            <p style={{ marginTop: '10px', fontStyle: 'italic', fontFamily: 'Cormorant Garamond, serif', fontSize: '1.2rem' }}>
              Retrieving your creations...
            </p>
          </div>
        ) : filteredCreations.length === 0 ? (
          /* Empty State */
          <div style={{ textAlign: 'center', padding: '80px 24px', background: '#FFFFFF', borderRadius: '24px', border: '1px dashed #D48C9A' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>✨</div>
            <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.8rem', color: '#561D2B' }}>
              No creations found
            </h3>
            <p style={{ color: '#6B6162', fontSize: '0.95rem', maxWidth: '420px', margin: '8px auto 24px' }}>
              You haven't crafted any bouquets or desserts yet. Start your first thoughtful creation now!
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px' }}>
              <button
                type="button"
                onClick={() => navigate('/create/bouquet')}
                style={{ background: '#561D2B', color: '#FAF7F2', border: 'none', padding: '12px 24px', borderRadius: '50px', fontWeight: 700, cursor: 'pointer' }}
              >
                Create a Bouquet 🌸
              </button>
              <button
                type="button"
                onClick={() => navigate('/create/dessert')}
                style={{ background: '#FAF4EB', color: '#561D2B', border: '1.5px solid #561D2B', padding: '12px 24px', borderRadius: '50px', fontWeight: 700, cursor: 'pointer' }}
              >
                Create a Dessert 🎂
              </button>
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {filteredCreations.map((gift) => {
              const isBouquet = gift.gift_type === 'bouquet';
              const isOpened = !!gift.first_opened_at;
              const isScheduled = gift.reveal_at && new Date(gift.reveal_at) > new Date();

              return (
                <div
                  key={gift.id}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '20px',
                    border: '1px solid #EADBCC',
                    padding: '24px',
                    boxShadow: '0 8px 25px rgba(86,29,43,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    {/* Card Top: Badges */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          padding: '4px 10px',
                          borderRadius: '12px',
                          background: isBouquet ? '#FAF0F2' : '#FFF5EB',
                          color: isBouquet ? '#B8596E' : '#C88A42',
                        }}
                      >
                        {isBouquet ? '🌸 Floral Bouquet' : '🎂 Dessert Hamper'}
                      </span>

                      {/* Status Indicator */}
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          padding: '3px 8px',
                          borderRadius: '8px',
                          background: isOpened ? '#EBF1EA' : isScheduled ? '#FFF9E6' : '#FAF5EE',
                          color: isOpened ? '#4A5B4C' : isScheduled ? '#B8860B' : '#777',
                        }}
                      >
                        {isOpened ? 'Opened by recipient' : isScheduled ? 'Scheduled' : 'Awaiting open'}
                      </span>
                    </div>

                    <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.35rem', color: '#561D2B', lineHeight: '1.25' }}>
                      For {gift.recipient_name || 'Someone Special'}
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '4px' }}>
                      Occasion: {gift.occasion || 'Thoughtful Moment'} • {new Date(gift.created_at).toLocaleDateString()}
                    </p>

                    {/* Preview Note Snippet */}
                    <div
                      style={{
                        margin: '16px 0',
                        padding: '12px',
                        background: '#FAF7F2',
                        borderRadius: '12px',
                        fontSize: '0.85rem',
                        fontStyle: 'italic',
                        color: '#6B4A38',
                        lineHeight: '1.4',
                        borderLeft: '3px solid #B8596E',
                      }}
                    >
                      "{gift.configuration?.note?.text || gift.configuration?.letter?.body?.slice(0, 80) || 'A sweet gift for you.'}..."
                    </div>
                  </div>

                  {/* Card Action Buttons */}
                  <div style={{ borderTop: '1px solid #F0E6D8', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {/* Copy Link Button */}
                      <button
                        type="button"
                        onClick={() => handleCopyLink(gift.public_slug, gift.id)}
                        title="Copy Shareable Link"
                        style={{
                          background: copyFeedbackId === gift.id ? '#96A896' : '#FAF5EE',
                          color: copyFeedbackId === gift.id ? '#FFFFFF' : '#561D2B',
                          border: 'none',
                          padding: '8px 12px',
                          borderRadius: '8px',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <Copy size={13} />
                        <span>{copyFeedbackId === gift.id ? 'Copied!' : 'Copy'}</span>
                      </button>

                      {/* View QR Button */}
                      <button
                        type="button"
                        onClick={() => setActiveQrModal(gift)}
                        title="View Print QR Code"
                        style={{
                          background: '#FAF5EE',
                          color: '#561D2B',
                          border: 'none',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                        }}
                      >
                        <QrCode size={14} />
                      </button>

                      {/* Edit Button */}
                      <button
                        type="button"
                        onClick={() => {
                          const target = isBouquet
                            ? `/create/bouquet?edit=${gift.id}`
                            : `/create/dessert/${gift.configuration?.dessertType === 'cake' ? 'cake' : 'cupcake'}?edit=${gift.id}`;
                          navigate(target);
                        }}
                        title="Edit Creation"
                        style={{
                          background: '#FAF5EE',
                          color: '#561D2B',
                          border: 'none',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                        }}
                      >
                        Edit
                      </button>

                      {/* Duplicate Button */}
                      <button
                        type="button"
                        onClick={() => handleDuplicate(gift)}
                        title="Duplicate Creation"
                        style={{
                          background: '#FAF5EE',
                          color: '#561D2B',
                          border: 'none',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                        }}
                      >
                        Duplicate
                      </button>

                      {/* Open Recipient Preview */}
                      <button
                        type="button"
                        onClick={() => navigate(`/gift/${gift.public_slug}`)}
                        title="Open Live Recipient Reveal"
                        style={{
                          background: '#FAF5EE',
                          color: '#561D2B',
                          border: 'none',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                        }}
                      >
                        <ExternalLink size={14} />
                      </button>
                    </div>

                    {/* Delete Action with inline confirm */}
                    {deleteConfirmId === gift.id ? (
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button
                          type="button"
                          onClick={() => handleDelete(gift.id)}
                          style={{ background: '#D13368', color: '#FFF', border: 'none', padding: '4px 8px', borderRadius: '6px', fontSize: '0.72rem', cursor: 'pointer' }}
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(null)}
                          style={{ background: '#EEE', color: '#333', border: 'none', padding: '4px 8px', borderRadius: '6px', fontSize: '0.72rem', cursor: 'pointer' }}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmId(gift.id)}
                        title="Delete gift"
                        style={{ background: 'none', border: 'none', color: '#9B9192', cursor: 'pointer', padding: '6px' }}
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* QR Code Presentation Modal */}
      {activeQrModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            padding: '20px',
          }}
          onClick={() => setActiveQrModal(null)}
        >
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              padding: '36px',
              maxWidth: '360px',
              width: '100%',
              textAlign: 'center',
              boxShadow: '0 24px 60px rgba(0,0,0,0.2)',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveQrModal(null)}
              style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: '#888' }}
            >
              <X size={18} />
            </button>

            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: '#B8596E' }}>
              Printable Card QR
            </span>
            <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.4rem', color: '#561D2B', marginTop: '4px' }}>
              {activeQrModal.recipient_name}
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#6B6162', margin: '8px 0 20px' }}>
              Scan with any mobile camera to open the recipient reveal experience instantly.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <QrCodeSvg value={`${window.location.origin}/gift/${activeQrModal.public_slug}`} size={180} />
            </div>

            <button
              type="button"
              onClick={() => handleCopyLink(activeQrModal.public_slug, 'modal')}
              style={{
                marginTop: '20px',
                width: '100%',
                background: '#561D2B',
                color: '#FAF7F2',
                border: 'none',
                padding: '10px',
                borderRadius: '50px',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
              }}
            >
              Copy Link to Clipboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
