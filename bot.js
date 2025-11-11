const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'YOUR_ATERNOS_IP', // حط هنا عنوان السيرفر
  port: 25565,
  username: 'AFK_Bot',
  version: false
});

bot.on('spawn', () => console.log('✅ Bot connected'));
bot.on('end', () => setTimeout(() => process.exit(1), 5000));
bot.on('error', err => console.log('⚠️ Bot error', err));

setInterval(() => {
  if (bot.entity && bot.health > 0) bot.chat('AFK guard online 😴');
}, 300000);
