import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, X } from 'lucide-react';

export function EventModal({ event, onClose, onShowToast }) {
  const [guestName, setGuestName] = useState('');
  const [booked, setBooked] = useState(false);

  // Reset form state whenever a different event is opened
  useEffect(() => {
    setGuestName('');
    setBooked(false);
  }, [event?.id]);

  // Escape key & scroll lock while open
  useEffect(() => {
    if (!event) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [event, onClose]);

  if (!event) return null;

  const handleRsvp = (e) => {
    e.preventDefault();
    setBooked(true);
    onShowToast(`Seat reserved for ${event.title}!`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={event.title}
      className="modal-backdrop"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 110,
        backgroundColor: 'rgba(13, 29, 21, 0.6)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        className="modal-panel"
        style={{
          width: '100%',
          maxWidth: 440,
          backgroundColor: '#F2F0E6',
          color: '#1B3B2B',
          borderRadius: 24,
          padding: 30,
          border: '2px solid #1B3B2B',
          boxShadow: '0 24px 54px rgba(0,0,0,0.34)',
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: 18,
            right: 18,
            width: 34,
            height: 34,
            borderRadius: '50%',
            border: '1.5px solid rgba(27,59,43,0.25)',
            background: 'transparent',
            color: '#1B3B2B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={16} />
        </button>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            backgroundColor: '#E1A143',
            color: '#1B3B2B',
            borderRadius: 999,
            padding: '5px 14px',
            fontWeight: 800,
            fontSize: '0.78rem',
            marginBottom: 14,
          }}
        >
          <Calendar size={13} /> {event.day} • {event.time}
        </div>

        <h3 className="font-display" style={{ fontSize: '1.9rem', margin: '0 0 8px' }}>
          {event.title}
        </h3>
        <p style={{ fontSize: '0.96rem', color: '#2F483A', lineHeight: 1.55, margin: '0 0 20px' }}>
          {event.detail} ({event.spots})
        </p>

        {booked ? (
          <div
            className="swap-in"
            style={{
              backgroundColor: '#1B3B2B',
              color: '#F2F0E6',
              borderRadius: 16,
              padding: 18,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              fontSize: '0.94rem',
              fontWeight: 700,
            }}
          >
            <CheckCircle2 size={22} color="#E1A143" style={{ flexShrink: 0 }} />
            <span>
              You&apos;re on the list, {guestName.trim() || 'friend'}! See you at the corner.
            </span>
          </div>
        ) : (
          <form onSubmit={handleRsvp} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Your name"
              required
              autoFocus
              style={{
                padding: '12px 16px',
                borderRadius: 12,
                border: '1.5px solid rgba(27,59,43,0.28)',
                backgroundColor: '#FAF8F1',
                color: '#1B3B2B',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.94rem',
              }}
            />
            <button type="submit" className="btn-primary">
              Save my seat
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
