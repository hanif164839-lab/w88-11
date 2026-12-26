import React from 'react';

interface W88IconProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<W88IconProps['size']>, string> = {
  sm: 'w-10 h-10 rounded-xl',
  md: 'w-16 h-16 rounded-2xl',
  lg: 'w-[76px] h-[76px] rounded-[18px]',
  xl: 'w-24 h-24 rounded-[22px]',
};

export const W88Icon: React.FC<W88IconProps> = ({ size = 'lg', className = '' }) => {
  const idSuffix = React.useId().replace(/:/g, '');

  return (
    <div
      className={`relative shrink-0 overflow-hidden shadow-[0_6px_18px_rgba(1,135,95,0.28)] ring-1 ring-black/5 ${SIZE_CLASSES[size]} ${className}`}
      aria-label="W88 অ্যাপ আইকন"
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full block"
        role="img"
        aria-label="W88"
      >
        <defs>
          <radialGradient id={`bgGlow-${idSuffix}`} cx="50%" cy="62%" r="65%">
            <stop offset="0%" stopColor="#6BFF9B" />
            <stop offset="32%" stopColor="#14B85A" />
            <stop offset="68%" stopColor="#055A2A" />
            <stop offset="100%" stopColor="#022C14" />
          </radialGradient>
          <radialGradient id={`topSheen-${idSuffix}`} cx="50%" cy="8%" r="55%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`goldW-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF7B0" />
            <stop offset="50%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#CA8A04" />
          </linearGradient>
          <linearGradient id={`white88-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#D1FAE5" />
          </linearGradient>
          <filter id={`textShadow-${idSuffix}`} x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#01220F" floodOpacity="0.72" />
          </filter>
        </defs>

        <rect width="120" height="120" fill={`url(#bgGlow-${idSuffix})`} />

        {/* Subtle radial burst lines inspired by the reference icon */}
        <g opacity="0.22" stroke="#BBF7D0" strokeWidth="1.5">
          <line x1="60" y1="68" x2="10" y2="18" />
          <line x1="60" y1="68" x2="110" y2="18" />
          <line x1="60" y1="68" x2="60" y2="2" />
          <line x1="60" y1="68" x2="2" y2="62" />
          <line x1="60" y1="68" x2="118" y2="62" />
          <line x1="60" y1="68" x2="20" y2="116" />
          <line x1="60" y1="68" x2="100" y2="116" />
        </g>

        {/* Horizontal bright flare bar */}
        <ellipse cx="60" cy="64" rx="52" ry="6" fill="#A7F3D0" opacity="0.32" />

        {/* Crisp W88 emblem */}
        <g filter={`url(#textShadow-${idSuffix})`} fontFamily="'Plus Jakarta Sans', system-ui, sans-serif">
          <text
            x="60"
            y="73"
            textAnchor="middle"
            fontSize="43"
            fontWeight="800"
            letterSpacing="-2.2"
          >
            <tspan fill={`url(#goldW-${idSuffix})`} stroke="#14532D" strokeWidth="1.2" paintOrder="stroke">
              W
            </tspan>
            <tspan fill={`url(#white88-${idSuffix})`} stroke="#064E3B" strokeWidth="1.2" paintOrder="stroke">
              88
            </tspan>
          </text>
        </g>

        {/* Subtle glossy top arc */}
        <ellipse cx="60" cy="12" rx="68" ry="38" fill={`url(#topSheen-${idSuffix})`} />
        <rect
          x="1"
          y="1"
          width="118"
          height="118"
          rx="26"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.18"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
};
