import React from 'react';
import { ArrowRight, Clock, Copy, MapPin } from 'lucide-react';
import { RotatingStamp } from './RavoArtwork';
import { SHOP_HOURS, getLondonOpenStatus } from '../utils/hours';

export function VisitSection({ onOpenOrder, onShowToast }) {
  const status = getLondonOpenStatus();

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      onShowToast?.(`Copied ${label} to clipboard`);
    } catch {
      onShowToast?.(`${label}: ${text}`);
    }
  };

  return (
    <section
      id="visit"
      className="bg-sage-beans"
      style={{
        paddingTop: 'clamp(64px, 7vw, 88px)',
        paddingBottom: 'clamp(76px, 8vw, 102px)',
      }}
    >
      <div
        className="container visit-grid reveal"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.04fr',
          alignItems: 'center',
          gap: 'clamp(36px, 5vw, 64px)',
        }}
      >
        {/* Left: Arched Storefront Photo */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div style={{ position: 'relative', width: '100%', maxWidth: 540 }}>
            {/* Amber Offset Shadow Frame */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transform: 'translate(12px, 12px)',
                borderRadius: '280px 280px 18px 18px',
                backgroundColor: '#E1A143',
                zIndex: 0,
              }}
            />

            {/* Storefront Arch */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                borderRadius: '280px 280px 18px 18px',
                border: '3px solid #1B3B2B',
                overflow: 'hidden',
                aspectRatio: '4 / 4.4',
                backgroundColor: '#1B3B2B',
              }}
            >
              <img
                src="/images/storefront.jpg"
                alt="Ravo Kafe green storefront in Hackney"
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.035)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              />
            </div>

            {/* Rotating Open Daily Stamp */}
            <div
              style={{
                position: 'absolute',
                top: 8,
                right: -18,
                zIndex: 3,
              }}
            >
              <RotatingStamp
                text="COME ON IN • KETTLE'S ON • "
                bg="#E1A143"
                fg="#1B3B2B"
                size={116}
              />
            </div>
          </div>
        </div>

        {/* Right: Location & Hours */}
        <div>
          <div
            className="script-eyebrow script-eyebrow--underline"
            style={{ fontSize: '1.8rem', marginBottom: 10 }}
          >
            pull up a chair
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(3rem, 5.5vw, 4.7rem)',
              lineHeight: 0.96,
              color: '#1B3B2B',
              margin: '0 0 16px 0',
            }}
          >
            Find the
            <br />
            green door.
          </h2>
          <p
            style={{
              fontSize: 'clamp(1rem, 1.3vw, 1.12rem)',
              lineHeight: 1.58,
              color: '#2F483A',
              margin: '0 0 30px 0',
            }}
          >
            Look for the green shopfront on Larkspur Lane and follow the smell
            of warm pastel de nata.
          </p>

          {/* Address & Hours Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 20,
              marginBottom: 30,
            }}
          >
            {/* Address Card */}
            <div
              style={{
                backgroundColor: '#F2F0E6',
                borderRadius: 20,
                padding: '24px 24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                border: '1px solid rgba(27,59,43,0.12)',
                boxShadow: '0 10px 24px rgba(27,59,43,0.07)',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 16,
                  }}
                >
                  <span
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      backgroundColor: '#1B3B2B',
                      color: '#F2F0E6',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <MapPin size={16} />
                  </span>
                  <span
                    style={{
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      letterSpacing: '0.12em',
                      color: '#465D4F',
                    }}
                  >
                    ADDRESS
                  </span>
                </div>
                <div
                  style={{
                    fontSize: '1.04rem',
                    fontWeight: 700,
                    lineHeight: 1.55,
                    color: '#1B3B2B',
                    marginBottom: 22,
                  }}
                >
                  27 Larkspur Lane
                  <br />
                  Hackney, London E8 2PL
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Hackney+London+E8+2PL"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.98rem',
                  fontWeight: 700,
                  color: '#1B3B2B',
                  textDecoration: 'none',
                  borderBottom: '2px solid #E1A143',
                  width: 'fit-content',
                  paddingBottom: 2,
                }}
              >
                Get directions <ArrowRight size={15} />
              </a>
            </div>

            {/* Hours Card */}
            <div
              style={{
                backgroundColor: '#F2F0E6',
                borderRadius: 20,
                padding: '24px 24px',
                border: '1px solid rgba(27,59,43,0.12)',
                boxShadow: '0 10px 24px rgba(27,59,43,0.07)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 14,
                }}
              >
                <span
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    backgroundColor: '#1B3B2B',
                    color: '#F2F0E6',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Clock size={16} />
                </span>
                <span
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    color: '#465D4F',
                  }}
                >
                  HOURS
                </span>
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  backgroundColor: status.isOpen ? '#E5EAD7' : '#F3E3DC',
                  color: '#1B3B2B',
                  borderRadius: 999,
                  padding: '4px 12px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  marginBottom: 14,
                }}
              >
                <span
                  className={status.isOpen ? 'status-dot-live' : ''}
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: status.isOpen ? '#2E8B57' : '#CC5A33',
                  }}
                />
                {status.badgeText}
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 7,
                  fontSize: '0.94rem',
                }}
              >
                {Object.entries(SHOP_HOURS).map(([key, row]) => {
                  const isToday = status.dayKey === key;
                  return (
                    <div
                      key={key}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        backgroundColor: isToday ? '#1B3B2B' : 'transparent',
                        color: isToday ? '#F2F0E6' : '#1B3B2B',
                        borderRadius: 10,
                        padding: isToday ? '8px 12px' : '4px 12px',
                        fontWeight: isToday ? 700 : 600,
                      }}
                    >
                      <span>{row.label}</span>
                      <span>{row.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <button
              type="button"
              onClick={onOpenOrder}
              className="btn-primary"
              style={{ padding: '16px 32px', fontSize: '1.08rem' }}
            >
              Order ahead <ArrowRight size={19} />
            </button>

            <div
              style={{
                display: 'inline-flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 10,
                fontSize: '1rem',
                fontWeight: 600,
                color: '#1B3B2B',
              }}
            >
              <button
                type="button"
                onClick={() => handleCopy('020 7946 0182', 'phone number')}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: '#1B3B2B',
                  fontWeight: 700,
                  fontSize: '1rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  cursor: 'pointer',
                }}
              >
                020 7946 0182 <Copy size={13} opacity={0.6} />
              </button>
              <span style={{ opacity: 0.5 }}>·</span>
              <button
                type="button"
                onClick={() => handleCopy('hello@ravokafe.com', 'email')}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: '#1B3B2B',
                  fontWeight: 700,
                  fontSize: '1rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  cursor: 'pointer',
                }}
              >
                hello@ravokafe.com <Copy size={13} opacity={0.6} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .visit-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
