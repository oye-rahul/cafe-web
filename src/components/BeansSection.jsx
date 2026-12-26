import React, { useState } from 'react';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { BEAN_ORIGINS, GRIND_OPTIONS } from '../data/cafeData';
import {
  CoffeeBagIllustration,
  CoffeeBean,
  RotatingStamp,
  WaveDivider,
} from './RavoArtwork';

export function BeansSection({ onAddToCart }) {
  const [selectedOriginId, setSelectedOriginId] = useState('brasil');
  const [selectedGrind, setSelectedGrind] = useState('Espresso');

  const selectedOrigin =
    BEAN_ORIGINS.find((o) => o.id === selectedOriginId) || BEAN_ORIGINS[0];

  return (
    <>
      <WaveDivider topColor="#D7DEC3" bottomColor="#F2F0E6" />
      <section
        id="beans"
        className="bg-oat-beans"
        style={{
          paddingTop: 'clamp(64px, 6vw, 88px)',
          paddingBottom: 'clamp(72px, 7vw, 100px)',
        }}
      >
        <div
          className="container reveal beans-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.05fr',
            alignItems: 'center',
            gap: 'clamp(36px, 5vw, 60px)',
          }}
        >
          {/* Left: Craft Bag Visual */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 'clamp(360px, 44vw, 480px)',
            }}
          >
            {/* Dark Green Circle Backdrop tinted subtly by selected origin */}
            <div
              style={{
                width: 'min(420px, 80vw)',
                height: 'min(420px, 80vw)',
                borderRadius: '50%',
                backgroundColor: selectedOrigin.bagColor || '#1B3B2B',
                boxShadow: '0 26px 52px rgba(27, 59, 43, 0.24)',
                transition: 'background-color 0.35s ease',
              }}
            />

            {/* Coffee Pouch */}
            <div
              key={selectedOriginId}
              className="drink-bounce"
              style={{
                position: 'absolute',
                width: 'min(365px, 70vw)',
                height: 'min(400px, 76vw)',
                zIndex: 2,
              }}
            >
              <CoffeeBagIllustration origin={selectedOrigin} />
            </div>

            {/* Rotating Seal Top-Left */}
            <div style={{ position: 'absolute', top: 6, left: '6%', zIndex: 4 }}>
              <RotatingStamp
                text="SINGLE ORIGIN • SELO DE ORIGEM • "
                bg="#D7DEC3"
                fg="#1B3B2B"
                size={114}
              />
            </div>

            {/* Loose Coffee Beans */}
            <div
              className="float-slow"
              style={{ position: 'absolute', top: 28, right: '11%', zIndex: 3 }}
            >
              <CoffeeBean size={28} rotate={-18} />
            </div>
            <div
              className="float-fast"
              style={{ position: 'absolute', bottom: 32, left: '9%', zIndex: 3 }}
            >
              <CoffeeBean size={30} rotate={32} />
            </div>

            {/* Handwritten Note Tag */}
            <div
              style={{
                position: 'absolute',
                right: '4%',
                bottom: 24,
                transform: 'rotate(-4deg)',
                backgroundColor: '#FAF8F1',
                border: '1.5px solid #1B3B2B',
                borderRadius: 8,
                padding: '10px 16px',
                boxShadow: '0 8px 18px rgba(27,59,43,0.16)',
                zIndex: 5,
              }}
            >
              <span
                className="font-script"
                style={{
                  fontSize: 'clamp(1.12rem, 1.6vw, 1.32rem)',
                  color: '#1B3B2B',
                  lineHeight: 1.05,
                  display: 'block',
                }}
              >
                roast date on
                <br />
                every single bag
              </span>
            </div>
          </div>

          {/* Right: Passport Selector */}
          <div>
            <div
              className="script-eyebrow script-eyebrow--underline"
              style={{ fontSize: '1.75rem', marginBottom: 10 }}
            >
              take the beans home
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.8rem, 5.2vw, 4.5rem)',
                color: '#1B3B2B',
                margin: '0 0 16px 0',
              }}
            >
              Every bag has
              <br />a passport.
            </h2>
            <p
              style={{
                fontSize: 'clamp(0.98rem, 1.3vw, 1.08rem)',
                lineHeight: 1.6,
                color: '#2F483A',
                margin: '0 0 28px 0',
              }}
            >
              Our Sello de Origen seal tells you where the beans grew, who grew
              them, and the exact week we roasted them. No mystery blends. Ever.
            </p>

            {/* 3 Origin Cards */}
            <div
              className="origins-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 14,
                marginBottom: 20,
              }}
            >
              {BEAN_ORIGINS.map((origin) => {
                const active = origin.id === selectedOriginId;
                return (
                  <button
                    key={origin.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedOriginId(origin.id)}
                    style={{
                      position: 'relative',
                      textAlign: 'left',
                      padding: '16px 18px',
                      borderRadius: 14,
                      border: active
                        ? '2px solid #E1A143'
                        : '1.5px dashed rgba(27,59,43,0.28)',
                      backgroundColor: active ? '#1B3B2B' : '#DFE5CD',
                      color: active ? '#F2F0E6' : '#1B3B2B',
                      cursor: 'pointer',
                      transform: active ? 'translateY(-2px)' : 'none',
                      boxShadow: active
                        ? '0 10px 22px rgba(27, 59, 43, 0.2)'
                        : 'none',
                      transition: 'all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          border: '1.5px solid rgba(225, 161, 67, 0.7)',
                        }}
                      />
                    )}
                    <div
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        letterSpacing: '0.1em',
                        opacity: 0.72,
                        marginBottom: 4,
                      }}
                    >
                      ORIGIN
                    </div>
                    <div
                      className="font-display"
                      style={{ fontSize: '1.45rem', marginBottom: 3 }}
                    >
                      {origin.country}
                    </div>
                    <div
                      style={{
                        fontSize: '0.88rem',
                        opacity: 0.8,
                        marginBottom: 12,
                      }}
                    >
                      {origin.region}
                    </div>
                    {/* 5 Bean Intensity Dots */}
                    <div style={{ display: 'flex', gap: 4 }}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <span
                          key={n}
                          style={{
                            width: 10,
                            height: 12,
                            borderRadius: 999,
                            backgroundColor:
                              n <= origin.intensity
                                ? active
                                  ? '#E1A143'
                                  : '#1B3B2B'
                                : active
                                ? 'rgba(242,240,230,0.22)'
                                : 'rgba(27,59,43,0.2)',
                          }}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Tasting Notes / Roast / Best For Bar */}
            <div
              key={`notes-${selectedOriginId}`}
              className="tasting-bar swap-in"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 16,
                backgroundColor: '#E8E7DC',
                borderRadius: 14,
                padding: '16px 20px',
                marginBottom: 22,
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    color: '#465D4F',
                    marginBottom: 4,
                  }}
                >
                  TASTES LIKE
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1B3B2B' }}>
                  {selectedOrigin.tastingNotes}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    color: '#465D4F',
                    marginBottom: 4,
                  }}
                >
                  ROAST
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1B3B2B' }}>
                  {selectedOrigin.roast}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    color: '#465D4F',
                    marginBottom: 4,
                  }}
                >
                  BEST FOR
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1B3B2B' }}>
                  {selectedOrigin.bestFor}
                </div>
              </div>
            </div>

            {/* Grind Selector */}
            <div style={{ marginBottom: 26 }}>
              <div
                style={{
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  color: '#465D4F',
                  marginBottom: 10,
                }}
              >
                GRIND
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {GRIND_OPTIONS.map((grind) => {
                  const active = grind === selectedGrind;
                  return (
                    <button
                      key={grind}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedGrind(grind)}
                      style={{
                        padding: '10px 20px',
                        borderRadius: 999,
                        border: '1.5px solid #1B3B2B',
                        backgroundColor: active ? '#1B3B2B' : 'transparent',
                        color: active ? '#F2F0E6' : '#1B3B2B',
                        fontSize: '0.94rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 0.16s ease',
                      }}
                    >
                      {grind}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bag CTA Row */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <button
                type="button"
                className="btn-primary"
                style={{ padding: '15px 30px', fontSize: '1.02rem' }}
                onClick={() =>
                  onAddToCart({
                    id: `bag-${selectedOrigin.id}-${selectedGrind}`,
                    name: `${selectedOrigin.country} (${selectedGrind})`,
                    price: selectedOrigin.price,
                    category: '250g Roast Bag',
                  })
                }
              >
                <ShoppingBag size={18} /> Add a bag • £
                {selectedOrigin.price.toFixed(2)}
              </button>

              <a
                href="#club"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.98rem',
                  fontWeight: 700,
                  color: '#1B3B2B',
                  textDecoration: 'none',
                  borderBottom: '2px solid #E1A143',
                  paddingBottom: 2,
                }}
              >
                Or get a fresh bag every two weeks <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 980px) {
            .beans-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </section>
    </>
  );
}
