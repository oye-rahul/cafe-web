import React, { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';

const MILK_OPTIONS = ['Oat (free)', 'Almond (free)', 'Soy (free)', 'Whole'];
const PICKUP_TIMES = ['ASAP (8 mins)', 'In 15 mins', 'In 30 mins'];
const PAIRING_UPSELLS = [
  { id: 'pastel-de-nata', name: 'Pastel de Nata', price: 3.2, category: 'Bakes' },
  { id: 'pao-de-queijo', name: 'Pão de Queijo', price: 3.4, category: 'Bakes' },
];

export function OrderDrawer({
  isOpen,
  onClose,
  cart,
  onAddToCart,
  onUpdateQty,
  onClearCart,
}) {
  const [milk, setMilk] = useState('Oat (free)');
  const [pickup, setPickup] = useState('ASAP (8 mins)');
  const [name, setName] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const missingPairings = PAIRING_UPSELLS.filter(
    (p) => !cart.some((item) => item.id === p.id)
  );

  const handleCheckout = (e) => {
    e.preventDefault();
    const orderNum = `RK-${Math.floor(100 + Math.random() * 900)}`;
    setSubmittedOrder({
      orderNum,
      name: name.trim() || 'Friend',
      milk,
      pickup,
      total: subtotal,
    });
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Order ahead bag"
      className="modal-backdrop"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: 'rgba(13, 29, 21, 0.58)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        justifyContent: 'flex-end',
      }}
      onClick={onClose}
    >
      <div
        className="drawer-panel"
        style={{
          width: '100%',
          maxWidth: 440,
          height: '100%',
          backgroundColor: '#F2F0E6',
          color: '#1B3B2B',
          padding: 28,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflowY: 'auto',
          boxShadow: '-12px 0 38px rgba(0,0,0,0.28)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 20,
              paddingBottom: 14,
              borderBottom: '1px solid rgba(27,59,43,0.14)',
            }}
          >
            <div>
              <div
                className="font-script"
                style={{ fontSize: '1.35rem', color: '#C98829', lineHeight: 1 }}
              >
                skip the queue
              </div>
              <h2 className="font-display" style={{ fontSize: '1.85rem', margin: 0 }}>
                Your order
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close order drawer"
              style={{
                width: 38,
                height: 38,
                borderRadius: '50%',
                border: '1.5px solid rgba(27,59,43,0.25)',
                backgroundColor: 'transparent',
                color: '#1B3B2B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>
          </div>

          {submittedOrder ? (
            <div
              className="swap-in"
              style={{
                backgroundColor: '#1B3B2B',
                color: '#F2F0E6',
                borderRadius: 22,
                padding: 28,
                textAlign: 'center',
                marginTop: 20,
              }}
            >
              <CheckCircle2
                size={46}
                color="#E1A143"
                style={{ margin: '0 auto 14px' }}
              />
              <div
                style={{
                  fontSize: '0.74rem',
                  letterSpacing: '0.12em',
                  fontWeight: 800,
                  color: '#E1A143',
                  marginBottom: 6,
                }}
              >
                ORDER CONFIRMED • {submittedOrder.orderNum}
              </div>
              <h3 className="font-display" style={{ fontSize: '1.75rem', margin: '0 0 10px' }}>
                On the bar, {submittedOrder.name}!
              </h3>
              <p style={{ fontSize: '0.94rem', opacity: 0.86, lineHeight: 1.55, margin: '0 0 16px' }}>
                Ready at <strong>27 Larkspur Lane, Hackney</strong> ({submittedOrder.pickup}).
                No creative spelling needed.
              </p>
              <div
                style={{
                  backgroundColor: 'rgba(242, 240, 230, 0.1)',
                  borderRadius: 12,
                  padding: '12px 14px',
                  fontSize: '0.84rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 18,
                }}
              >
                <span>Milk: {submittedOrder.milk}</span>
                <strong>£{submittedOrder.total.toFixed(2)}</strong>
              </div>
              <button
                type="button"
                className="btn-cream"
                style={{ width: '100%' }}
                onClick={() => {
                  setSubmittedOrder(null);
                  onClose();
                }}
              >
                Back to Ravo Kafe
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '52px 12px' }}>
              <ShoppingBag
                size={40}
                color="#465D4F"
                style={{ marginBottom: 14, opacity: 0.6 }}
              />
              <div className="font-display" style={{ fontSize: '1.4rem', marginBottom: 8 }}>
                Your cup holder is empty
              </div>
              <p style={{ fontSize: '0.92rem', color: '#465D4F', marginBottom: 22, lineHeight: 1.5 }}>
                Add a Ravo Latte, Pastel de Nata, or a 250g bag from the page to
                start your pickup order.
              </p>
              <a href="#menu" onClick={onClose} className="btn-primary">
                Browse the line-up
              </a>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 18 }}>
                {cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      backgroundColor: '#E8E6DA',
                      borderRadius: 14,
                      padding: '13px 15px',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.94rem' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#465D4F' }}>
                        {item.category} • £{(item.price * item.qty).toFixed(2)}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name}`}
                        onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: '50%',
                          border: '1px solid rgba(27,59,43,0.3)',
                          background: '#F2F0E6',
                          color: '#1B3B2B',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        {item.qty === 1 ? <Trash2 size={13} /> : <Minus size={13} />}
                      </button>
                      <span
                        style={{
                          fontWeight: 800,
                          fontSize: '0.9rem',
                          minWidth: 18,
                          textAlign: 'center',
                        }}
                      >
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name}`}
                        onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: '50%',
                          border: '1px solid rgba(27,59,43,0.3)',
                          background: '#1B3B2B',
                          color: '#F2F0E6',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Warm Bakery Pairing Upsell */}
              {missingPairings.length > 0 && onAddToCart && (
                <div
                  style={{
                    borderTop: '1px dashed rgba(27,59,43,0.2)',
                    borderBottom: '1px dashed rgba(27,59,43,0.2)',
                    padding: '12px 0',
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      color: '#465D4F',
                      marginBottom: 8,
                    }}
                  >
                    PAIR WITH A WARM BAKE
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {missingPairings.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => onAddToCart(p)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          padding: '6px 12px',
                          borderRadius: 999,
                          border: '1.5px solid #E1A143',
                          backgroundColor: '#FAF8F1',
                          color: '#1B3B2B',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        <Plus size={12} strokeWidth={2.8} /> {p.name} · £
                        {p.price.toFixed(2)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Milk & Pickup options */}
              <form id="checkout-form" onSubmit={handleCheckout}>
                <div style={{ marginBottom: 14 }}>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      color: '#465D4F',
                      marginBottom: 7,
                    }}
                  >
                    MILK PREFERENCE (ALWAYS NO UPCHARGE)
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {MILK_OPTIONS.map((m) => (
                      <button
                        key={m}
                        type="button"
                        aria-pressed={milk === m}
                        onClick={() => setMilk(m)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: 999,
                          border: '1.5px solid #1B3B2B',
                          backgroundColor: milk === m ? '#1B3B2B' : 'transparent',
                          color: milk === m ? '#F2F0E6' : '#1B3B2B',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 14 }}>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      color: '#465D4F',
                      marginBottom: 7,
                    }}
                  >
                    PICKUP TIME
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {PICKUP_TIMES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={pickup === t}
                        onClick={() => setPickup(t)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: 999,
                          border: '1.5px solid #1B3B2B',
                          backgroundColor: pickup === t ? '#1B3B2B' : 'transparent',
                          color: pickup === t ? '#F2F0E6' : '#1B3B2B',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 18 }}>
                  <label
                    htmlFor="pickup-name"
                    style={{
                      display: 'block',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      color: '#465D4F',
                      marginBottom: 7,
                    }}
                  >
                    NAME ON THE CUP (SPELLED RIGHT)
                  </label>
                  <input
                    id="pickup-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rachel"
                    style={{
                      width: '100%',
                      padding: '11px 14px',
                      borderRadius: 12,
                      border: '1.5px solid rgba(27,59,43,0.28)',
                      backgroundColor: '#FAF8F1',
                      color: '#1B3B2B',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.92rem',
                    }}
                  />
                </div>
              </form>
            </>
          )}
        </div>

        {cart.length > 0 && !submittedOrder && (
          <div
            style={{
              borderTop: '1px solid rgba(27,59,43,0.14)',
              paddingTop: 16,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontWeight: 800,
                fontSize: '1.08rem',
                marginBottom: 14,
              }}
            >
              <span>Total</span>
              <span>£{subtotal.toFixed(2)}</span>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="btn-primary"
              style={{ width: '100%' }}
            >
              Place pickup order • £{subtotal.toFixed(2)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
