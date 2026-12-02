import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { LOVE_LETTER_PARAGRAPHS } from '../data/loveContent';
import { burstHearts } from '../utils/burstHearts';

export default function LoveLetterSection({ onShowToast }) {
  const [feltLovedCount, setFeltLovedCount] = useState(0);

  const handleFeelLoved = (e) => {
    setFeltLovedCount((c) => c + 1);
    burstHearts(e, 26);
    onShowToast('Good — because you deserve to feel this loved every single day ♥');
  };

  return (
    <section id="love-letter" className="section-pad" style={{ paddingBottom: '5.5rem' }}>
      <div className="container-narrow">
        <div style={{ textAlign: 'center', marginBottom: '2.2rem' }}>
          <span className="eyebrow">
            <Sparkles size={14} />
            From My Heart To Yours
          </span>
          <h2 className="section-title">
            A Note Written <em>Just For You</em>
          </h2>
        </div>

        <article className="letter-sheet">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.6rem',
              paddingBottom: '1rem',
              borderBottom: '1px solid rgba(230, 191, 142, 0.22)',
            }}
          >
            <span
              className="font-script"
              style={{ color: 'var(--gold)', fontSize: '1.75rem' }}
            >
              December 3rd • Heather Day
            </span>
            <Heart size={22} color="#f5c3cf" fill="#a82549" />
          </div>

          <div className="letter-body">
            {LOVE_LETTER_PARAGRAPHS.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>

          <div
            style={{
              marginTop: '2rem',
              paddingTop: '1.4rem',
              borderTop: '1px solid rgba(230, 191, 142, 0.2)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.25rem',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: '0.82rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--rose-muted)',
                  marginBottom: '0.25rem',
                }}
              >
                With every piece of my heart,
              </div>
              <div
                className="font-script"
                style={{ fontSize: '2.05rem', color: 'var(--gold)' }}
              >
                Forever &amp; completely yours ♥
              </div>
            </div>

            <button type="button" className="btn-wine" onClick={handleFeelLoved}>
              <Heart size={18} fill="#fff4f6" className="animate-heartbeat" />
              {feltLovedCount === 0
                ? 'Tap If You Feel Loved ♥'
                : `Loved × ${feltLovedCount} (Infinite More To Go!)`}
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
