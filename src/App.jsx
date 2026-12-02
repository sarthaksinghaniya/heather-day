import React, { useEffect, useRef, useState } from 'react';
import { Heart, Music, VolumeX, Sparkles, ArrowDown } from 'lucide-react';
import AmbientBackdrop from './components/AmbientBackdrop';
import EnvelopeGate from './components/EnvelopeGate';
import WineHoodieGift from './components/WineHoodieGift';
import WardrobeStealSection from './components/WardrobeStealSection';
import ReasonsJarSection from './components/ReasonsJarSection';
import LoveLetterSection from './components/LoveLetterSection';
import { toggleRomanticMusic, stopRomanticMusic } from './utils/musicBox';
import { burstHearts } from './utils/burstHearts';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [toast, setToast] = useState(null);
  const [hugCount, setHugCount] = useState(0);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      stopRomanticMusic();
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3400);
  };

  const handleToggleMusic = () => {
    const playing = toggleRomanticMusic();
    setMusicOn(playing);
    showToast(playing ? 'Soft music-box melody playing ♪' : 'Music paused');
  };

  const handleSendHug = (e) => {
    setHugCount((n) => n + 1);
    burstHearts(e, 18);
    showToast('Warmest hug delivered straight to you ♥');
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <AmbientBackdrop />

      {!opened ? (
        <EnvelopeGate onOpen={() => setOpened(true)} />
      ) : (
        <div className="animate-fade-up" style={{ position: 'relative', zIndex: 2 }}>
          {/* Sticky Glass Navigation */}
          <header className="top-nav">
            <a
              href="#top"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                textDecoration: 'none',
                color: '#fff5f7',
                fontWeight: 600,
                fontSize: '0.92rem',
              }}
            >
              <Heart size={18} color="#e6bf8e" fill="#a82549" />
              <span className="font-serif" style={{ fontSize: '1.18rem', letterSpacing: '0.02em' }}>
                Heather Day
              </span>
            </a>

            <nav className="nav-links" aria-label="Page sections">
              <a href="#wine-hoodie">Wine Hoodie</a>
              <a href="#wardrobe">My Wardrobe</a>
              <a href="#why-you">Why You</a>
              <a href="#love-letter">Love Letter</a>
            </nav>

            <button
              type="button"
              className="btn-outline-gold"
              style={{ padding: '0.45rem 0.95rem', fontSize: '0.8rem' }}
              onClick={handleToggleMusic}
            >
              {musicOn ? <Music size={14} /> : <VolumeX size={14} />}
              {musicOn ? 'Music On' : 'Play Music'}
            </button>
          </header>

          {/* Hero Section */}
          <section
            id="top"
            className="section-pad"
            style={{ paddingTop: '4.2rem', paddingBottom: '2.5rem', textAlign: 'center' }}
          >
            <div className="container-narrow">
              <span className="eyebrow">
                <Sparkles size={14} />
                December 3rd • Happy Heather Day
              </span>

              <h1
                className="font-serif"
                style={{
                  fontSize: 'clamp(2.7rem, 7vw, 5rem)',
                  lineHeight: 1.04,
                  margin: '1.15rem auto 1rem',
                  maxWidth: '820px',
                  fontWeight: 600,
                  color: '#fff6f8',
                }}
              >
                You Deserve Every Hoodie,{' '}
                <em style={{ color: 'var(--rose-soft)' }}>And Every Beat Of My Heart</em>
              </h1>

              <p
                className="section-subtitle"
                style={{ fontSize: 'clamp(1rem, 2vw, 1.16rem)', maxWidth: '670px' }}
              >
                They say Heather Day is when you give someone your sweater. So here is a deep{' '}
                <strong style={{ color: 'var(--gold)' }}>wine hoodie</strong> just for you —
                plus an open invitation to steal any hoodie from my entire wardrobe, because I
                love you simply for being who you are.
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '0.9rem',
                  marginTop: '2.1rem',
                }}
              >
                <a href="#wine-hoodie" className="btn-wine" style={{ textDecoration: 'none' }}>
                  <ArrowDown size={17} />
                  Open Your Heather Day Gifts
                </a>
                <button type="button" className="btn-outline-gold" onClick={handleSendHug}>
                  <Heart size={16} fill={hugCount > 0 ? '#e6bf8e' : 'none'} />
                  {hugCount === 0 ? 'Need A Hug?' : `Virtual Hugs Sent: ${hugCount} ♥`}
                </button>
              </div>
            </div>
          </section>

          <main>
            <WineHoodieGift onShowToast={showToast} />
            <WardrobeStealSection onShowToast={showToast} />
            <ReasonsJarSection />
            <LoveLetterSection onShowToast={showToast} />
          </main>

          <footer
            style={{
              textAlign: 'center',
              padding: '1.8rem 1rem 2.8rem',
              borderTop: '1px solid rgba(245, 195, 207, 0.12)',
              color: 'var(--rose-muted)',
              fontSize: '0.88rem',
            }}
          >
            <p style={{ margin: '0 0 0.35rem' }}>
              Made with endless love for <span style={{ color: 'var(--gold)' }}>you</span> —
              Happy Heather Day ♥
            </p>
            <p style={{ margin: 0, fontSize: '0.78rem', opacity: 0.78 }}>
              (Don’t forget to tell me personally which hoodies you’re stealing!)
            </p>
          </footer>
        </div>
      )}

      {toast && (
        <div className="love-toast" role="status" aria-live="polite">
          <Heart size={15} color="#e6bf8e" fill="#e6bf8e" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
