import React, { useState } from 'react';
import { Crown, Heart, Check, Copy, Sparkles, MessageCircleHeart } from 'lucide-react';
import HoodieIllustration from './HoodieIllustration';
import { WARDROBE_HOODIES } from '../data/loveContent';
import { burstHearts } from '../utils/burstHearts';

export default function WardrobeStealSection({ onShowToast }) {
  const [claimedIds, setClaimedIds] = useState([]);
  const [promisedToTell, setPromisedToTell] = useState(false);

  const toggleClaim = (hoodie, e) => {
    const exists = claimedIds.includes(hoodie.id);
    if (exists) {
      setClaimedIds((prev) => prev.filter((id) => id !== hoodie.id));
      onShowToast(`Put "${hoodie.name}" back (still yours anytime!)`);
    } else {
      setClaimedIds((prev) => [...prev, hoodie.id]);
      burstHearts(e, 14);
      onShowToast(`Stolen! "${hoodie.name}" is now yours ♥`);
    }
  };

  const handleStealAll = (e) => {
    const allIds = WARDROBE_HOODIES.map((h) => h.id);
    setClaimedIds(allIds);
    burstHearts(e, 26);
    onShowToast('Every single hoodie in my wardrobe is officially yours ♥');
  };

  const claimedHoodies = WARDROBE_HOODIES.filter((h) => claimedIds.includes(h.id));

  const handleCopyList = () => {
    const names =
      claimedHoodies.length > 0
        ? claimedHoodies.map((h) => h.name).join(', ')
        : 'All the cozy hoodies from your wardrobe';
    const text = `Happy Heather Day! I'm claiming the Wine Hoodie + these from your wardrobe: ${names} (and keeping your heart forever ♥)`;

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        onShowToast('Copied your hoodie wishlist — now tell me personally ♥');
      });
    } else {
      onShowToast('Tell me personally which hoodies you want — they are all yours ♥');
    }
  };

  const handlePromise = (e) => {
    setPromisedToTell(true);
    burstHearts(e, 24);
    onShowToast("Can't wait to hear you tell me in person — my closet is yours ♥");
  };

  return (
    <section id="wardrobe" className="section-pad">
      <div className="container-narrow">
        <div style={{ textAlign: 'center' }}>
          <span className="eyebrow">
            <Crown size={14} />
            VIP Wardrobe Thief Pass
          </span>
          <h2 className="section-title">
            Plus, Steal <em>Any Hoodie</em> From My Wardrobe
          </h2>
          <p className="section-subtitle">
            One wine hoodie isn’t enough when I have a whole collection waiting for you. You
            already stole my heart effortlessly — so consider my entire closet yours to raid.
            Tap any hoodie you want, then just <strong>tell me personally</strong>!
          </p>
        </div>

        {/* Live Thief Counter Bar */}
        <div
          className="wine-card"
          style={{
            marginTop: '2rem',
            padding: '1.1rem 1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            borderColor: 'rgba(230, 191, 142, 0.35)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '14px',
                background: 'rgba(168, 37, 73, 0.38)',
                border: '1px solid rgba(230, 191, 142, 0.4)',
                display: 'grid',
                placeItems: 'center',
                color: 'var(--gold)',
              }}
            >
              <Heart size={20} fill="#e6bf8e" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.98rem', color: '#fff5f7' }}>
                Stolen So Far: {claimedIds.length}{' '}
                {claimedIds.length === 1 ? 'Hoodie' : 'Hoodies'} + 1 Whole Heart
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--rose-muted)' }}>
                {claimedIds.length === 0
                  ? 'Tap any hoodie below to claim it (or steal them all!)'
                  : claimedIds.length === WARDROBE_HOODIES.length
                  ? 'Queen of my wardrobe! Every single hoodie belongs to you now.'
                  : 'Keep going — you look cutest in my oversized hoodies.'}
              </div>
            </div>
          </div>

          <button type="button" className="btn-outline-gold" onClick={handleStealAll}>
            <Sparkles size={15} />
            Steal All Of Them
          </button>
        </div>

        {/* Wardrobe Grid */}
        <div className="wardrobe-grid">
          {WARDROBE_HOODIES.map((hoodie) => {
            const isClaimed = claimedIds.includes(hoodie.id);
            return (
              <div
                key={hoodie.id}
                className={`hoodie-card ${isClaimed ? 'claimed' : ''}`}
              >
                {isClaimed && (
                  <span className="claimed-pill">
                    <Check size={11} style={{ verticalAlign: 'middle', marginRight: 3 }} />
                    Yours ♥
                  </span>
                )}

                <div style={{ margin: '0.35rem 0 0.65rem' }}>
                  <HoodieIllustration
                    baseColor={hoodie.baseColor}
                    shadeColor={hoodie.shadeColor}
                    highlightColor={hoodie.highlightColor}
                    laceColor={hoodie.laceColor}
                    heartColor={hoodie.heartColor}
                    size={150}
                    showGlow={isClaimed}
                  />
                </div>

                <h3
                  className="font-serif"
                  style={{
                    fontSize: '1.45rem',
                    margin: '0 0 0.25rem',
                    color: '#fff5f7',
                  }}
                >
                  {hoodie.name}
                </h3>
                <div
                  style={{
                    fontSize: '0.76rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.09em',
                    color: 'var(--gold)',
                    marginBottom: '0.6rem',
                    fontWeight: 600,
                  }}
                >
                  {hoodie.vibe}
                </div>
                <p
                  style={{
                    margin: '0 0 1.25rem',
                    fontSize: '0.88rem',
                    color: 'var(--rose-muted)',
                    lineHeight: 1.55,
                    flexGrow: 1,
                  }}
                >
                  {hoodie.stealLine}
                </p>

                <button
                  type="button"
                  className={isClaimed ? 'btn-outline-gold' : 'btn-wine'}
                  style={{ width: '100%', padding: '0.75rem 1.1rem', fontSize: '0.86rem' }}
                  onClick={(e) => toggleClaim(hoodie, e)}
                >
                  <Heart size={15} fill={isClaimed ? '#e6bf8e' : 'none'} />
                  {isClaimed ? 'Claimed By You (Tap to Undo)' : 'Steal This Hoodie'}
                </button>
              </div>
            );
          })}
        </div>

        {/* Tell Me Personally Card */}
        <div
          className="wine-card wine-card-gold"
          style={{
            marginTop: '2.4rem',
            padding: 'clamp(1.6rem, 4vw, 2.5rem)',
            textAlign: 'center',
          }}
        >
          <MessageCircleHeart
            size={34}
            color="#e6bf8e"
            style={{ marginBottom: '0.65rem' }}
          />
          <h3
            className="font-serif"
            style={{
              fontSize: 'clamp(1.65rem, 3.5vw, 2.3rem)',
              margin: '0 0 0.65rem',
              color: '#fff6f8',
            }}
          >
            Just Tell Me Personally Which Ones You Want
          </h3>
          <p
            style={{
              maxWidth: '640px',
              margin: '0 auto 1.35rem',
              color: '#f4d3dc',
              lineHeight: 1.75,
              fontSize: '0.98rem',
            }}
          >
            I genuinely have a whole collection of cozy hoodies in my wardrobe — and you don’t
            even have to limit yourself to what’s pictured here. Come raid my closet anytime,
            pick as many as you want, or just whisper/text me which ones you want to steal next.
            Just like my heart, every single one is already yours.
          </p>

          {claimedHoodies.length > 0 && (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.5rem',
                marginBottom: '1.5rem',
              }}
            >
              <span
                style={{
                  padding: '0.4rem 0.85rem',
                  borderRadius: '999px',
                  background: 'rgba(130, 23, 52, 0.55)',
                  border: '1px solid rgba(230, 191, 142, 0.45)',
                  fontSize: '0.82rem',
                  color: '#fff5f7',
                }}
              >
                🍷 Signature Wine Hoodie
              </span>
              {claimedHoodies.map((item) => (
                <span
                  key={item.id}
                  style={{
                    padding: '0.4rem 0.85rem',
                    borderRadius: '999px',
                    background: 'rgba(230, 191, 142, 0.14)',
                    border: '1px solid rgba(230, 191, 142, 0.4)',
                    fontSize: '0.82rem',
                    color: 'var(--gold)',
                  }}
                >
                  ♥ {item.name}
                </span>
              ))}
            </div>
          )}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.85rem',
            }}
          >
            <button type="button" className="btn-wine" onClick={handlePromise}>
              <Heart size={17} fill={promisedToTell ? '#fff4f6' : 'none'} />
              {promisedToTell
                ? "Deal! I'll Tell You Personally ♥"
                : "I'll Tell You Personally ♥"}
            </button>
            <button type="button" className="btn-outline-gold" onClick={handleCopyList}>
              <Copy size={15} />
              Copy My Hoodie Wishlist
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
