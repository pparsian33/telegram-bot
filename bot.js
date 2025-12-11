const TelegramBot = require('node-telegram-bot-api');

const token = "8259007366:AAGAzYYiGwIu5pPu09bjTRM4Hw8ujXMsA4M"; // توکن رباتت از BotFather

const bot = new TelegramBot(token, { polling: true });

// وقتی کاربر /start بفرسته
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "سلام! ربات ساده من فعال شد 😄");
});

// وقتی کاربر هر پیام متنی بفرسته
bot.on('message', (msg) => {
  if (msg.text !== "/start") {
    bot.sendMessage(msg.chat.id, `پیامت رو گرفتم:\n${msg.text}`);
  }
});