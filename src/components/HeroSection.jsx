import React, { useState } from 'react';
import { ArrowRight, Coffee, Flame, Heart, Sparkles } from 'lucide-react';
import { HeroCupIllustration, CoffeeBean, RotatingStamp } from './RavoArtwork';

export function HeroSection({ onOpenOrder }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      id="top"
      className="bg-sage-beans"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        paddingTop: 'clamp(36px, 4vw, 56px)',
        paddingBottom: 'clamp(48px, 6vw, 72px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        className="container hero-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(320px, 1.18fr) 1fr',
          alignItems: 'center',
          gap: 'clamp(28px, 4vw, 48px)',
        }}
      >
        {/* Left Copy */}
        <div style={{ maxWidth: 700 }}>
          <div
            className="hero-enter"
            style={{
              '--d': '0ms',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              backgroundColor: 'rgba(242, 240, 230, 0.88)',
              border: '1px solid rgba(27, 59, 43, 0.16)',
              borderRadius: 999,
              padding: '9px 20px',
              fontSize: 'clamp(0.88rem, 1.2vw, 1.02rem)',
              fontWeight: 700,
              color: '#1B3B2B',
              marginBottom: 26,
              boxShadow: '0 4px 12px rgba(27, 59, 43, 0.06)',
            }}
          >
            <Coffee size={18} strokeWidth={2.5} />
            Small-batch coffee • Hackney
          </div>

          <h1
            className="font-display hero-enter"
            style={{
              '--d': '90ms',
              fontSize: 'clamp(3.3rem, 7.2vw, 6.2rem)',
              lineHeight: 0.97,
              color: '#1B3B2B',
              margin: '0 0 18px 0',
            }}
          >
            Seriously
            <br />
            good coffee.
            <span
              className="float-fast"
              style={{
                display: 'inline-block',
                verticalAlign: 'middle',
                marginLeft: 12,
                transform: 'translateY(-4px)',
              }}
            >
              <CoffeeBean size={26} rotate={28} />
            </span>
          </h1>

          <div
            className="script-eyebrow script-eyebrow--underline hero-enter"
            style={{
              '--d': '200ms',
              fontSize: 'clamp(1.9rem, 3vw, 2.55rem)',
              marginBottom: 26,
            }}
          >
            Not so serious about the rest.
          </div>

          <p
            className="hero-enter"
            style={{
              '--d': '290ms',
              fontSize: 'clamp(1.05rem, 1.45vw, 1.25rem)',
              lineHeight: 1.56,
              color: '#2F483A',
              margin: '0 0 34px 0',
              maxWidth: 610,
            }}
          >
            Ethically sourced, roasted every morning, and poured with zero
            attitude. Grab a cup, a warm pastel de nata, and take your time.
          </p>

          <div
            className="hero-enter"
            style={{
              '--d': '380ms',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 16,
              marginBottom: 34,
            }}
          >
            <button
              type="button"
              onClick={onOpenOrder}
              className="btn-primary"
              style={{ padding: '16px 34px', fontSize: '1.1rem' }}
            >
              Order ahead <ArrowRight size={20} />
            </button>
            <a
              href="#visit"
              className="btn-outline"
              style={{ padding: '16px 34px', fontSize: '1.1rem' }}
            >
              Find the corner
            </a>
          </div>

          <div
            className="hero-enter"
            style={{
              '--d': '470ms',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px 28px',
              fontSize: 'clamp(0.92rem, 1.15vw, 1.04rem)',
              fontWeight: 600,
              color: '#2A4536',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Flame size={18} color="#C98829" /> Roasted every week
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={18} color="#1B3B2B" /> Oat milk no upcharge
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Heart size={18} color="#C98829" /> Dogs welcome
            </span>
          </div>
        </div>

        {/* Right Hero Composition */}
        <div
          className="hero-visual"
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: 'clamp(360px, 46vw, 540px)',
          }}
        >
          {/* Dark Green Arched Backdrop */}
          <div
            className="hero-arch-enter"
            style={{
              width: 'min(455px, 82vw)',
              height: 'min(520px, 94vw)',
              backgroundColor: '#1B3B2B',
              borderRadius: '240px 240px 22px 22px',
              position: 'relative',
              boxShadow: '0 26px 52px rgba(18, 40, 29, 0.25)',
            }}
          />

          {/* Hero Cup Image with subtle cursor parallax + drop-in */}
          <div
            className="hero-cup-enter"
            style={{
              position: 'absolute',
              width: 'min(350px, 68vw)',
              top: '50%',
              left: '50%',
              marginLeft: 'calc(min(350px, 68vw) / -2)',
              marginTop: 'calc(min(350px, 68vw) * -0.79)',
              zIndex: 3,
              pointerEvents: 'none',
            }}
          >
            <div
              className="float-slower"
              style={{
                transform: `translate(${tilt.x}px, ${tilt.y}px) rotate(${tilt.x * 0.25}deg)`,
                transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <HeroCupIllustration />
            </div>
          </div>

          {/* Floating Coffee Beans */}
          <div
            className="float-slow"
            style={{ position: 'absolute', top: 8, left: '58%', zIndex: 4 }}
          >
            <CoffeeBean size={24} rotate={-25} />
          </div>
          <div
            className="float-fast"
            style={{ position: 'absolute', top: '28%', left: '6%', zIndex: 4 }}
          >
            <CoffeeBean size={28} rotate={38} />
          </div>
          <div
            className="float-slow"
            style={{ position: 'absolute', top: '47%', right: '2%', zIndex: 4 }}
          >
            <CoffeeBean size={26} rotate={-14} />
          </div>
          <div
            className="float-fast"
            style={{ position: 'absolute', bottom: 6, right: '7%', zIndex: 4 }}
          >
            <CoffeeBean size={30} rotate={48} />
          </div>

          {/* Handwritten Sticker Note */}
          <div
            className="hero-sticker sticker-sway"
            style={{
              position: 'absolute',
              left: '0%',
              top: '52%',
              backgroundColor: '#FAF8F1',
              border: '1.5px solid #1B3B2B',
              borderRadius: 8,
              padding: '11px 18px',
              boxShadow: '0 8px 18px rgba(18,40,29,0.18)',
              zIndex: 5,
            }}
          >
            <div
              className="font-script"
              style={{
                fontSize: 'clamp(1.15rem, 1.8vw, 1.42rem)',
                lineHeight: 1.05,
                color: '#1B3B2B',
              }}
            >
              Fresh as heck,
              <br />
              go sip it.
            </div>
            <svg
              width="34"
              height="28"
              viewBox="0 0 28 24"
              aria-hidden="true"
              style={{
                position: 'absolute',
                right: -20,
                bottom: -20,
              }}
            >
              <path
                d="M2 2 Q 16 4, 22 20 M 16 17 L 22 21 L 25 14"
                stroke="#1B3B2B"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Rotating Circular Amber Stamp */}
          <div
            className="hero-badge-pop"
            style={{
              position: 'absolute',
              top: 6,
              right: '2%',
              zIndex: 5,
            }}
          >
            <RotatingStamp
              text="FRESH ROASTED • RAVO KAFE • "
              bg="#E1A143"
              fg="#1B3B2B"
              size={112}
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
          .hero-visual {
            margin-top: 16px;
          }
          .hero-sticker {
            left: 2% !important;
          }
        }
      `}</style>
    </section>
  );
}
