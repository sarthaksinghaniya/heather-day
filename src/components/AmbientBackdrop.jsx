import React from 'react';

const PETALS = [
  { left: '6%', size: 15, duration: 15, delay: 0, drift: '45px', spin: '280deg' },
  { left: '16%', size: 11, duration: 18, delay: 3, drift: '-55px', spin: '-240deg' },
  { left: '28%', size: 17, duration: 14, delay: 6, drift: '70px', spin: '340deg' },
  { left: '41%', size: 13, duration: 19, delay: 2, drift: '-40px', spin: '290deg' },
  { left: '54%', size: 16, duration: 16, delay: 8, drift: '65px', spin: '-310deg' },
  { left: '68%', size: 12, duration: 21, delay: 4, drift: '-60px', spin: '260deg' },
  { left: '79%', size: 18, duration: 15, delay: 7, drift: '50px', spin: '-320deg' },
  { left: '91%', size: 13, duration: 17, delay: 1, drift: '-45px', spin: '300deg' },
];

const SPARKLES = [
  { top: '14%', left: '11%', size: 6, duration: 3.4, delay: 0.2 },
  { top: '26%', left: '84%', size: 8, duration: 4.1, delay: 1.1 },
  { top: '48%', left: '6%', size: 5, duration: 3.8, delay: 0.8 },
  { top: '62%', left: '92%', size: 7, duration: 4.5, delay: 1.7 },
  { top: '76%', left: '19%', size: 6, duration: 3.2, delay: 0.4 },
  { top: '84%', left: '77%', size: 8, duration: 4.2, delay: 1.9 },
];

export default function AmbientBackdrop() {
  return (
    <div className="petals-layer" aria-hidden="true">
      {PETALS.map((petal, idx) => (
        <span
          key={idx}
          className="petal"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 1.28}px`,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
            '--drift': petal.drift,
            '--spin': petal.spin,
          }}
        />
      ))}

      {SPARKLES.map((dot, idx) => (
        <span
          key={idx}
          className="sparkle-dot"
          style={{
            top: dot.top,
            left: dot.left,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            animationDuration: `${dot.duration}s`,
            animationDelay: `${dot.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
