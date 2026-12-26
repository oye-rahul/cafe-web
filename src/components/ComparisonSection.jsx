import React from 'react';
import { Check, X } from 'lucide-react';
import { COMPARISON_ROWS } from '../data/cafeData';
import { HeroCupIllustration, UsualCupIllustration, WaveDivider } from './RavoArtwork';

export function ComparisonSection() {
  return (
    <>
      <WaveDivider topColor="#F2F0E6" bottomColor="#1B3B2B" />
      <section
        className="bg-forest-beans"
        style={{
          paddingTop: 'clamp(56px, 6vw, 80px)',
          paddingBottom: 'clamp(68px, 7vw, 98px)',
          color: '#F2F0E6',
        }}
      >
        <div className="container reveal" style={{ maxWidth: 1200 }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <div
              className="script-eyebrow script-eyebrow--amber"
              style={{ fontSize: '1.75rem', marginBottom: 8 }}
            >
              let&apos;s be honest
            </div>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.6rem, 4.8vw, 4.2rem)',
                color: '#F2F0E6',
                margin: '0 0 14px 0',
              }}
            >
              Ravo vs. the usual
            </h2>
            <p
              style={{
                fontSize: 'clamp(0.96rem, 1.3vw, 1.08rem)',
                color: 'rgba(242, 240, 230, 0.82)',
                maxWidth: 560,
                margin: '0 auto',
                lineHeight: 1.56,
              }}
            >
              Same daily ritual. Different morning. Here&apos;s what changes when
              you walk through the green door.
            </p>
          </div>

          {/* Visual Showdown: Ravo Cup vs Usual Cup */}
          <div
            className="comparison-cup-row"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto 1fr',
              alignItems: 'center',
              gap: 24,
              maxWidth: 920,
              margin: '0 auto 44px auto',
            }}
          >
            {/* Ravo Side */}
            <div
              className="slide-left"
              style={{
                '--d': '60ms',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  width: 'min(210px, 32vw)',
                  height: 'min(270px, 42vw)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <HeroCupIllustration />
              </div>
              <span
                className="font-display"
                style={{
                  fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)',
                  color: '#F2F0E6',
                  marginTop: 14,
                }}
              >
                Ravo
              </span>
            </div>

            {/* VS Amber Badge */}
            <div
              className="vs-badge"
              style={{
                width: 84,
                height: 84,
                borderRadius: '50%',
                backgroundColor: '#E1A143',
                color: '#1B3B2B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontWeight: 900,
                fontSize: '1.65rem',
                boxShadow: '0 10px 26px rgba(0, 0, 0, 0.3)',
              }}
            >
              VS
            </div>

            {/* The Usual Side */}
            <div
              className="slide-right"
              style={{
                '--d': '60ms',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  height: 'min(270px, 42vw)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <UsualCupIllustration width={205} height={262} />
              </div>
              <span
                className="font-display"
                style={{
                  fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)',
                  color: 'rgba(242, 240, 230, 0.72)',
                  marginTop: 14,
                }}
              >
                The usual
              </span>
            </div>
          </div>

          {/* 5 Comparison Rows */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              maxWidth: 960,
              margin: '0 auto',
            }}
          >
            {COMPARISON_ROWS.map((row, idx) => (
              <div
                key={idx}
                className="comparison-row"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr auto 1fr',
                  alignItems: 'center',
                  gap: 18,
                }}
              >
                {/* Ravo Pill */}
                <div
                  className="comparison-pill-ravo slide-left"
                  style={{
                    '--d': `${120 + idx * 80}ms`,
                    backgroundColor: '#D7DEC3',
                    color: '#1B3B2B',
                    borderRadius: 999,
                    padding: '14px 22px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    fontSize: 'clamp(0.92rem, 1.15vw, 1.03rem)',
                    fontWeight: 700,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.18)',
                  }}
                >
                  <span
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      backgroundColor: '#1B3B2B',
                      color: '#F2F0E6',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Check size={15} strokeWidth={3} />
                  </span>
                  <span>{row.ravo}</span>
                </div>

                {/* Tiny bean divider */}
                <svg
                  className="comparison-bean-sep"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <g transform="translate(10,10) rotate(22)">
                    <ellipse cx="0" cy="0" rx="5.5" ry="7.5" fill="rgba(242,240,230,0.34)" />
                    <path
                      d="M0 -6 C-2 -2, 2 2, 0 6"
                      stroke="#1B3B2B"
                      strokeWidth="1.4"
                      fill="none"
                    />
                  </g>
                </svg>

                {/* Usual Pill */}
                <div
                  className="slide-right"
                  style={{
                    '--d': `${120 + idx * 80}ms`,
                    backgroundColor: 'rgba(18, 41, 29, 0.45)',
                    color: 'rgba(242, 240, 230, 0.78)',
                    borderRadius: 999,
                    border: '1px dashed rgba(242, 240, 230, 0.28)',
                    padding: '14px 22px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    fontSize: 'clamp(0.92rem, 1.15vw, 1.01rem)',
                    fontWeight: 500,
                  }}
                >
                  <span
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      backgroundColor: '#CC5A33',
                      color: '#FFFFFF',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <X size={15} strokeWidth={3} />
                  </span>
                  <span>{row.usual}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <WaveDivider topColor="#1B3B2B" bottomColor="#D7DEC3" flip />
    </>
  );
}
