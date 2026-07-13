// Фон, повторяющий текстуру приложенных фото:
// нежный тёплый розовый градиент + разбросанные мягкие сердечки.
// Статичный (без анимации), чтобы фото сливалось с фоном бесшовно.

// Плавное растворение краёв фото в фон — общая маска для всех картинок
export const FADE_MASK =
  'radial-gradient(ellipse 68% 68% at 50% 48%, #000 42%, rgba(0,0,0,0.5) 66%, transparent 86%)';

const HEARTS = [
  { x: 8, y: 12, s: 26, o: 0.35, r: -12 },
  { x: 82, y: 9, s: 20, o: 0.3, r: 10 },
  { x: 18, y: 40, s: 16, o: 0.25, r: 8 },
  { x: 91, y: 34, s: 22, o: 0.32, r: -8 },
  { x: 6, y: 68, s: 18, o: 0.28, r: 14 },
  { x: 88, y: 66, s: 26, o: 0.3, r: -10 },
  { x: 14, y: 88, s: 20, o: 0.26, r: 6 },
  { x: 78, y: 90, s: 16, o: 0.24, r: -6 },
  { x: 46, y: 6, s: 14, o: 0.22, r: 0 },
  { x: 52, y: 94, s: 18, o: 0.22, r: 4 },
  { x: 30, y: 22, s: 12, o: 0.2, r: -14 },
  { x: 68, y: 20, s: 14, o: 0.2, r: 12 },
];

function SoftHeart({ size, color = '#F4A9B8' }: { size: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <path
        d="M50 86 C14 60 8 36 26 24 C38 16 48 22 50 34 C52 22 62 16 74 24 C92 36 86 60 50 86 Z"
        fill={color}
      />
    </svg>
  );
}

export function RomanticBackdrop() {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 38%, #FDF0F0 0%, #FBE6E8 45%, #F7D9DE 78%, #F3CFD6 100%)',
      }}
    >
      {HEARTS.map((h, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: `${h.x}%`,
            top: `${h.y}%`,
            opacity: h.o,
            transform: `rotate(${h.r}deg)`,
          }}
        >
          <SoftHeart size={h.s} />
        </div>
      ))}
    </div>
  );
}
