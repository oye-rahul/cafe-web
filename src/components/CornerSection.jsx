import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Shuffle, X } from 'lucide-react';
import { POLAROIDS, WEEKLY_EVENTS } from '../data/cafeData';
import { PolaroidIllustration, WaveDivider } from './RavoArtwork';

export function CornerSection({ onOpenEventModal }) {
  const [photos, setPhotos] = useState(POLAROIDS);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [shuffleKey, setShuffleKey] = useState(0);

  const handleShuffle = () => {
    setPhotos((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      if (next[0].id === prev[0].id && next.length > 1) {
        [next[0], next[1]] = [next[1], next[0]];
      }
      return next;
    });
    setShuffleKey((k) => k + 1);
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx, photos.length]);

  const topRow = photos.slice(0, 3);
  const bottomRow = photos.slice(3, 5);
  const activePhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;

  return (
    <>
      <WaveDivider topColor="#F2F0E6" bottomColor="#1B3B2B" />
      <section
        id="corner"
        className="bg-forest-beans"
        style={{
          paddingTop: 'clamp(64px, 7vw, 88px)',
          paddingBottom: 'clamp(76px, 8vw, 102px)',
          color: '#F2F0E6',
        }}
      >
        <div className="container reveal">
          {/* Top Header */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 24,
              marginBottom: 56,
            }}
          >
            <div>
              <div
                className="script-eyebrow script-eyebrow--amber"
                style={{ fontSize: '1.8rem', marginBottom: 10 }}
              >
                come for the coffee
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(2.9rem, 5.4vw, 4.7rem)',
                  color: '#F2F0E6',
                  margin: '0 0 12px 0',
                }}
              >
                Stay for the corner.
              </h2>
              <p
                style={{
                  fontSize: 'clamp(1rem, 1.3vw, 1.1rem)',
                  color: 'rgba(242, 240, 230, 0.82)',
                  margin: 0,
                }}
              >
                Latte art, slow mornings and a window seat worth racing for. Tap any snapshot to zoom.
              </p>
            </div>

            <button
              type="button"
              onClick={handleShuffle}
              className="btn-outline-light"
              style={{ padding: '13px 26px', fontSize: '1rem' }}
            >
              <Shuffle size={17} /> Shuffle the photos
            </button>
          </div>

          {/* Two-Column Collage & Events */}
          <div
            className="corner-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.22fr 0.92fr',
              alignItems: 'center',
              gap: 'clamp(36px, 5vw, 56px)',
            }}
          >
            {/* Left: 5 Taped Polaroid Collage */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 28,
              }}
            >
              {/* Top 3 Polaroids */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: 18,
                }}
              >
                {topRow.map((p, idx) => (
                  <button
                    key={`${p.id}-${shuffleKey}`}
                    type="button"
                    aria-label={`View photo: ${p.caption}`}
                    onClick={() => setLightboxIdx(idx)}
                    className="polaroid-card polaroid-enter"
                    style={{
                      '--d': `${idx * 70}ms`,
                      '--r': p.rotate,
                      width: 'min(222px, 42vw)',
                      transform: `rotate(${p.rotate}) translateY(${
                        idx === 1 ? '-14px' : '0px'
                      })`,
                    }}
                  >
                    <span className="polaroid-tape" />
                    <div
                      style={{
                        width: '100%',
                        aspectRatio: '1 / 1.03',
                        overflow: 'hidden',
                        borderRadius: 2,
                        backgroundColor: '#1B3B2B',
                      }}
                    >
                      {p.type === 'photo' ? (
                        <img
                          src={p.image}
                          alt={p.caption}
                          loading="lazy"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                      ) : (
                        <PolaroidIllustration scene={p.scene} />
                      )}
                    </div>
                    <div
                      className="font-script"
                      style={{
                        textAlign: 'center',
                        color: '#1B3B2B',
                        fontSize: 'clamp(1.08rem, 1.4vw, 1.32rem)',
                        marginTop: 10,
                        lineHeight: 1.05,
                      }}
                    >
                      {p.caption}
                    </div>
                  </button>
                ))}
              </div>

              {/* Bottom 2 Polaroids */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: 22,
                }}
              >
                {bottomRow.map((p, idx) => (
                  <button
                    key={`${p.id}-${shuffleKey}`}
                    type="button"
                    aria-label={`View photo: ${p.caption}`}
                    onClick={() => setLightboxIdx(3 + idx)}
                    className="polaroid-card polaroid-enter"
                    style={{
                      '--d': `${(3 + idx) * 70}ms`,
                      '--r': p.rotate,
                      width: 'min(232px, 44vw)',
                      transform: `rotate(${p.rotate})`,
                    }}
                  >
                    <span className="polaroid-tape" />
                    <div
                      style={{
                        width: '100%',
                        aspectRatio: '1 / 1.02',
                        overflow: 'hidden',
                        borderRadius: 2,
                        backgroundColor: '#1B3B2B',
                      }}
                    >
                      {p.type === 'photo' ? (
                        <img
                          src={p.image}
                          alt={p.caption}
                          loading="lazy"
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                      ) : (
                        <PolaroidIllustration scene={p.scene} />
                      )}
                    </div>
                    <div
                      className="font-script"
                      style={{
                        textAlign: 'center',
                        color: '#1B3B2B',
                        fontSize: 'clamp(1.08rem, 1.4vw, 1.32rem)',
                        marginTop: 10,
                        lineHeight: 1.05,
                      }}
                    >
                      {p.caption}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right: What's on this week */}
            <div>
              <h3
                className="font-display"
                style={{
                  fontSize: 'clamp(1.75rem, 2.5vw, 2.15rem)',
                  color: '#F2F0E6',
                  margin: '0 0 24px 0',
                }}
              >
                What&apos;s on this week
              </h3>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                  marginBottom: 26,
                }}
              >
                {WEEKLY_EVENTS.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => onOpenEventModal(ev)}
                    style={{
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 18,
                      backgroundColor: 'rgba(242, 240, 230, 0.06)',
                      border: '1px solid rgba(242, 240, 230, 0.16)',
                      borderRadius: 18,
                      padding: '22px 24px',
                      color: '#F2F0E6',
                      cursor: 'pointer',
                      transition: 'background-color 0.18s ease, transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.18s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor =
                        'rgba(242, 240, 230, 0.14)';
                      e.currentTarget.style.borderColor = '#E1A143';
                      e.currentTarget.style.transform = 'translateX(6px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor =
                        'rgba(242, 240, 230, 0.06)';
                      e.currentTarget.style.borderColor =
                        'rgba(242, 240, 230, 0.16)';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    <div
                      className="font-display"
                      style={{
                        width: 54,
                        height: 54,
                        borderRadius: '50%',
                        backgroundColor: '#E1A143',
                        color: '#1B3B2B',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.08rem',
                        flexShrink: 0,
                      }}
                    >
                      {ev.day}
                    </div>
                    <div>
                      <div
                        style={{
                          fontWeight: 800,
                          fontSize: '1.16rem',
                          marginBottom: 4,
                        }}
                      >
                        {ev.title}
                      </div>
                      <div
                        style={{
                          fontSize: '0.96rem',
                          color: 'rgba(242, 240, 230, 0.78)',
                          lineHeight: 1.45,
                        }}
                      >
                        {ev.detail}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onOpenEventModal(WEEKLY_EVENTS[2])}
                style={{
                  background: 'none',
                  border: 'none',
                  borderBottom: '2px solid #E1A143',
                  padding: '0 0 3px 0',
                  color: '#F2F0E6',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1rem',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  cursor: 'pointer',
                }}
              >
                Book a seat or check the full calendar <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Polaroid Lightbox Modal */}
        {activePhoto && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            className="modal-backdrop"
            onClick={() => setLightboxIdx(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 130,
              backgroundColor: 'rgba(11, 24, 18, 0.82)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20,
            }}
          >
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => (i - 1 + photos.length) % photos.length);
              }}
              style={{
                position: 'absolute',
                left: 16,
                width: 46,
                height: 46,
                borderRadius: '50%',
                border: '1.5px solid rgba(242,240,230,0.4)',
                backgroundColor: 'rgba(27,59,43,0.85)',
                color: '#F2F0E6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 2,
              }}
            >
              <ChevronLeft size={24} />
            </button>

            <div
              key={activePhoto.id}
              className="modal-panel"
              onClick={(e) => e.stopPropagation()}
              style={{
                position: 'relative',
                backgroundColor: '#FDFCF7',
                padding: '18px 18px 28px 18px',
                borderRadius: 6,
                maxWidth: 'min(480px, 84vw)',
                width: '100%',
                boxShadow: '0 30px 70px rgba(0, 0, 0, 0.5)',
              }}
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxIdx(null)}
                style={{
                  position: 'absolute',
                  top: -16,
                  right: -16,
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  border: '2px solid #1B3B2B',
                  backgroundColor: '#E1A143',
                  color: '#1B3B2B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 6px 14px rgba(0,0,0,0.28)',
                }}
              >
                <X size={18} strokeWidth={2.6} />
              </button>

              <div
                style={{
                  width: '100%',
                  aspectRatio: '4 / 4.2',
                  overflow: 'hidden',
                  borderRadius: 3,
                  backgroundColor: '#1B3B2B',
                }}
              >
                <img
                  src={activePhoto.image}
                  alt={activePhoto.caption}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>

              <div
                className="font-script"
                style={{
                  textAlign: 'center',
                  color: '#1B3B2B',
                  fontSize: '1.9rem',
                  marginTop: 14,
                  lineHeight: 1.05,
                }}
              >
                {activePhoto.caption}
              </div>
              <div
                style={{
                  textAlign: 'center',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  color: '#465D4F',
                  marginTop: 6,
                }}
              >
                {lightboxIdx + 1} / {photos.length} · Ravo Kafe Hackney
              </div>
            </div>

            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((i) => (i + 1) % photos.length);
              }}
              style={{
                position: 'absolute',
                right: 16,
                width: 46,
                height: 46,
                borderRadius: '50%',
                border: '1.5px solid rgba(242,240,230,0.4)',
                backgroundColor: 'rgba(27,59,43,0.85)',
                color: '#F2F0E6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 2,
              }}
            >
              <ChevronRight size={24} />
            </button>
          </div>
        )}

        <style>{`
          @media (max-width: 1020px) {
            .corner-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>
      <WaveDivider topColor="#1B3B2B" bottomColor="#D7DEC3" flip />
    </>
  );
}
