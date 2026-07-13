// ================================================================
// НАСТРОЙКА TELEGRAM — впиши свои данные:
// 1) Создай бота у @BotFather → получишь токен
// 2) Напиши своему боту любое сообщение (иначе он не сможет писать тебе)
// 3) Узнай свой chat_id у бота @userinfobot
// ================================================================
const TG_BOT_TOKEN = 'ВСТАВЬ_СЮДА_ТОКЕН_БОТА';
const TG_CHAT_ID = 'ВСТАВЬ_СЮДА_СВОЙ_CHAT_ID';

// Счётчик попыток нажать «Нет» — уходит в финальное сообщение
let noAttempts = 0;
export function reportNoAttempt() {
  noAttempts++;
}
export function getNoAttempts() {
  return noAttempts;
}

export function tgSend(text: string): Promise<boolean> {
  if (!TG_BOT_TOKEN || TG_BOT_TOKEN.startsWith('ВСТАВЬ')) {
    console.warn('Telegram не настроен: впиши токен и chat_id в src/app/telegram.ts');
    return Promise.resolve(false);
  }
  return fetch(`https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: TG_CHAT_ID, text }),
  })
    .then((r) => r.ok)
    .catch(() => false);
}
