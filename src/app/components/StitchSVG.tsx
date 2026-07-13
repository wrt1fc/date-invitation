type StitchPose = 'happy' | 'excited' | 'sad' | 'pointing' | 'thinking' | 'hearts';

interface StitchSVGProps {
  pose?: StitchPose;
  size?: number;
  className?: string;
}

export function StitchSVG({ pose = 'happy', size = 160, className = '' }: StitchSVGProps) {
  const isSad = pose === 'sad';
  const isExcited = pose === 'excited';
  const isPointing = pose === 'pointing';

  return (
    <svg
      viewBox="0 0 130 175"
      width={size}
      height={(size * 175) / 130}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Left ear */}
      <ellipse cx="35" cy={isSad ? 52 : 35} rx="17" ry="38" fill="#2E6DBF" transform={isSad ? 'rotate(30 35 52)' : 'rotate(-18 35 35)'} />
      <ellipse cx="35" cy={isSad ? 52 : 35} rx="10" ry="25" fill="#80B8EC" transform={isSad ? 'rotate(30 35 52)' : 'rotate(-18 35 35)'} />

      {/* Right ear */}
      <ellipse cx="95" cy={isSad ? 52 : 35} rx="17" ry="38" fill="#2E6DBF" transform={isSad ? 'rotate(-30 95 52)' : 'rotate(18 95 35)'} />
      <ellipse cx="95" cy={isSad ? 52 : 35} rx="10" ry="25" fill="#80B8EC" transform={isSad ? 'rotate(-30 95 52)' : 'rotate(18 95 35)'} />

      {/* Head */}
      <ellipse cx="65" cy="82" rx="52" ry="48" fill="#4A90E2" />
      <ellipse cx="65" cy="96" rx="30" ry="22" fill="#80B8EC" opacity="0.45" />

      {/* Eyes */}
      <ellipse cx="50" cy="78" rx="12" ry="14" fill="#0D1B2A" />
      <ellipse cx="80" cy="78" rx="12" ry="14" fill="#0D1B2A" />
      <circle cx="55" cy="72" r="4.5" fill="white" />
      <circle cx="85" cy="72" r="4.5" fill="white" />
      <circle cx="53" cy="70" r="2" fill="white" />
      <circle cx="83" cy="70" r="2" fill="white" />

      {/* Nose */}
      <ellipse cx="65" cy="93" rx="6.5" ry="5" fill="#0D1B2A" />

      {/* Mouth */}
      {isSad ? (
        <path d="M50 108 Q65 100 80 108" stroke="#0D1B2A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M49 108 Q65 124 81 108" stroke="#0D1B2A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}

      {/* Cheeks */}
      <ellipse cx="30" cy="88" rx="6" ry="4" fill="#3A7DD4" opacity="0.6" />
      <ellipse cx="100" cy="88" rx="6" ry="4" fill="#3A7DD4" opacity="0.6" />

      {/* Body */}
      <ellipse cx="65" cy="150" rx="35" ry="28" fill="#3578CC" />
      <ellipse cx="65" cy="156" rx="20" ry="16" fill="#80B8EC" opacity="0.45" />

      {/* Arms */}
      {isPointing ? (
        <>
          <ellipse cx="18" cy="148" rx="12" ry="18" fill="#4A90E2" transform="rotate(25 18 148)" />
          <ellipse cx="112" cy="138" rx="10" ry="20" fill="#4A90E2" transform="rotate(-60 112 138)" />
          <circle cx="120" cy="122" r="7" fill="#4A90E2" />
        </>
      ) : isExcited ? (
        <>
          <ellipse cx="22" cy="135" rx="11" ry="20" fill="#4A90E2" transform="rotate(-35 22 135)" />
          <ellipse cx="108" cy="135" rx="11" ry="20" fill="#4A90E2" transform="rotate(35 108 135)" />
        </>
      ) : pose === 'thinking' ? (
        <>
          <ellipse cx="108" cy="148" rx="11" ry="20" fill="#4A90E2" transform="rotate(-15 108 148)" />
          <ellipse cx="22" cy="140" rx="11" ry="20" fill="#4A90E2" transform="rotate(40 22 140)" />
          <circle cx="15" cy="128" r="8" fill="#4A90E2" />
        </>
      ) : (
        <>
          <ellipse cx="22" cy="148" rx="11" ry="20" fill="#4A90E2" transform="rotate(15 22 148)" />
          <ellipse cx="108" cy="148" rx="11" ry="20" fill="#4A90E2" transform="rotate(-15 108 148)" />
        </>
      )}

      {/* Legs */}
      <ellipse cx="48" cy="173" rx="13" ry="8" fill="#2E6DBF" />
      <ellipse cx="82" cy="173" rx="13" ry="8" fill="#2E6DBF" />

      {/* Extras */}
      {isExcited && (
        <>
          <text x="98" y="65" fontSize="14" textAnchor="middle">✨</text>
          <text x="25" y="60" fontSize="11" textAnchor="middle">💖</text>
        </>
      )}
      {pose === 'hearts' && (
        <>
          <text x="100" y="50" fontSize="16" textAnchor="middle">💕</text>
          <text x="18" y="55" fontSize="12" textAnchor="middle">💗</text>
          <text x="110" y="80" fontSize="10" textAnchor="middle">💖</text>
        </>
      )}
      {pose === 'thinking' && (
        <>
          <circle cx="112" cy="55" r="3" fill="#FFB6C1" opacity="0.8" />
          <circle cx="118" cy="44" r="5" fill="#FFB6C1" opacity="0.8" />
          <circle cx="126" cy="31" r="8" fill="#FFB6C1" opacity="0.8" />
          <text x="126" y="35" fontSize="9" textAnchor="middle">❓</text>
        </>
      )}
    </svg>
  );
}
