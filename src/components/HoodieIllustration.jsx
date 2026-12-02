import React from 'react';

export default function HoodieIllustration({
  baseColor = '#7b1431',
  shadeColor = '#4c0a1d',
  highlightColor = '#a6264b',
  laceColor = '#f5d7b0',
  heartColor = '#f8d2dc',
  size = 180,
  showGlow = false,
}) {
  const uid = React.useId().replace(/:/g, '');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        filter: showGlow
          ? `drop-shadow(0 16px 28px rgba(0, 0, 0, 0.55)) drop-shadow(0 0 24px ${highlightColor}77)`
          : 'drop-shadow(0 14px 24px rgba(0, 0, 0, 0.45))',
        transition: 'filter 0.35s ease, transform 0.35s ease',
      }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bodyGrad-${uid}`} x1="35" y1="30" x2="185" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={highlightColor} />
          <stop offset="48%" stopColor={baseColor} />
          <stop offset="100%" stopColor={shadeColor} />
        </linearGradient>
        <linearGradient id={`hoodInner-${uid}`} x1="80" y1="22" x2="140" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={shadeColor} />
          <stop offset="100%" stopColor="#120409" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id={`pocketGrad-${uid}`} x1="70" y1="125" x2="150" y2="172" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={baseColor} />
          <stop offset="100%" stopColor={shadeColor} />
        </linearGradient>
      </defs>

      {/* Left & Right Sleeves */}
      <path
        d="M62 63C45 69 32 95 24 134C22 143 27 151 35 153L48 156C54 157 59 152 61 146L70 106"
        fill={`url(#bodyGrad-${uid})`}
        stroke={shadeColor}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M158 63C175 69 188 95 196 134C198 143 193 151 185 153L172 156C166 157 161 152 159 146L150 106"
        fill={`url(#bodyGrad-${uid})`}
        stroke={shadeColor}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Sleeve Cuffs */}
      <rect
        x="23"
        y="144"
        width="32"
        height="13"
        rx="6"
        transform="rotate(12 23 144)"
        fill={shadeColor}
        stroke={highlightColor}
        strokeOpacity="0.45"
        strokeWidth="1.4"
      />
      <rect
        x="165"
        y="151"
        width="32"
        height="13"
        rx="6"
        transform="rotate(-12 165 151)"
        fill={shadeColor}
        stroke={highlightColor}
        strokeOpacity="0.45"
        strokeWidth="1.4"
      />

      {/* Main Hoodie Torso */}
      <path
        d="M62 62C72 56 88 53 110 53C132 53 148 56 158 62L162 173C162 181 156 187 148 187H72C64 187 58 181 58 173L62 62Z"
        fill={`url(#bodyGrad-${uid})`}
        stroke={shadeColor}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Bottom Ribbed Hem */}
      <rect
        x="58"
        y="173"
        width="104"
        height="15"
        rx="6"
        fill={shadeColor}
        stroke={highlightColor}
        strokeOpacity="0.35"
        strokeWidth="1.4"
      />
      {/* Ribbing lines */}
      {[72, 85, 98, 111, 124, 137, 150].map((x) => (
        <line
          key={x}
          x1={x}
          y1="175"
          x2={x}
          y2="186"
          stroke={highlightColor}
          strokeOpacity="0.22"
          strokeWidth="1.4"
        />
      ))}

      {/* Cozy Hood */}
      <path
        d="M72 61C68 38 82 19 110 19C138 19 152 38 148 61C137 69 124 72 110 72C96 72 83 69 72 61Z"
        fill={`url(#bodyGrad-${uid})`}
        stroke={shadeColor}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Hood Inner Shadow */}
      <path
        d="M82 59C81 41 92 28 110 28C128 28 139 41 138 59C129 66 120 68 110 68C100 68 91 66 82 59Z"
        fill={`url(#hoodInner-${uid})`}
      />
      {/* Hood Collar Fold */}
      <path
        d="M74 60C87 72 133 72 146 60"
        stroke={highlightColor}
        strokeOpacity="0.65"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Drawstrings */}
      <path
        d="M99 67C97 82 96 95 97 107"
        stroke={laceColor}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M121 67C123 82 124 95 123 107"
        stroke={laceColor}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="97" cy="109" r="3" fill={laceColor} />
      <circle cx="123" cy="109" r="3" fill={laceColor} />

      {/* Kangaroo Pocket */}
      <path
        d="M79 131H141L149 167C149 170 147 172 144 172H76C73 172 71 170 71 167L79 131Z"
        fill={`url(#pocketGrad-${uid})`}
        stroke={highlightColor}
        strokeOpacity="0.4"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Tiny Embroidered Heart on Chest */}
      <path
        d="M135 97C135 97 127 91.5 127 85.8C127 83.2 129 81.3 131.4 81.3C133 81.3 134.3 82.2 135 83.4C135.7 82.2 137 81.3 138.6 81.3C141 81.3 143 83.2 143 85.8C143 91.5 135 97 135 97Z"
        fill={heartColor}
      />

      {/* Soft Fabric Highlight */}
      <path
        d="M74 79C72 98 71 112 72 124"
        stroke="#ffffff"
        strokeOpacity="0.14"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
