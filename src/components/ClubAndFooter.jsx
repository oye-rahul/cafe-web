import React, { useState } from 'react';
import { ArrowUp, CheckCircle2 } from 'lucide-react';
import { RavoLogo, WaveDivider } from './RavoArtwork';

export function ClubAndFooter({ onShowToast }) {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      onShowToast('Pop in a valid email address first!');
      return;
    }
    setJoined(true);
    onShowToast('Welcome to the Bean Club! Check your inbox for your free cup.');
    setEmail('');
  };

  return (
    <>
      <WaveDivider topColor="#D7DEC3" bottomColor="#1B3B2B" />
      <footer
        id="club"
        className="bg-forest-beans"
        style={{
          paddingTop: 'clamp(56px, 6vw, 76px)',
          paddingBottom: 42,
          color: '#F2F0E6',
        }}
      >
        <div className="container reveal">
          {/* Join the Bean Club Band */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              alignItems: 'end',
              gap: 44,
              paddingBottom: 56,
            }}
          >
            <div>
              <div
                className="script-eyebrow script-eyebrow--amber"
                style={{ fontSize: '1.8rem', marginBottom: 10 }}
              >
                psst, members only
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(2.9rem, 5.4vw, 4.6rem)',
                  color: '#F2F0E6',
                  margin: '0 0 14px 0',
                }}
              >
                Join the Bean Club.
              </h2>
              <p
                style={{
                  fontSize: '1.08rem',
                  lineHeight: 1.58,
                  color: 'rgba(242, 240, 230, 0.82)',
                  maxWidth: 520,
                  margin: 0,
                }}
              >
                A birthday coffee on us, first dibs on new roasts and zero spam.
                Pinky promise.
              </p>
            </div>

            <div>
              <label
                htmlFor="bean-club-email"
                style={{
                  display: 'block',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  color: 'rgba(242, 240, 230, 0.68)',
                  marginBottom: 12,
                }}
              >
                EMAIL ADDRESS
              </label>

              {joined ? (
                <div
                  className="swap-in"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    backgroundColor: 'rgba(225, 161, 67, 0.16)',
                    border: '1.5px solid #E1A143',
                    color: '#F2F0E6',
                    borderRadius: 999,
                    padding: '15px 24px',
                    fontSize: '1.02rem',
                    fontWeight: 700,
                  }}
                >
                  <CheckCircle2 size={20} color="#E1A143" />
                  You&apos;re in the Bean Club! Your welcome cup awaits.
                </div>
              ) : (
                <form
                  onSubmit={handleJoin}
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 14,
                  }}
                >
                  <input
                    id="bean-club-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-label="Email address"
                    style={{
                      flex: '1 1 240px',
                      minWidth: 0,
                      padding: '16px 24px',
                      borderRadius: 999,
                      border: '1.5px solid rgba(242, 240, 230, 0.34)',
                      backgroundColor: 'rgba(242, 240, 230, 0.06)',
                      color: '#F2F0E6',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '1.04rem',
                      outline: 'none',
                      transition: 'border-color 0.16s ease, background-color 0.16s ease',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = '#E1A143';
                      e.currentTarget.style.backgroundColor = 'rgba(242, 240, 230, 0.12)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(242, 240, 230, 0.34)';
                      e.currentTarget.style.backgroundColor = 'rgba(242, 240, 230, 0.06)';
                    }}
                  />
                  <button
                    type="submit"
                    className="btn-cream"
                    style={{ padding: '16px 32px', fontSize: '1.04rem' }}
                  >
                    Join the club
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Dashed Divider */}
          <hr
            style={{
              border: 'none',
              borderTop: '1px dashed rgba(242, 240, 230, 0.24)',
              margin: '0 0 54px 0',
            }}
          />

          {/* Main Footer Grid */}
          <div
            className="footer-main-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.35fr 1fr 1.1fr 1fr',
              gap: 40,
              alignItems: 'start',
              marginBottom: 54,
            }}
          >
            <div>
              <RavoLogo size="lg" color="#F2F0E6" beanColor="#1B3B2B" />
            </div>

            <div>
              <div
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  color: '#E1A143',
                  marginBottom: 16,
                }}
              >
                EXPLORE
              </div>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  fontSize: '1.05rem',
                }}
              >
                {[
                  ['Menu', '#menu'],
                  ['Moods', '#moods'],
                  ['Beans', '#beans'],
                  ['The corner', '#corner'],
                  ['Visit', '#visit'],
                ].map(([label, href]) => (
                  <li key={href}>
                    <a href={href} className="footer-link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  color: '#E1A143',
                  marginBottom: 16,
                }}
              >
                SAY HELLO
              </div>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  fontSize: '1.05rem',
                }}
              >
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="footer-link"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noreferrer"
                    className="footer-link"
                  >
                    TikTok
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@ravokafe.com" className="footer-link">
                    hello@ravokafe.com
                  </a>
                </li>
                <li>
                  <a href="tel:+442079460182" className="footer-link">
                    020 7946 0182
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  color: '#E1A143',
                  marginBottom: 16,
                }}
              >
                OPEN
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  fontSize: '1.02rem',
                  color: 'rgba(242, 240, 230, 0.88)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
                  <span>Mon–Fri</span>
                  <span>7:00–18:00</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
                  <span>Saturday</span>
                  <span>8:00–17:00</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
                  <span>Sunday</span>
                  <span>8:00–15:00</span>
                </div>
              </div>
            </div>
          </div>

          <style>{`
            @media (max-width: 900px) {
              .footer-main-grid {
                grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)) !important;
              }
            }
          `}</style>

          {/* Bottom Bar */}
          <div
            style={{
              borderTop: '1px solid rgba(242, 240, 230, 0.14)',
              paddingTop: 22,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              fontSize: '0.88rem',
              color: 'rgba(242, 240, 230, 0.68)',
            }}
          >
            <span>© 2026 Ravo Kafe</span>
            <span>Roasted with care, poured with warmth</span>
            <a
              href="#top"
              className="footer-link"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                color: '#F2F0E6',
                fontWeight: 700,
              }}
            >
              Back to top <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
