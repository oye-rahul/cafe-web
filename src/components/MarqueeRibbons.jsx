import React from 'react';

const AMBER_ITEMS = [
  'SMALL BATCH',
  'BIG MOOD',
  'ROASTED WEEKLY',
  'DOGS WELCOME',
  'OAT FRIENDLY',
  'PASTEL DE NATA',
];

const GREEN_ITEMS = [
  'FLAT WHITE',
  'PISTACHIO CLOUD',
  'COLD BREW',
  'PASTEL DE NATA',
  'PÃO DE QUEIJO',
  'THE RAVO LATTE',
];

function RibbonTrack({ items, textColor, beanColor }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <>
      {repeated.map((label, idx) => (
        <span
          key={idx}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 20,
            paddingRight: 20,
            fontFamily: 'Fraunces, Georgia, serif',
            fontWeight: 900,
            fontSize: '1.02rem',
            letterSpacing: '0.07em',
            color: textColor,
            whiteSpace: 'nowrap',
          }}
        >
          <span>{label}</span>
          <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
            <g transform="translate(10,10) rotate(25)">
              <ellipse cx="0" cy="0" rx="6" ry="8" fill={beanColor} />
              <path
                d="M0 -7 C-2 -2, 2 2, 0 7"
                stroke={textColor}
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </svg>
        </span>
      ))}
    </>
  );
}

export function MarqueeRibbons() {
  return (
    <div
      className="marquee-wrapper"
      style={{
        position: 'relative',
        height: 98,
        background: 'linear-gradient(to bottom, #D7DEC3 50%, #F2F0E6 50%)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      aria-hidden="true"
    >
      {/* Back Amber Ribbon */}
      <div
        style={{
          position: 'absolute',
          left: '-4%',
          right: '-4%',
          height: 42,
          backgroundColor: '#E1A143',
          transform: 'rotate(1.4deg)',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          boxShadow: '0 4px 14px rgba(27,59,43,0.16)',
        }}
      >
        <div className="animate-marquee-right">
          <RibbonTrack items={AMBER_ITEMS} textColor="#1B3B2B" beanColor="#1B3B2B" />
        </div>
      </div>

      {/* Front Forest Green Ribbon */}
      <div
        style={{
          position: 'absolute',
          left: '-4%',
          right: '-4%',
          height: 44,
          backgroundColor: '#1B3B2B',
          transform: 'rotate(-1.5deg)',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          boxShadow: '0 8px 20px rgba(14,32,23,0.28)',
        }}
      >
        <div className="animate-marquee-left">
          <RibbonTrack items={GREEN_ITEMS} textColor="#F2F0E6" beanColor="#E1A143" />
        </div>
      </div>
    </div>
  );
}
