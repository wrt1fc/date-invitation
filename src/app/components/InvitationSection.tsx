import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { RomanticBackdrop, FADE_MASK } from './RomanticBackdrop';
import { tgSend, reportNoAttempt } from '../telegram';
import bunnyHeart from '../../imports/bunny-heart.jpg';

const NO_MESSAGES = [
  'Ну пожалуйста! 🥺',
  'Ну пожалуйста-пожалуйста! 😢',
  'Стич очень просит! 🫶',
  'Ну соглашайся же! 💔',
  'Ну пожалуйста, ты не пожалеешь! 🍭',
];

interface InvitationSectionProps {
  onComplete: () => void;
}

export function InvitationSection({ onComplete }: InvitationSectionProps) {
  const [yesCount, setYesCount] = useState(0);
  const [noMessage, setNoMessage] = useState<string | null>(null);
  const [noMessageIdx, setNoMessageIdx] = useState(0);
  const [transitionOut, setTransitionOut] = useState(false);
  const navigatedRef = useRef(false);

  const noButtonRef = useRef<HTMLButtonElement>(null);
  const txRef = useRef(0);
  const tyRef = useRef(0);
  const [noTx, setNoTx] = useState(0);
  const [noTy, setNoTy] = useState(0);

  // Смещение не должно уводить кнопку за пределы экрана (важно на телефоне)
  const clampToViewport = () => {
    if (!noButtonRef.current) return;
    const rect = noButtonRef.current.getBoundingClientRect();
    const baseX = rect.left + rect.width / 2 - txRef.current;
    const baseY = rect.top + rect.height / 2 - tyRef.current;
    const pad = 16;
    const minTx = pad + rect.width / 2 - baseX;
    const maxTx = window.innerWidth - pad - rect.width / 2 - baseX;
    const minTy = pad + rect.height / 2 - baseY;
    const maxTy = window.innerHeight - pad - rect.height / 2 - baseY;
    txRef.current = Math.max(minTx, Math.min(maxTx, txRef.current));
    tyRef.current = Math.max(minTy, Math.min(maxTy, tyRef.current));
    setNoTx(txRef.current);
    setNoTy(tyRef.current);
  };

  // Кнопка "Нет" убегает от курсора (десктоп)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!noButtonRef.current) return;
      const rect = noButtonRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const threshold = 120;

      if (dist < threshold) {
        const angle = Math.atan2(dy, dx);
        const force = ((threshold - dist) / threshold) * 26;
        txRef.current -= Math.cos(angle) * force;
        tyRef.current -= Math.sin(angle) * force;
        clampToViewport();
      }
    };
    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // После touchstart браузер шлёт ещё и click — не считаем его вторым нажатием
  const touchHandledRef = useRef(false);

  // На телефоне курсора нет — кнопка отпрыгивает в случайную сторону при касании
  const fleeFromTouch = () => {
    const jump = 130 + Math.random() * 80;
    const angle = Math.random() * Math.PI * 2;
    txRef.current += Math.cos(angle) * jump;
    tyRef.current += Math.sin(angle) * jump;
    clampToViewport();
  };

  const launchFireworks = useCallback(() => {
    const colors = ['#FF6B9D', '#C77DFF', '#FF9EBC', '#FFD700'];
    // немного конфетти — один короткий залп
    confetti({ particleCount: 28, spread: 55, startVelocity: 32, origin: { y: 0.6 }, colors, scalar: 0.9 });
  }, []);

  const agreedRef = useRef(false);

  const handleYes = useCallback(() => {
    const newCount = yesCount + 1;
    setYesCount(newCount);
    launchFireworks();

    if (newCount >= 3 && !agreedRef.current) {
      agreedRef.current = true;
      tgSend('💖 ОНА СОГЛАСИЛАСЬ пойти на свидание! Сейчас выбирает дату и место…');
      setTransitionOut(true);
      setTimeout(() => {
        if (!navigatedRef.current) {
          navigatedRef.current = true;
          onComplete();
        }
      }, 1600);
    }
  }, [yesCount, launchFireworks, onComplete]);

  const handleNo = () => {
    reportNoAttempt();
    setNoMessage(NO_MESSAGES[noMessageIdx % NO_MESSAGES.length]);
    setNoMessageIdx((i) => i + 1);
    setTimeout(() => setNoMessage(null), 2800);
  };

  // Сердце растёт с каждым "Да"
  const heartScale = 1 + yesCount * 0.6;

  return (
    <motion.div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4"
      style={{ fontFamily: 'Nunito, sans-serif' }}
      animate={transitionOut ? { opacity: 0, scale: 0.94 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      <RomanticBackdrop />

      <motion.div
        className="relative z-10 flex flex-col items-center gap-5 max-w-md w-full"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <div className="text-center">
          <motion.h1
            style={{
              fontFamily: 'Dancing Script, cursive',
              fontSize: 'clamp(2.2rem, 8vw, 3.4rem)',
              color: '#7B2F8A',
              lineHeight: 1.2,
              textShadow: '0 2px 12px rgba(199,125,255,0.3)',
            }}
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Пойдёшь со мной на свидание? 💝
          </motion.h1>
          <p style={{ color: '#9B59B6' }} className="mt-2 opacity-80">
            Нажми «Да» три раза 😊
          </p>
        </div>

        {/* Зайчик с сердцем — края растворяются в фон */}
        <div>
          <ImageWithFallback
            src={bunnyHeart}
            alt="Зайчик с сердцем"
            className="w-[260px] h-auto select-none pointer-events-none"
            style={{ WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
          />
        </div>

        {/* Кнопки "Да" (в форме сердца) и "Нет" рядом */}
        <div className="relative flex items-center justify-center gap-6 w-full min-h-[120px]">
          <motion.button
            onClick={handleYes}
            className="cursor-pointer"
            style={{
              width: '110px',
              height: '110px',
              border: 'none',
              background: 'transparent',
              padding: 0,
            }}
            animate={{ scale: heartScale * 0.9 }}
            transition={{ scale: { type: 'spring', stiffness: 200, damping: 12 } }}
            whileHover={{ scale: heartScale * 0.98 }}
            whileTap={{ scale: heartScale * 0.82 }}
          >
            <svg viewBox="0 0 100 100" width="100%" height="100%">
              <defs>
                <linearGradient id="yesHeartGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FF6B9D" />
                  <stop offset="100%" stopColor="#FF3D71" />
                </linearGradient>
              </defs>
              <path
                d="M50 88 C12 60 6 34 24 22 C36 14 48 20 50 32 C52 20 64 14 76 22 C94 34 88 60 50 88 Z"
                fill="url(#yesHeartGrad)"
                stroke="#fff"
                strokeWidth="3"
              />
              <text
                x="50"
                y="52"
                textAnchor="middle"
                fill="white"
                style={{ fontFamily: 'Dancing Script, cursive', fontWeight: 700 }}
                fontSize="26"
              >
                Да!
              </text>
            </svg>
          </motion.button>

          <button
            ref={noButtonRef}
            onClick={() => {
              if (touchHandledRef.current) {
                touchHandledRef.current = false;
                return;
              }
              handleNo();
            }}
            onTouchStart={() => {
              touchHandledRef.current = true;
              fleeFromTouch();
              handleNo();
            }}
            style={{
              transform: `translate(${noTx}px, ${noTy}px)`,
              transition: 'transform 0.18s ease-out',
              touchAction: 'none',
              fontFamily: 'Nunito, sans-serif',
              background: 'rgba(180,180,200,0.25)',
              border: '1.5px solid rgba(150,150,180,0.4)',
              color: '#888',
              borderRadius: '12px',
              padding: '10px 22px',
              cursor: 'pointer',
              fontSize: '1rem',
              backdropFilter: 'blur(4px)',
            }}
          >
            Нет 🙈
          </button>
        </div>

        {/* Сообщение "Ну пожалуйста" */}
        <AnimatePresence>
          {noMessage && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              className="px-5 py-3 rounded-2xl text-center"
              style={{
                background: 'rgba(255,255,255,0.85)',
                border: '1.5px solid rgba(255,107,157,0.3)',
                color: '#9B59B6',
                fontFamily: 'Dancing Script, cursive',
                fontSize: '1.4rem',
                backdropFilter: 'blur(8px)',
              }}
            >
              {noMessage}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Прогресс */}
        <div className="flex items-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              style={{ fontSize: '22px' }}
              animate={{ scale: i < yesCount ? [1, 1.4, 1] : 1, opacity: i < yesCount ? 1 : 0.3 }}
              transition={{ duration: 0.4 }}
            >
              {i < yesCount ? '💗' : '🤍'}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
