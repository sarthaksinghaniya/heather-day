import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { burstHearts } from '../utils/burstHearts';

export default function EnvelopeGate({ onOpen }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = (e) => {
    if (opening) return;
    setOpening(true);
    burstHearts(e, 22);
    setTimeout(() => {
      onOpen();
    }, 620);
  };

  return (
    <div className="envelope-stage">
      <div
        className="wine-card wine-card-gold envelope-card animate-fade-up"
        style={{
          transform: opening ? 'scale(1.04) translateY(-10px)' : 'scale(1)',
          opacity: opening ? 0 : 1,
          transition: 'transform 0.6s ease, opacity 0.55s ease',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 0%, rgba(230, 191, 142, 0.14), transparent 55%)',
            pointerEvents: 'none',
          }}
        />

        <span className="eyebrow">
          <Sparkles size={14} />
          December 3rd • Heather Day
        </span>

        <h1
          className="font-serif"
          style={{
            fontSize: 'clamp(2.3rem, 5vw, 3.3rem)',
            lineHeight: 1.08,
            margin: '1.25rem 0 0.7rem',
            fontWeight: 600,
            color: '#fff6f8',
          }}
        >
          A Little Love Letter{' '}
          <span style={{ color: 'var(--rose-soft)', fontStyle: 'italic' }}>For You</span>
        </h1>

        <p
          style={{
            color: 'var(--rose-muted)',
            fontSize: '1.02rem',
            lineHeight: 1.7,
            maxWidth: '400px',
            margin: '0 auto 0.4rem',
          }}
        >
          Sealed with all my love — tap the wine wax seal below to open your Heather Day
          surprise.
        </p>

        <button
          type="button"
          className="wax-seal-btn"
          onClick={handleOpen}
          aria-label="Open Heather Day Love Letter"
        >
          <Heart size={30} fill="#e6bf8e" stroke="#e6bf8e" className="animate-heartbeat" />
          <span
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}
          >
            Tap To Open
          </span>
        </button>

        <p
          className="font-script"
          style={{
            color: 'var(--gold)',
            fontSize: '1.45rem',
            margin: '0.35rem 0 0',
          }}
        >
          Made just for the one I adore ♥
        </p>
      </div>
    </div>
  );
}
