import React from 'react';

interface ViivaLogoProps {
  variant?: 'light' | 'gold' | 'plaque';
  className?: string;
}

export const ViivaLogo: React.FC<ViivaLogoProps> = ({
  variant = 'light',
  className = 'h-12 w-auto',
}) => {
  const isLight = variant === 'light';
  const isPlaque = variant === 'plaque';

  const goldStroke = isLight ? '#E2BC63' : '#9E741B';
  const goldFill = isLight ? '#E2BC63' : '#9E741B';
  const plaqueBg = isPlaque ? '#FAF3DF' : isLight ? '#FFFDF6' : '#FAF3DF';
  const plaqueStroke = isLight ? '#E8C97A' : '#B88D2A';
  const textFill = isLight ? '#8E6714' : '#8C6512';

  return (
    <svg
      viewBox="0 0 360 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Viiva Jewels"
    >
      <defs>
        <filter id="viiva-glow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#F5D27A" floodOpacity="0.65" />
        </filter>
        <linearGradient id="viiva-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DFBA62" />
          <stop offset="50%" stopColor="#A67B1E" />
          <stop offset="100%" stopColor="#C89E3C" />
        </linearGradient>
      </defs>

      {/* Outer Glowing Diamond Plaque */}
      <g filter={isLight || isPlaque ? 'url(#viiva-glow)' : undefined}>
        <polygon
          points="108,14 252,14 316,74 180,178 44,74"
          fill={plaqueBg}
          stroke={plaqueStroke}
          strokeWidth="2.5"
        />

        {/* Upper Diamond Crown Facets */}
        <polygon
          points="113,22 247,22 301,72 59,72"
          fill="none"
          stroke={goldStroke}
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Crown Internal Facets matching Viiva Jewels emblem */}
        <polygon points="122,28 150,28 134,54 106,54" fill={goldFill} />
        <polygon points="158,28 176,28 164,43" fill={goldFill} />
        <polygon points="184,28 202,28 196,43" fill={goldFill} />
        <polygon points="210,28 238,28 254,54 226,54" fill={goldFill} />
        <polygon points="156,42 169,66 143,66" fill={goldFill} />
        <polygon points="204,42 217,66 191,66" fill={goldFill} />
        <polygon points="82,66 112,35 100,66" fill={goldFill} opacity="0.85" />
        <polygon points="278,66 248,35 260,66" fill={goldFill} opacity="0.85" />

        {/* Lower Pavilion V-Stroke */}
        <polyline
          points="90,108 180,170 270,108"
          fill="none"
          stroke={goldStroke}
          strokeWidth="5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {/* Pavilion Facet Rays */}
        <polygon points="125,112 142,112 164,148" fill={goldFill} />
        <polygon points="235,112 218,112 196,148" fill={goldFill} />
        <polygon points="164,114 176,114 179,144" fill={goldFill} />
        <polygon points="196,114 184,114 181,144" fill={goldFill} />

        {/* Center Horizontal Ribbon Plaque */}
        <rect
          x="10"
          y="68"
          width="340"
          height="46"
          rx="4"
          fill={plaqueBg}
          stroke={plaqueStroke}
          strokeWidth="2.5"
        />

        {/* Serif Wordmark */}
        <text
          x="180"
          y="101"
          textAnchor="middle"
          fill={textFill}
          fontFamily="Georgia, 'Cormorant Garamond', 'Times New Roman', serif"
          fontWeight="700"
          fontSize="43"
          letterSpacing="0.5"
        >
          Viiva Jewels
        </text>
      </g>
    </svg>
  );
};
