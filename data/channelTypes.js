const emojis = require("./emojis.json");

module.exports = {
	GUILD_TEXT: "Текстовый канал",
	DM: "Личные сообщения",
	GUILD_VOICE: "Голосовой канал",
	GUILD_NEWS: "Новостной канал",
	GUILD_NEWS_THREAD: "Ветка",
	GUILD_CATEGORY: "Категория",
	GUILD_PUBLIC_THREAD: "Публичная ветка",
	GUILD_PRIVATE_THREAD: "Приватная ветка",
	GUILD_STAGE_VOICE: "Трибуна",
	GUILD_DIRECTORY: "Guild Hub",
	GUILD_FORUM: "Форум",
	emojis: {
		GUILD_TEXT: emojis.text_channel,
		DM: emojis.text_channel,
		GUILD_VOICE: emojis.voice_channel,
		GUILD_NEWS: emojis.news_channel,
		GUILD_CATEGORY: emojis.category_channel,
		GUILD_NEWS_THREAD: emojis.news_thread_channel,
		GUILD_PUBLIC_THREAD: emojis.public_thread_channel,
		GUILD_PRIVATE_THREAD: emojis.private_thread_channel,
		GUILD_STAGE_VOICE: emojis.stage_channel,
		GUILD_DIRECTORY: emojis.news_channel,
		GUILD_FORUM: emojis.forum_channel,
	},
};
