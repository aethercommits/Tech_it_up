import React from 'react';

export const BrandLogo: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="AI Engineer Academy Logo">
    <defs>
      <linearGradient id="logoGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00f0ff" />
        <stop offset="52%" stopColor="#a855f7" />
        <stop offset="100%" stopColor="#ec4899" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="16" fill="#0b1024" />
    <rect x="2" y="2" width="60" height="60" rx="14" stroke="url(#logoGrad)" strokeWidth="2.5" opacity="0.85" />
    <path d="M18 32L32 15L46 32L32 49L18 32Z" stroke="url(#logoGrad)" strokeWidth="2.5" fill="rgba(0,240,255,0.08)" />
    <circle cx="32" cy="15" r="3.6" fill="#00f0ff" />
    <circle cx="46" cy="32" r="3.6" fill="#a855f7" />
    <circle cx="32" cy="49" r="3.6" fill="#ec4899" />
    <circle cx="18" cy="32" r="3.6" fill="#00f0ff" />
    <circle cx="32" cy="32" r="5.5" fill="url(#logoGrad)" />
  </svg>
);

export const TrackIllustration: React.FC<{ track: string; className?: string }> = ({
  track,
  className = 'w-full h-36',
}) => {
  const palettes: Record<string, [string, string]> = {
    foundations: ['#00f0ff', '#38bdf8'],
    data: ['#38bdf8', '#818cf8'],
    ml: ['#a855f7', '#6366f1'],
    genai: ['#ec4899', '#a855f7'],
    systems: ['#10b981', '#00f0ff'],
    career: ['#f59e0b', '#ec4899'],
  };
  const [c1, c2] = palettes[track] || palettes.foundations;
  return (
    <svg viewBox="0 0 320 120" className={className} fill="none">
      <defs>
        <linearGradient id={`tg-${track}`} x1="0" y1="0" x2="320" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c1} stopOpacity="0.35" />
          <stop offset="100%" stopColor={c2} stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <rect width="320" height="120" rx="14" fill={`url(#tg-${track})`} />
      <g stroke={c1} strokeOpacity="0.35" strokeWidth="1.2">
        <path d="M20 90 C 90 15, 160 110, 230 35 S 290 80, 305 28" />
        <path d="M20 65 C 85 110, 175 15, 250 85 S 290 25, 305 55" stroke={c2} />
      </g>
      {[
        [52, 68],
        [118, 42],
        [182, 74],
        [246, 36],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="10" fill={i % 2 === 0 ? c1 : c2} fillOpacity="0.18" />
          <circle cx={cx} cy={cy} r="4" fill={i % 2 === 0 ? c1 : c2} />
        </g>
      ))}
    </svg>
  );
};
