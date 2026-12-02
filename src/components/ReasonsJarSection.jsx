import React, { useState } from 'react';
import { Heart, Sparkles, RotateCw } from 'lucide-react';
import { REASONS_FOR_BEING_YOU, LOVE_JAR_NOTES } from '../data/loveContent';
import { burstHearts } from '../utils/burstHearts';

export default function ReasonsJarSection() {
  const [revealedIds, setRevealedIds] = useState([1]);
  const [jarIndex, setJarIndex] = useState(0);
  const [jarClicks, setJarClicks] = useState(0);

  const toggleReason = (id, e) => {
    const already = revealedIds.includes(id);
    if (!already) {
      setRevealedIds((prev) => [...prev, id]);
      burstHearts(e, 10);
    } else {
      setRevealedIds((prev) => prev.filter((item) => item !== id));
    }
  };

  const drawFromJar = (e) => {
    setJarIndex((prev) => (prev + 1) % LOVE_JAR_NOTES.length);
    setJarClicks((prev) => prev + 1);
    burstHearts(e, 14);
  };

  return (
    <section id="why-you" className="section-pad">
      <div className="container-narrow">
        <div style={{ textAlign: 'center' }}>
          <span className="eyebrow">
            <Heart size={14} fill="#e6bf8e" />
            Simply Because You Are You
          </span>
          <h2 className="section-title">
            Why I Love You <em>For Everything You Are</em>
          </h2>
          <p className="section-subtitle">
            I don’t love you for perfection or any passing reason — I love you because you are
            the one you are, effortlessly and completely. Tap each card to open it.
          </p>
        </div>

        <div className="reasons-grid">
          {REASONS_FOR_BEING_YOU.map((reason) => {
            const isOpen = revealedIds.includes(reason.id);
            return (
              <button
                key={reason.id}
                type="button"
                className={`reason-card ${isOpen ? 'revealed' : ''}`}
                onClick={(e) => toggleReason(reason.id, e)}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.7rem',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--gold)',
                      fontWeight: 700,
                    }}
                  >
                    Note 0{reason.id}
                  </span>
                  <Heart
                    size={16}
                    color={isOpen ? '#f5c3cf' : '#b88493'}
                    fill={isOpen ? '#f5c3cf' : 'none'}
                  />
                </div>

                <h3
                  className="font-serif"
                  style={{
                    fontSize: '1.42rem',
                    margin: '0 0 0.65rem',
                    color: '#fff5f7',
                    lineHeight: 1.25,
                  }}
                >
                  {reason.front}
                </h3>

                {isOpen ? (
                  <p
                    className="animate-fade-up"
                    style={{
                      margin: 0,
                      color: '#f5dbe3',
                      fontSize: '0.92rem',
                      lineHeight: 1.65,
                    }}
                  >
                    {reason.back}
                  </p>
                ) : (
                  <p
                    style={{
                      margin: 0,
                      color: 'var(--rose-muted)',
                      fontSize: '0.84rem',
                      fontStyle: 'italic',
                    }}
                  >
                    Tap to read what’s in my heart...
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Jar of Love Notes */}
        <div
          className="wine-card wine-card-gold"
          style={{
            marginTop: '2.5rem',
            padding: 'clamp(1.6rem, 4vw, 2.5rem)',
            textAlign: 'center',
          }}
        >
          <span className="eyebrow" style={{ marginBottom: '0.8rem' }}>
            <Sparkles size={14} />
            Jar Of Reminders
          </span>

          <h3
            className="font-serif"
            style={{
              fontSize: 'clamp(1.6rem, 3vw, 2.15rem)',
              margin: '0.4rem 0 1.1rem',
              color: '#fff6f8',
            }}
          >
            Whenever You Need To Feel Loved, Pull A Note
          </h3>

          <div
            key={jarClicks}
            className="animate-fade-up"
            style={{
              maxWidth: '650px',
              margin: '0 auto 1.5rem',
              padding: '1.5rem 1.4rem',
              borderRadius: '20px',
              background: 'rgba(24, 5, 11, 0.7)',
              border: '1px dashed rgba(230, 191, 142, 0.45)',
            }}
          >
            <p
              className="font-serif"
              style={{
                margin: 0,
                fontSize: 'clamp(1.22rem, 2.4vw, 1.5rem)',
                lineHeight: 1.55,
                fontStyle: 'italic',
                color: '#ffeef2',
              }}
            >
              “{LOVE_JAR_NOTES[jarIndex]}”
            </p>
          </div>

          <button type="button" className="btn-wine" onClick={drawFromJar}>
            <RotateCw size={16} />
            Pull Another Love Note ({jarIndex + 1}/{LOVE_JAR_NOTES.length})
          </button>
        </div>
      </div>
    </section>
  );
}
