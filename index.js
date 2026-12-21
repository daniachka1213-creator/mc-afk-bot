const mineflayer = require('mineflayer');
const express = require('express');

const app = express();
app.get('/', (req, res) => res.send('Бот працює!'));
app.listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'ВСТАВТЕ_IP_СЕРВЕРА', // Без порту! Наприклад: https://example.com
    port: 25565,                 // Вкажіть порт вашого сервера
    username: 'AFK_Bot',         // Нікнейм бота
    version: '1.20.4'            // Версія Minecraft вашого сервера
  });

  bot.on('spawn', () => {
    console.log('Бот зайшов на сервер!');
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
  });

  bot.on('end', () => {
    console.log('Відключено. Перезахід через 10 секунд...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => console.log('Помилка:', err));
}

createBot();
