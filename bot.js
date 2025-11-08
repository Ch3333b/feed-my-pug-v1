import { Telegraf } from 'telegraf';
import express from 'express';

const BOT_TOKEN = 'ВСТАВЬ_СВОЙ_ТОКЕН';
const GAME_SHORT_NAME = 'pugcatcher';
const GAME_URL = 'https://ТВОЙ_ХОСТИНГ/index.html';

const bot = new Telegraf(BOT_TOKEN);
const app = express();

app.get('/', (_, res) => res.send('PugCatcher Bot is running'));

bot.start((ctx) => {
  ctx.reply(
    '🐶 Привет! Это игра Pug Catcher.\nНажми "Играть", чтобы начать!',
    {
      reply_markup: {
        inline_keyboard: [
          [{ text: '🎮 Играть', callback_game: { game_short_name: GAME_SHORT_NAME } }]
        ]
      }
    }
  );
});

bot.on('callback_query', async (ctx) => {
  if (ctx.callbackQuery.game_short_name === GAME_SHORT_NAME) {
    await ctx.answerGameQuery(GAME_URL);
  }
});

bot.launch();

console.log('✅ Bot запущен');
