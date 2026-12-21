const mineflayer = require('mineflayer');
const express = require('express');

const app = express();
app.get('/', (req, res) => res.send('Бот працює!'));
app.listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: '5.180.82.221',
    port: 12458,
    username: 'AFK_Bot',
    version: '1.21.11'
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
