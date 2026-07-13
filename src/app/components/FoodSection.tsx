import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { RomanticBackdrop, FADE_MASK } from './RomanticBackdrop';
import bunnyPicnic from '../../imports/bunny-picnic.jpg';
import { FoodIllustration } from './FoodIllustration';

const FOOD_OPTIONS = [
  { id: 'pizza', name: 'Пицца', desc: 'Горячая и хрустящая', color: '#FFF4E4' },
  { id: 'sushi', name: 'Суши', desc: 'Свежие и нежные', color: '#FFE8F5' },
  { id: 'shashlik', name: 'Шашлык', desc: 'Ароматный на углях', color: '#FFEDE4' },
  { id: 'cake', name: 'Торт', desc: 'Сладкое завершение', color: '#F5E4FF' },
  { id: 'wine', name: 'Вино', desc: 'Для настроения', color: '#F3E9FB' },
] as const;

const MAX_SELECT = 2;

interface FoodSectionProps {
  selectedFoods: string[];
  onToggleFood: (id: string) => void;
  onNext: () => void;
}

export function FoodSection({ selectedFoods, onToggleFood, onNext }: FoodSectionProps) {
  const atMax = selectedFoods.length >= MAX_SELECT;

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start px-4 py-10 relative overflow-hidden"
      style={{ fontFamily: 'Nunito, sans-serif' }}
    >
      <RomanticBackdrop />

      <motion.div
        className="relative z-10 w-full max-w-2xl flex flex-col items-center gap-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        {/* Зайчик с пикником — края растворяются в фон */}
        <div>
          <ImageWithFallback
            src={bunnyPicnic}
            alt="Зайчик на пикнике"
            className="w-[200px] h-auto select-none"
            style={{ WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
          />
        </div>

        <div className="text-center">
          <h2 style={{ fontFamily: 'Dancing Script, cursive', fontSize: 'clamp(1.7rem, 6vw, 2.6rem)', color: '#7B2F8A' }}>
            Что будем есть? 🍽️
          </h2>
          <p style={{ color: '#9B59B6' }} className="text-sm opacity-80">
            Выбери до {MAX_SELECT} вариантов ({selectedFoods.length}/{MAX_SELECT})
          </p>
        </div>

        {/* Карточки товаров */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full">
          {FOOD_OPTIONS.map((food, idx) => {
            const isSelected = selectedFoods.includes(food.id);
            const disabled = !isSelected && atMax;
            return (
              <motion.button
                key={food.id}
                onClick={() => !disabled && onToggleFood(food.id)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: disabled ? 0.45 : 1, scale: 1 }}
                transition={{ delay: idx * 0.05, duration: 0.3 }}
                whileHover={!disabled ? { scale: 1.04, y: -4 } : {}}
                whileTap={!disabled ? { scale: 0.96 } : {}}
                className="relative flex flex-col items-center gap-2 p-4 rounded-3xl"
                style={{
                  background: 'rgba(255,255,255,0.9)',
                  border: isSelected ? '2.5px solid #FF6B9D' : '1.5px solid rgba(199,125,255,0.2)',
                  boxShadow: isSelected ? '0 8px 24px rgba(255,107,157,0.3)' : '0 4px 14px rgba(0,0,0,0.06)',
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  fontFamily: 'Nunito, sans-serif',
                  transition: 'border 0.2s, box-shadow 0.2s',
                }}
              >
                {/* Изображение товара */}
                <div
                  className="w-full flex items-center justify-center rounded-2xl py-2"
                  style={{ background: food.color }}
                >
                  <FoodIllustration type={food.id} size={92} />
                </div>

                <div className="text-center">
                  <p style={{ color: isSelected ? '#FF6B9D' : '#5A3070', fontWeight: 700 }}>{food.name}</p>
                  <p style={{ color: '#9B59B6', fontSize: '0.72rem', opacity: 0.75 }}>{food.desc}</p>
                </div>

                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center"
                      style={{ background: 'linear-gradient(135deg, #FF6B9D, #C77DFF)' }}
                    >
                      <span style={{ color: 'white', fontSize: '0.8rem' }}>✓</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {selectedFoods.length > 0 && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              onClick={onNext}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-12 py-4 rounded-2xl text-white cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, #FF6B9D, #C77DFF)',
                fontFamily: 'Dancing Script, cursive',
                fontSize: '1.4rem',
                fontWeight: 700,
                border: 'none',
                boxShadow: '0 6px 20px rgba(255,107,157,0.4)',
              }}
            >
              Продолжить 💕
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
