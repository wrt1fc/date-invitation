import { useState } from 'react';
import { DayPicker } from 'react-day-picker';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { RomanticBackdrop, FADE_MASK } from './RomanticBackdrop';
import bunnyPicnic from '../../imports/bunny-picnic.jpg';
import { ru } from 'date-fns/locale';
import 'react-day-picker/dist/style.css';

const TIME_SLOTS = ['12:00', '14:00', '16:00', '18:00', '19:00', '20:00'];

interface CalendarSectionProps {
  selectedDate: Date | undefined;
  selectedTime: string | null;
  place: string;
  onDateChange: (date: Date | undefined) => void;
  onTimeChange: (time: string) => void;
  onPlaceChange: (place: string) => void;
  onNext: () => void;
}

export function CalendarSection({
  selectedDate,
  selectedTime,
  place,
  onDateChange,
  onTimeChange,
  onPlaceChange,
  onNext,
}: CalendarSectionProps) {
  const [today] = useState(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  });
  const canProceed = selectedDate && selectedTime && place.trim().length > 0;

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start px-4 py-10 relative overflow-hidden"
      style={{ fontFamily: 'Nunito, sans-serif' }}
    >
      <RomanticBackdrop />

      <motion.div
        className="relative z-10 w-full max-w-lg flex flex-col items-center gap-6"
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
            Когда тебе удобно? 📅
          </h2>
          <p style={{ color: '#9B59B6' }} className="text-sm opacity-80">
            Выбери дату, время и впиши место
          </p>
        </div>

        {/* Календарь */}
        <div
          className="w-full rounded-3xl p-4 shadow-lg flex justify-center"
          style={{ background: 'rgba(255,255,255,0.85)', border: '1.5px solid rgba(199,125,255,0.2)', backdropFilter: 'blur(12px)' }}
        >
          <style>{`
            .rdp { --rdp-cell-size: 42px; --rdp-accent-color: #C77DFF; --rdp-background-color: rgba(199,125,255,0.12); margin: 0 auto; font-family: Nunito, sans-serif; }
            .rdp-day_selected:not(.rdp-day_range_middle) { background: linear-gradient(135deg, #FF6B9D, #C77DFF) !important; color: white !important; border-radius: 50% !important; }
            .rdp-day_today:not(.rdp-day_selected) { color: #FF6B9D !important; font-weight: 700; }
            .rdp-button:hover:not([disabled]):not(.rdp-day_selected) { background: rgba(199,125,255,0.2) !important; border-radius: 50%; }
            .rdp-head_cell { color: #9B59B6; font-weight: 600; }
            .rdp-caption_label { color: #7B2F8A; font-weight: 700; font-family: Dancing Script, cursive; font-size: 1.3rem; text-transform: capitalize; }
            .rdp-nav_button { color: #C77DFF !important; }
          `}</style>
          <DayPicker
            mode="single"
            locale={ru}
            selected={selectedDate}
            onSelect={onDateChange}
            disabled={{ before: today }}
            showOutsideDays
          />
        </div>

        {/* Время */}
        <AnimatePresence>
          {selectedDate && (
            <motion.div
              className="w-full flex flex-col gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3 style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.5rem', color: '#7B2F8A', textAlign: 'center' }}>
                Во сколько встретимся? ⏰
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <motion.button
                    key={slot}
                    onClick={() => onTimeChange(slot)}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                    className="py-3 rounded-xl cursor-pointer"
                    style={{
                      background: selectedTime === slot ? 'linear-gradient(135deg, #FF6B9D, #C77DFF)' : 'rgba(199,125,255,0.12)',
                      color: selectedTime === slot ? 'white' : '#7B2F8A',
                      border: selectedTime === slot ? 'none' : '1.5px solid rgba(199,125,255,0.3)',
                      fontFamily: 'Nunito, sans-serif',
                      fontWeight: 600,
                    }}
                  >
                    {slot}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Место */}
        <AnimatePresence>
          {selectedTime && (
            <motion.div
              className="w-full flex flex-col gap-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3 style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.5rem', color: '#7B2F8A', textAlign: 'center' }}>
                Где встретимся? 📍
              </h3>
              <input
                type="text"
                value={place}
                onChange={(e) => onPlaceChange(e.target.value)}
                placeholder="Впиши место встречи..."
                className="w-full px-5 py-3 rounded-2xl outline-none"
                style={{
                  background: 'rgba(255,255,255,0.85)',
                  border: '1.5px solid rgba(199,125,255,0.35)',
                  color: '#5A2070',
                  fontFamily: 'Nunito, sans-serif',
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {canProceed && (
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
              А что поедим? 🍽️
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
