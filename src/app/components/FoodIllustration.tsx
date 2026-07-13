type FoodType = 'pizza' | 'sushi' | 'shashlik' | 'cake' | 'wine';

interface FoodIllustrationProps {
  type: FoodType;
  size?: number;
}

export function FoodIllustration({ type, size = 120 }: FoodIllustrationProps) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 120 120',
    xmlns: 'http://www.w3.org/2000/svg',
  };

  if (type === 'pizza') {
    return (
      <svg {...common}>
        {/* Slice */}
        <path d="M60 12 L108 100 Q60 116 12 100 Z" fill="#F4B840" />
        <path d="M60 12 L100 92 Q60 106 20 92 Z" fill="#E5352B" opacity="0.9" />
        {/* Crust */}
        <path d="M12 100 Q60 116 108 100 L104 108 Q60 124 16 108 Z" fill="#D99A3C" />
        {/* Cheese drips */}
        <path d="M60 12 L108 100 Q60 116 12 100 Z" fill="#FFD98A" opacity="0.5" />
        {/* Pepperoni */}
        <circle cx="52" cy="52" r="8" fill="#C42B26" />
        <circle cx="74" cy="70" r="9" fill="#C42B26" />
        <circle cx="48" cy="82" r="7" fill="#C42B26" />
        {/* Basil */}
        <ellipse cx="70" cy="48" rx="5" ry="3" fill="#4CAF50" transform="rotate(30 70 48)" />
        <ellipse cx="58" cy="72" rx="5" ry="3" fill="#4CAF50" transform="rotate(-20 58 72)" />
        {/* Shine */}
        <circle cx="56" cy="46" r="2" fill="#fff" opacity="0.6" />
      </svg>
    );
  }

  if (type === 'sushi') {
    return (
      <svg {...common}>
        {/* Plate */}
        <ellipse cx="60" cy="92" rx="46" ry="12" fill="#EADCF7" />
        {/* Nori base */}
        <rect x="30" y="52" width="60" height="34" rx="10" fill="#2E2E3A" />
        {/* Rice */}
        <rect x="34" y="56" width="52" height="26" rx="8" fill="#FBF7F0" />
        {/* Salmon top */}
        <rect x="34" y="44" width="52" height="18" rx="9" fill="#FF8A5B" />
        <path d="M40 50 H80 M40 55 H80" stroke="#FFB08A" strokeWidth="2.5" strokeLinecap="round" />
        {/* Second piece */}
        <rect x="66" y="60" width="34" height="24" rx="8" fill="#2E2E3A" />
        <rect x="70" y="63" width="26" height="18" rx="6" fill="#FBF7F0" />
        <circle cx="83" cy="72" r="6" fill="#FF8A5B" />
        <circle cx="83" cy="72" r="3" fill="#FFC2A3" />
        {/* Shine */}
        <ellipse cx="48" cy="49" rx="6" ry="2.5" fill="#fff" opacity="0.5" />
      </svg>
    );
  }

  if (type === 'shashlik') {
    return (
      <svg {...common}>
        {/* Skewer */}
        <line x1="18" y1="26" x2="102" y2="94" stroke="#B8905A" strokeWidth="4" strokeLinecap="round" />
        {/* Meat + veg chunks */}
        <circle cx="34" cy="38" r="11" fill="#8B4A2F" />
        <rect x="42" y="42" width="16" height="16" rx="5" fill="#E5352B" transform="rotate(38 50 50)" />
        <circle cx="62" cy="60" r="11" fill="#8B4A2F" />
        <rect x="66" y="60" width="16" height="16" rx="5" fill="#4CAF50" transform="rotate(38 74 68)" />
        <circle cx="88" cy="80" r="11" fill="#8B4A2F" />
        {/* Char marks */}
        <path d="M30 34 L38 42 M58 56 L66 64 M84 76 L92 84" stroke="#5A2E1C" strokeWidth="2" strokeLinecap="round" />
        {/* Shine */}
        <circle cx="31" cy="35" r="2.5" fill="#C98" opacity="0.7" />
        {/* Smoke */}
        <path d="M40 24 q4 -6 0 -12 q-4 -6 0 -12" stroke="#ccc" strokeWidth="2" fill="none" opacity="0.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'cake') {
    return (
      <svg {...common}>
        {/* Plate */}
        <ellipse cx="60" cy="104" rx="42" ry="9" fill="#EADCF7" />
        {/* Bottom layer */}
        <rect x="30" y="66" width="60" height="34" rx="6" fill="#F9C6D9" />
        {/* Cream filling */}
        <rect x="30" y="62" width="60" height="8" fill="#FFF0F5" />
        {/* Top layer */}
        <rect x="30" y="46" width="60" height="20" rx="6" fill="#F7A8C4" />
        {/* Frosting drips */}
        <path d="M30 52 q7 10 15 0 q7 10 15 0 q7 10 15 0 q7 10 15 0 V46 H30 Z" fill="#FFFFFF" />
        {/* Cherry */}
        <circle cx="60" cy="38" r="7" fill="#E5352B" />
        <path d="M60 31 q6 -8 10 -10" stroke="#4CAF50" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {/* Candle */}
        <rect x="58" y="20" width="4" height="14" fill="#7FD1FF" rx="1" />
        <ellipse cx="60" cy="17" rx="3" ry="5" fill="#FFB03A" />
        {/* Sprinkles */}
        <circle cx="44" cy="56" r="2" fill="#7FD1FF" />
        <circle cx="76" cy="58" r="2" fill="#FFD98A" />
        <circle cx="60" cy="60" r="2" fill="#4CAF50" />
      </svg>
    );
  }

  // wine
  return (
    <svg {...common}>
      {/* Bowl */}
      <path d="M38 20 Q60 60 82 20 Q82 54 60 60 Q38 54 38 20 Z" fill="#F3E9FB" opacity="0.9" />
      {/* Wine */}
      <path d="M42 30 Q60 52 78 30 Q78 50 60 56 Q42 50 42 30 Z" fill="#8E2649" />
      <path d="M42 30 Q60 52 78 30 Q78 50 60 56 Q42 50 42 30 Z" fill="#B23A6B" opacity="0.4" />
      {/* Shine */}
      <path d="M48 30 Q52 42 58 50" stroke="#fff" strokeWidth="2.5" fill="none" opacity="0.4" strokeLinecap="round" />
      {/* Stem */}
      <rect x="57.5" y="60" width="5" height="30" fill="#DAD0E8" />
      {/* Base */}
      <ellipse cx="60" cy="94" rx="20" ry="6" fill="#DAD0E8" />
      <ellipse cx="60" cy="92" rx="20" ry="6" fill="#EADCF7" />
      {/* Sparkle */}
      <text x="86" y="26" fontSize="12">✨</text>
    </svg>
  );
}
