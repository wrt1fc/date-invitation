import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { RomanticBackdrop, FADE_MASK } from './RomanticBackdrop';
import { tgSend, getNoAttempts } from '../telegram';
import bunnyBanner from '../../imports/bunny-note.jpg';
import { FoodIllustration } from './FoodIllustration';

type FoodType = 'pizza' | 'sushi' | 'shashlik' | 'cake' | 'wine';

const FOOD_NAMES: Record<string, string> = {
  pizza: 'Пицца', sushi: 'Суши', shashlik: 'Шашлык', cake: 'Торт', wine: 'Вино',
};

interface FinalSectionProps {
  selectedDate: Date | undefined;
  selectedTime: string | null;
  place: string;
  selectedFoods: string[];
}

export function FinalSection({ selectedDate, selectedTime, place, selectedFoods }: FinalSectionProps) {
  const sentRef = useRef(false);

  useEffect(() => {
    if (sentRef.current) return;
    sentRef.current = true;
    const dateText = selectedDate
      ? selectedDate.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
      : '—';
    const foods = selectedFoods.map((id) => FOOD_NAMES[id] || id).join(', ') || '—';
    tgSend(
      `💌 ДЕТАЛИ СВИДАНИЯ:\n📅 ${dateText}\n⏰ ${selectedTime || '—'}\n📍 ${place || '—'}\n🍽 ${foods}\n(попыток нажать «Нет»: ${getNoAttempts()})`
    );
  }, [selectedDate, selectedTime, place, selectedFoods]);

  useEffect(() => {
    const timer = setTimeout(() => {
      // немного конфетти
      confetti({
        particleCount: 32,
        spread: 55,
        startVelocity: 32,
        origin: { y: 0.6 },
        colors: ['#FF6B9D', '#C77DFF', '#FFD700', '#FF9EBC'],
        scalar: 0.9,
      });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const dateStr = selectedDate
    ? selectedDate.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' })
    : '';

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden"
      style={{ fontFamily: 'Nunito, sans-serif' }}
    >
      <RomanticBackdrop />

      <motion.div
        className="w-full max-w-md flex flex-col items-center gap-6 relative z-10"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        {/* Зайчик с листком — края растворяются в фон */}
        <div>
          <ImageWithFallback
            src={bunnyBanner}
            alt="Зайчик с листком"
            className="w-[240px] h-auto select-none"
            style={{ WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
          />
        </div>

        <motion.h2
          style={{ fontFamily: 'Dancing Script, cursive', fontSize: 'clamp(1.9rem, 7vw, 3rem)', color: '#7B2F8A', textAlign: 'center', lineHeight: 1.2 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          Рад, что не отказалась! 🥰
        </motion.h2>

        {/* Карточка деталей */}
        <motion.div
          className="w-full rounded-3xl p-6 flex flex-col gap-4 text-center"
          style={{
            background: 'rgba(255,255,255,0.9)',
            border: '1.5px solid rgba(199,125,255,0.3)',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 32px rgba(199,125,255,0.18)',
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.7rem', color: '#FF6B9D', lineHeight: 1.3 }}>
            Будь готова к {selectedTime || '19:00'}
          </p>
          <p style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.4rem', color: '#7B2F8A' }}>
            📍 {place || 'нашем месте'}
          </p>
          {dateStr && (
            <p style={{ color: '#9B59B6', fontSize: '0.95rem' }}>
              🗓 {dateStr}
            </p>
          )}

          {/* Что будем есть */}
          {selectedFoods.length > 0 && (
            <div className="flex flex-col items-center gap-2 pt-2">
              <p style={{ color: '#9B59B6', fontSize: '0.8rem' }}>Нас ждёт вкусное:</p>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                {selectedFoods.map((id) => (
                  <div key={id} className="flex flex-col items-center">
                    <div
                      className="rounded-2xl p-1"
                      style={{ background: 'rgba(199,125,255,0.1)' }}
                    >
                      <FoodIllustration type={id as FoodType} size={56} />
                    </div>
                    <span style={{ color: '#7B2F8A', fontSize: '0.72rem', fontWeight: 600 }}>
                      {FOOD_NAMES[id] || id}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        <motion.p
          style={{ color: '#9B59B6', fontSize: '0.9rem', textAlign: 'center' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          Стич и я будем считать дни до встречи 💕
        </motion.p>
      </motion.div>
    </div>
  );
}
