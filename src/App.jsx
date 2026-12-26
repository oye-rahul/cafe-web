import React, { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeRibbons } from './components/MarqueeRibbons';
import { MenuSection } from './components/MenuSection';
import { ComparisonSection } from './components/ComparisonSection';
import { MoodSection } from './components/MoodSection';
import { BeansSection } from './components/BeansSection';
import { CornerSection } from './components/CornerSection';
import { VisitSection } from './components/VisitSection';
import { ClubAndFooter } from './components/ClubAndFooter';
import { OrderDrawer } from './components/OrderDrawer';
import { EventModal } from './components/EventModal';
import { useScrollReveal } from './hooks/useScrollReveal';

const CART_STORAGE_KEY = 'ravo-kafe-cart-v1';

function loadInitialCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState(loadInitialCart);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [activeEvent, setActiveEvent] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useScrollReveal();

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota / privacy errors
    }
  }, [cart]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`Added ${product.name} to your order`);
  };

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCart((prev) =>
        prev.map((item) => (item.id === id ? { ...item, qty } : item))
      );
    }
  };

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div>
      <Navbar cartCount={totalCount} onOpenOrder={() => setIsOrderOpen(true)} />

      <main>
        <HeroSection onOpenOrder={() => setIsOrderOpen(true)} />
        <MarqueeRibbons />
        <MenuSection onAddToCart={handleAddToCart} />
        <ComparisonSection />
        <MoodSection onAddToCart={handleAddToCart} />
        <BeansSection onAddToCart={handleAddToCart} />
        <CornerSection onOpenEventModal={(ev) => setActiveEvent(ev)} />
        <VisitSection
          onOpenOrder={() => setIsOrderOpen(true)}
          onShowToast={showToast}
        />
      </main>

      <ClubAndFooter onShowToast={showToast} />

      <OrderDrawer
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
        cart={cart}
        onAddToCart={handleAddToCart}
        onUpdateQty={handleUpdateQty}
        onClearCart={() => setCart([])}
      />

      <EventModal
        event={activeEvent}
        onClose={() => setActiveEvent(null)}
        onShowToast={showToast}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="toast-pill"
          style={{
            position: 'fixed',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 140,
            backgroundColor: '#1B3B2B',
            color: '#F2F0E6',
            border: '1.5px solid #E1A143',
            borderRadius: 999,
            padding: '11px 22px',
            fontSize: '0.88rem',
            fontWeight: 700,
            boxShadow: '0 14px 32px rgba(0,0,0,0.32)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            maxWidth: 'calc(100vw - 24px)',
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{toast}</span>
          {totalCount > 0 && !isOrderOpen && (
            <button
              type="button"
              onClick={() => {
                setToast(null);
                setIsOrderOpen(true);
              }}
              style={{
                backgroundColor: '#E1A143',
                color: '#1B3B2B',
                border: 'none',
                borderRadius: 999,
                padding: '5px 12px',
                fontWeight: 800,
                fontSize: '0.76rem',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              View bag ({totalCount})
            </button>
          )}
        </div>
      )}
    </div>
  );
}
