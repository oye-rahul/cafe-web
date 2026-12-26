import React, { useState } from 'react';
import { Plus, Shuffle } from 'lucide-react';
import { MOOD_OPTIONS } from '../data/cafeData';
import { DrinkArtwork } from './RavoArtwork';

function PillBeanIcon({ active }) {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <g transform="translate(10,10) rotate(24)">
        <ellipse
          cx="0"
          cy="0"
          rx="6"
          ry="8.2"
          fill={active ? '#E1A143' : '#1B3B2B'}
        />
        <path
          d="M0 -7 C-2.2 -2.2, 2.2 2.2, 0 7"
          stroke={active ? '#1B3B2B' : '#F2F0E6'}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function MoodSection({ onAddToCart }) {
  const [selectedId, setSelectedId] = useState('half-asleep');
  const [spinCount, setSpinCount] = useState(0);
  const activeMood =
    MOOD_OPTIONS.find((m) => m.id === selectedId) || MOOD_OPTIONS[0];

  const handleSurprise = () => {
    const others = MOOD_OPTIONS.filter((m) => m.id !== selectedId);
    const random = others[Math.floor(Math.random() * others.length)];
    setSpinCount((c) => c + 1);
    setSelectedId(random.id);
  };

  return (
    <section
      id="moods"
      className="bg-sage-beans"
      style={{
        paddingTop: 'clamp(64px, 6vw, 88px)',
        paddingBottom: 'clamp(72px, 7vw, 102px)',
      }}
    >
      <div
        className="container mood-grid reveal"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          alignItems: 'center',
          gap: 'clamp(36px, 5vw, 56px)',
        }}
      >
        {/* Left: Mood Selector */}
        <div>
          <div
            className="script-eyebrow script-eyebrow--underline"
            style={{ fontSize: '1.8rem', marginBottom: 12 }}
          >
            can&apos;t decide?
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(3rem, 5.6vw, 4.9rem)',
              lineHeight: 0.96,
              color: '#1B3B2B',
              margin: '0 0 18px 0',
            }}
          >
            What&apos;s your
            <br />
            coffee mood?
          </h2>
          <p
            style={{
              fontSize: 'clamp(1rem, 1.3vw, 1.15rem)',
              color: '#2F483A',
              margin: '0 0 30px 0',
            }}
          >
            Tap how you feel today and we&apos;ll pour your match.
          </p>

          <div
            className="mood-pills-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, max-content)',
              gap: 14,
              marginBottom: 26,
            }}
          >
            {MOOD_OPTIONS.map((mood) => {
              const active = mood.id === selectedId;
              return (
                <button
                  key={mood.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(mood.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    padding: '13px 22px',
                    borderRadius: 999,
                    border: '1.5px solid #1B3B2B',
                    backgroundColor: active ? '#1B3B2B' : '#F2F0E6',
                    color: active ? '#F2F0E6' : '#1B3B2B',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 700,
                    fontSize: '0.98rem',
                    cursor: 'pointer',
                    boxShadow: active ? '0 6px 14px rgba(27,59,43,0.24)' : 'none',
                    transform: active ? 'translateY(-1px)' : 'none',
                    transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <PillBeanIcon active={active} />
                  {mood.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleSurprise}
            className="btn-outline"
            style={{ padding: '14px 28px', fontSize: '1.02rem' }}
          >
            <Shuffle
              size={17}
              style={{
                transform: `rotate(${spinCount * 180}deg)`,
                transition: 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
              }}
            />{' '}
            Surprise me
          </button>
        </div>

        {/* Right: Featured Drink Match Card */}
        <div style={{ paddingTop: 94 }}>
          <div
            style={{
              position: 'relative',
              maxWidth: 610,
              marginLeft: 'auto',
              backgroundColor: '#1B3B2B',
              color: '#F2F0E6',
              borderRadius: 30,
              padding: '154px clamp(26px, 4vw, 42px) 42px',
              boxShadow: '0 26px 54px rgba(17, 38, 28, 0.28)',
            }}
          >
            {/* Overhanging Drink Glass */}
            <div
              key={`art-${activeMood.id}`}
              className="drink-bounce"
              style={{
                position: 'absolute',
                top: -124,
                left: '50%',
                marginLeft: -122.5,
                width: 245,
                height: 245,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
              }}
            >
              <DrinkArtwork type={activeMood.artwork} size={238} />
            </div>

            {/* Top-right Circular Amber Badge */}
            <div
              style={{
                position: 'absolute',
                top: 26,
                right: 26,
                width: 90,
                height: 90,
                padding: '0 8px',
                borderRadius: '50%',
                backgroundColor: '#E1A143',
                color: '#1B3B2B',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                fontFamily: 'var(--font-script)',
                fontWeight: 700,
                fontSize: '1.26rem',
                lineHeight: 0.98,
                transform: 'rotate(-8deg)',
                boxShadow: '0 8px 18px rgba(0,0,0,0.24)',
              }}
            >
              {activeMood.badge.toLowerCase()}
            </div>

            <div key={`info-${activeMood.id}`} className="swap-in">
              <div
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  letterSpacing: '0.14em',
                  color: 'rgba(242, 240, 230, 0.72)',
                  marginBottom: 10,
                  textTransform: 'uppercase',
                }}
              >
                YOUR MOOD: {activeMood.label.toUpperCase()}
              </div>

              <h3
                className="font-display"
                style={{
                  fontSize: 'clamp(2.5rem, 4.4vw, 3.8rem)',
                  color: '#F2F0E6',
                  margin: '0 0 14px 0',
                }}
              >
                {activeMood.drink}
              </h3>

              <p
                style={{
                  fontSize: 'clamp(1rem, 1.3vw, 1.12rem)',
                  lineHeight: 1.56,
                  color: 'rgba(242, 240, 230, 0.88)',
                  margin: '0 0 24px 0',
                }}
              >
                {activeMood.description}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 10,
                  marginBottom: 30,
                }}
              >
                {activeMood.tags.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      padding: '6px 16px',
                      borderRadius: 999,
                      border: '1.5px solid rgba(242, 240, 230, 0.35)',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="btn-cream"
                style={{ padding: '16px 32px', fontSize: '1.08rem' }}
                onClick={() =>
                  onAddToCart({
                    id: `mood-${activeMood.id}`,
                    name: activeMood.drink,
                    price: activeMood.price,
                    category: `Mood: ${activeMood.label}`,
                  })
                }
              >
                <Plus size={18} strokeWidth={2.5} /> Order this mood
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1080px) {
          .mood-grid {
            grid-template-columns: 1fr !important;
          }
          .mood-pills-grid {
            grid-template-columns: repeat(auto-fit, minmax(150px, max-content)) !important;
          }
        }
      `}</style>
    </section>
  );
}
