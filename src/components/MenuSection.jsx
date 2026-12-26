import React, { useState } from 'react';
import { Leaf, Plus } from 'lucide-react';
import { MENU_ITEMS, MENU_TABS } from '../data/cafeData';
import { DrinkArtwork } from './RavoArtwork';

export function MenuSection({ onAddToCart }) {
  const [activeTab, setActiveTab] = useState('Hot');
  const items = MENU_ITEMS[activeTab] || MENU_ITEMS.Hot;

  const getCardColors = (variant) => {
    switch (variant) {
      case 'dark':
        return {
          bg: '#1B3B2B',
          text: '#F2F0E6',
          muted: 'rgba(242, 240, 230, 0.8)',
          tagBorder: 'rgba(242, 240, 230, 0.35)',
          btnClass: 'btn-cream',
        };
      case 'amber':
        return {
          bg: '#E1A143',
          text: '#1B3B2B',
          muted: 'rgba(27, 59, 43, 0.85)',
          tagBorder: 'rgba(27, 59, 43, 0.36)',
          btnClass: 'btn-cream',
        };
      case 'sage':
      default:
        return {
          bg: '#D5DEC4',
          text: '#1B3B2B',
          muted: 'rgba(27, 59, 43, 0.82)',
          tagBorder: 'rgba(27, 59, 43, 0.3)',
          btnClass: 'btn-primary',
        };
    }
  };

  return (
    <section
      id="menu"
      className="bg-oat-beans"
      style={{
        paddingTop: 'clamp(56px, 6vw, 84px)',
        paddingBottom: 'clamp(64px, 7vw, 96px)',
      }}
    >
      <div className="container reveal">
        {/* Section Header + Segmented Pill Toggle */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 24,
            marginBottom: 'clamp(88px, 9vw, 118px)',
          }}
        >
          <div>
            <div
              className="script-eyebrow script-eyebrow--underline"
              style={{ fontSize: '1.75rem', marginBottom: 10 }}
            >
              fresh off the bar
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.8rem, 5.2vw, 4.4rem)',
                color: '#1B3B2B',
                margin: 0,
              }}
            >
              The line-up
            </h2>
          </div>

          {/* Hot / Iced / Bakes Toggle */}
          <div
            role="tablist"
            aria-label="Menu categories"
            style={{
              display: 'inline-flex',
              padding: 5,
              borderRadius: 999,
              border: '1.5px solid #1B3B2B',
              backgroundColor: '#E5E7D9',
              gap: 5,
            }}
          >
            {MENU_TABS.map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: '12px clamp(20px, 2.5vw, 34px)',
                    borderRadius: 999,
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 700,
                    fontSize: '1.04rem',
                    backgroundColor: active ? '#1B3B2B' : 'transparent',
                    color: active ? '#F2F0E6' : '#1B3B2B',
                    transition: 'background-color 0.2s ease, color 0.2s ease, transform 0.16s ease',
                  }}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Product Cards */}
        <div
          key={activeTab}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            rowGap: 88,
            columnGap: 32,
            marginBottom: 42,
          }}
        >
          {items.map((item, idx) => {
            const c = getCardColors(item.variant);
            return (
              <article
                key={item.id}
                className="menu-card swap-in"
                style={{
                  '--d': `${idx * 95}ms`,
                  position: 'relative',
                  backgroundColor: c.bg,
                  color: c.text,
                  borderRadius: 28,
                  padding: '128px 34px 34px 34px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: 390,
                  boxShadow: '0 16px 34px rgba(27, 59, 43, 0.12)',
                }}
              >
                {/* Overhanging Drink/Pastry Artwork */}
                <div
                  className="menu-card-art"
                  style={{
                    position: 'absolute',
                    top: -88,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 245,
                    height: 224,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    pointerEvents: 'none',
                  }}
                >
                  <DrinkArtwork type={item.artwork} size={236} />
                </div>

                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      gap: 12,
                      marginBottom: 12,
                    }}
                  >
                    <h3
                      className="font-display"
                      style={{
                        fontSize: 'clamp(1.8rem, 2.2vw, 2.1rem)',
                        margin: 0,
                        color: c.text,
                      }}
                    >
                      {item.name}
                    </h3>
                    <span
                      style={{
                        fontSize: '1.04rem',
                        fontWeight: 800,
                        opacity: 0.88,
                        flexShrink: 0,
                      }}
                    >
                      £{item.price.toFixed(2)}
                    </span>
                  </div>

                  <p
                    style={{
                      fontSize: '1.04rem',
                      lineHeight: 1.56,
                      color: c.muted,
                      margin: '0 0 22px 0',
                    }}
                  >
                    {item.description}
                  </p>

                  {/* Tags */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 10,
                      marginBottom: 28,
                    }}
                  >
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase',
                          padding: '6px 15px',
                          borderRadius: 999,
                          border: `1.5px solid ${c.tagBorder}`,
                          color: c.text,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    className={c.btnClass}
                    onClick={() =>
                      onAddToCart({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        category: activeTab,
                      })
                    }
                    style={{ padding: '13px 26px', fontSize: '0.98rem' }}
                  >
                    <Plus size={16} strokeWidth={2.6} /> Add to order
                  </button>
                </div>

                {/* Tilted Sticker Badge */}
                {item.badge && (
                  <div
                    style={{
                      position: 'absolute',
                      right: 22,
                      bottom: -14,
                      backgroundColor: '#E1A143',
                      color: '#1B3B2B',
                      borderRadius: 999,
                      padding: '6px 18px',
                      fontFamily: 'var(--font-script)',
                      fontWeight: 700,
                      fontSize: '1.24rem',
                      transform: 'rotate(-7deg)',
                      boxShadow: '0 6px 14px rgba(0,0,0,0.22)',
                    }}
                  >
                    {item.badge.toLowerCase()}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Bottom Oat Note */}
        <p
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 9,
            fontSize: '0.98rem',
            fontWeight: 600,
            color: '#2F483A',
            margin: 0,
          }}
        >
          <Leaf size={17} color="#1B3B2B" />
          Oat, almond, or soy is always welcome, never extra. Ask us about beans
          anytime.
        </p>
      </div>
    </section>
  );
}
