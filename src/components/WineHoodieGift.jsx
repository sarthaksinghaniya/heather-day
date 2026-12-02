import React, { useState } from 'react';
import { Gift, Heart, Sparkles, Check } from 'lucide-react';
import HoodieIllustration from './HoodieIllustration';
import { SIGNATURE_WINE_HOODIE } from '../data/loveContent';
import { burstHearts } from '../utils/burstHearts';

export default function WineHoodieGift({ onShowToast }) {
  const [unboxed, setUnboxed] = useState(false);
  const [hugMode, setHugMode] = useState(false);

  const handleUnbox = (e) => {
    setUnboxed(true);
    burstHearts(e, 24);
    onShowToast('Your signature wine hoodie is officially yours ♥');
  };

  const handleHugMode = (e) => {
    const next = !hugMode;
    setHugMode(next);
    if (next) {
      burstHearts(e, 16);
      onShowToast('Cozy hug mode on — wrapped in all my love!');
    }
  };

  return (
    <section id="wine-hoodie" className="section-pad">
      <div className="container-narrow">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span className="eyebrow">
            <Gift size={14} />
            Your Signature Heather Day Gift
          </span>
          <h2 className="section-title">
            First, One <em>Wine Hoodie</em> Made For You
          </h2>
          <p className="section-subtitle">
            Because on December 3rd, the sweetest person in my life deserves the coziest wine-red
            hoodie — and a little warmth she can wear whenever she misses me.
          </p>
        </div>

        <div className="wine-card wine-card-gold gift-stage">
          {/* Left Stage: Gift Box -> Wine Hoodie */}
          <div className="hoodie-pedestal">
            {!unboxed ? (
              <>
                <div className="gift-ribbon-v" />
                <div className="gift-ribbon-h" />
                <div
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    textAlign: 'center',
                    padding: '1.5rem 1.25rem',
                    borderRadius: '20px',
                    background: 'rgba(31, 6, 15, 0.88)',
                    border: '1px solid rgba(230, 191, 142, 0.5)',
                    boxShadow: '0 16px 36px rgba(0,0,0,0.6)',
                  }}
                >
                  <Gift size={42} color="#e6bf8e" style={{ marginBottom: '0.6rem' }} />
                  <h3
                    className="font-serif"
                    style={{ margin: '0 0 0.35rem', fontSize: '1.55rem', color: '#fff5f7' }}
                  >
                    Wrapped With Love
                  </h3>
                  <p
                    style={{
                      margin: '0 0 1.2rem',
                      fontSize: '0.88rem',
                      color: 'var(--rose-muted)',
                    }}
                  >
                    Deep wine color • Extra cozy • Reserved only for you
                  </p>
                  <button type="button" className="btn-wine" onClick={handleUnbox}>
                    <Sparkles size={17} />
                    Unbox Your Wine Hoodie
                  </button>
                </div>
              </>
            ) : (
              <div style={{ textAlign: 'center', width: '100%' }} className="animate-fade-up">
                <div className="animate-float" style={{ display: 'inline-block' }}>
                  <HoodieIllustration
                    baseColor={SIGNATURE_WINE_HOODIE.baseColor}
                    shadeColor={SIGNATURE_WINE_HOODIE.shadeColor}
                    highlightColor={SIGNATURE_WINE_HOODIE.highlightColor}
                    laceColor={SIGNATURE_WINE_HOODIE.laceColor}
                    heartColor={SIGNATURE_WINE_HOODIE.heartColor}
                    size={215}
                    showGlow={hugMode}
                  />
                </div>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    marginTop: '0.4rem',
                    padding: '0.4rem 0.95rem',
                    borderRadius: '999px',
                    background: hugMode
                      ? 'rgba(230, 191, 142, 0.2)'
                      : 'rgba(130, 23, 52, 0.45)',
                    border: '1px solid rgba(230, 191, 142, 0.45)',
                    fontSize: '0.8rem',
                    color: 'var(--gold)',
                    fontWeight: 600,
                  }}
                >
                  <Check size={14} />
                  {hugMode
                    ? 'Hug Mode Active • Warmth 100% • Yours Forever'
                    : 'Claimed: Signature Wine Hoodie ♥'}
                </div>
              </div>
            )}
          </div>

          {/* Right Info: Romantic Tag & Cozy Specs */}
          <div>
            <p
              className="font-script"
              style={{
                color: 'var(--gold)',
                fontSize: '1.65rem',
                margin: '0 0 0.25rem',
              }}
            >
              Gift Tag #01
            </p>
            <h3
              className="font-serif"
              style={{
                fontSize: 'clamp(1.7rem, 3vw, 2.35rem)',
                margin: '0 0 0.45rem',
                color: '#fff5f7',
              }}
            >
              {SIGNATURE_WINE_HOODIE.name}
            </h3>
            <p
              style={{
                fontSize: '0.85rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--rose-soft)',
                margin: '0 0 1.2rem',
                fontWeight: 600,
              }}
            >
              {SIGNATURE_WINE_HOODIE.vibe}
            </p>

            <p
              style={{
                color: '#f8dde4',
                lineHeight: 1.75,
                fontSize: '1.02rem',
                margin: '0 0 1.45rem',
              }}
            >
              {SIGNATURE_WINE_HOODIE.note}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.75rem',
                marginBottom: '1.5rem',
              }}
            >
              {[
                ['Color', 'Deep Velvet Wine'],
                ['Fit', 'Steal-My-Hoodie Cozy'],
                ['Embroidered', 'Little Heart On Chest'],
                ['Price For You', 'Already Yours ♥'],
              ].map(([label, val]) => (
                <div
                  key={label}
                  style={{
                    padding: '0.75rem 0.9rem',
                    borderRadius: '14px',
                    background: 'rgba(28, 5, 13, 0.55)',
                    border: '1px solid rgba(245, 195, 207, 0.12)',
                  }}
                >
                  <div style={{ fontSize: '0.72rem', color: 'var(--rose-muted)', opacity: 0.85 }}>
                    {label}
                  </div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#fff4f6' }}>
                    {val}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {!unboxed ? (
                <button type="button" className="btn-wine" onClick={handleUnbox}>
                  <Gift size={17} />
                  Open This Gift First
                </button>
              ) : (
                <button type="button" className="btn-wine" onClick={handleHugMode}>
                  <Heart size={17} fill={hugMode ? '#fff4f6' : 'none'} />
                  {hugMode ? 'Wrapped In Your Hug ♥' : 'Put It On (Hug Mode)'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
