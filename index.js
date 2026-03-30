const TelegramBot = require('node-telegram-bot-api');
const token = '6268048722:AAG2DNF-N0zCOb1xNUzCADsg0Rtrkyq2B1E';
const bot = new TelegramBot(token, { polling: true });
bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    const messageText = msg.text;
  
    if (messageText === 'salom') {
      bot.sendMessage(chatId, 'nimalar deyapsan manjalaqi');
    }
  });