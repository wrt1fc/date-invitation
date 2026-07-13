import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { InvitationSection } from './components/InvitationSection';
import { CalendarSection } from './components/CalendarSection';
import { FoodSection } from './components/FoodSection';
import { FinalSection } from './components/FinalSection';

type Screen = 'invitation' | 'calendar' | 'food' | 'final';

const SCREEN_ORDER: Screen[] = ['invitation', 'calendar', 'food', 'final'];

export default function App() {
  const [screen, setScreen] = useState<Screen>('invitation');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [place, setPlace] = useState('');
  const [selectedFoods, setSelectedFoods] = useState<string[]>([]);
  const [direction, setDirection] = useState(1);

  const navigate = (to: Screen) => {
    const fromIdx = SCREEN_ORDER.indexOf(screen);
    const toIdx = SCREEN_ORDER.indexOf(to);
    setDirection(toIdx > fromIdx ? 1 : -1);
    setScreen(to);
  };

  const toggleFood = (id: string) => {
    setSelectedFoods((prev) => {
      if (prev.includes(id)) return prev.filter((f) => f !== id);
      if (prev.length >= 2) return prev;
      return [...prev, id];
    });
  };

  const variants = {
    enter: (dir: number) => ({ x: dir * 60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir * -60, opacity: 0 }),
  };

  const wrap = (key: Screen, children: React.ReactNode, scroll = false) => (
    <motion.div
      key={key}
      custom={direction}
      variants={variants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      className={`absolute inset-0 ${scroll ? 'overflow-y-auto' : ''}`}
    >
      {children}
    </motion.div>
  );

  return (
    <div className="relative size-full overflow-hidden">
      <AnimatePresence mode="wait" custom={direction}>
        {screen === 'invitation' &&
          wrap('invitation', <InvitationSection onComplete={() => navigate('calendar')} />)}

        {screen === 'calendar' &&
          wrap(
            'calendar',
            <CalendarSection
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              place={place}
              onDateChange={setSelectedDate}
              onTimeChange={setSelectedTime}
              onPlaceChange={setPlace}
              onNext={() => navigate('food')}
            />,
            true
          )}

        {screen === 'food' &&
          wrap(
            'food',
            <FoodSection selectedFoods={selectedFoods} onToggleFood={toggleFood} onNext={() => navigate('final')} />,
            true
          )}

        {screen === 'final' &&
          wrap(
            'final',
            <FinalSection
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              place={place}
              selectedFoods={selectedFoods}
            />,
            true
          )}
      </AnimatePresence>
    </div>
  );
}
