import React, { useEffect, useState } from 'react';
import { MapPin, Menu, ShoppingBag, X } from 'lucide-react';
import { RavoLogo } from './RavoArtwork';
import { getLondonOpenStatus } from '../utils/hours';

const NAV_LINKS = [
  ['Menu', '#menu'],
  ['Moods', '#moods'],
  ['Beans', '#beans'],
  ['The Corner', '#corner'],
  ['Visit', '#visit'],
];

export function Navbar({ cartCount, onOpenOrder }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeHash, setActiveHash] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const status = getLondonOpenStatus();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

      let current = '';
      for (const [, href] of NAV_LINKS) {
        const el = document.querySelector(href);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) current = href;
        }
      }
      setActiveHash(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 60,
        backgroundColor: scrolled
          ? 'rgba(215, 222, 195, 0.96)'
          : 'rgba(215, 222, 195, 0.9)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: scrolled
          ? '1px solid rgba(27, 59, 43, 0.16)'
          : '1px solid rgba(27, 59, 43, 0.08)',
        boxShadow: scrolled ? '0 8px 24px rgba(27, 59, 43, 0.08)' : 'none',
        transition: 'background-color 0.2s ease, box-shadow 0.25s ease, border-color 0.2s ease',
      }}
    >
      {/* Subtle Amber Reading Progress Bar */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: 3,
          width: `${progress}%`,
          backgroundColor: '#E1A143',
          transition: 'width 0.08s linear',
          zIndex: 2,
        }}
      />

      <div
        className="container"
        style={{
          height: scrolled ? 70 : 78,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          transition: 'height 0.22s ease',
        }}
      >
        <a
          href="#top"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            textDecoration: 'none',
            flexShrink: 0,
          }}
          aria-label="Ravo Kafe Home"
        >
          <RavoLogo size="sm" color="#1B3B2B" beanColor="#D7DEC3" />
        </a>

        <nav
          className="hide-mobile"
          aria-label="Main navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 32,
            fontSize: '0.98rem',
            fontWeight: 600,
          }}
        >
          {NAV_LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={`nav-link${activeHash === href ? ' nav-link--active' : ''}`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <a
            href="#visit"
            className="hide-mobile"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              padding: '9px 16px',
              borderRadius: 999,
              border: '1.5px solid rgba(27, 59, 43, 0.28)',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: '#1B3B2B',
              textDecoration: 'none',
              backgroundColor: 'rgba(242, 240, 230, 0.55)',
              transition: 'background-color 0.16s ease, border-color 0.16s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(242, 240, 230, 0.9)';
              e.currentTarget.style.borderColor = '#1B3B2B';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(242, 240, 230, 0.55)';
              e.currentTarget.style.borderColor = 'rgba(27, 59, 43, 0.28)';
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: status.isOpen ? '#2E8B57' : '#CC5A33',
              }}
            />
            <MapPin size={14} strokeWidth={2.4} />
            {status.navLabel}
          </a>

          <button
            type="button"
            onClick={onOpenOrder}
            className="btn-primary"
            style={{ padding: '10px 22px', fontSize: '0.94rem' }}
          >
            {cartCount > 0 ? (
              <>
                <ShoppingBag size={15} />
                Bag ({cartCount})
              </>
            ) : (
              'Order ahead'
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="show-mobile"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              border: '1.5px solid rgba(27, 59, 43, 0.3)',
              backgroundColor: 'rgba(242, 240, 230, 0.65)',
              color: '#1B3B2B',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="swap-in"
          style={{
            backgroundColor: '#1B3B2B',
            color: '#F2F0E6',
            borderTop: '1px solid rgba(242, 240, 230, 0.14)',
            padding: '18px 20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            boxShadow: '0 18px 34px rgba(13, 29, 21, 0.32)',
          }}
        >
          {NAV_LINKS.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="font-display"
              style={{
                color: activeHash === href ? '#E1A143' : '#F2F0E6',
                textDecoration: 'none',
                fontSize: '1.45rem',
                padding: '10px 6px',
                borderBottom: '1px dashed rgba(242, 240, 230, 0.16)',
              }}
            >
              {label}
            </a>
          ))}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              paddingTop: 12,
              fontSize: '0.9rem',
              color: 'rgba(242, 240, 230, 0.8)',
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: status.isOpen ? '#59C882' : '#CC5A33',
              }}
            />
            {status.badgeText} · 27 Larkspur Lane
          </div>
        </nav>
      )}
    </header>
  );
}
