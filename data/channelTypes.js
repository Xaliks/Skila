const emojis = require("./emojis.json");
const { ChannelType } = require("discord.js");

const channelTypes = {
	GuildText: "Текстовый канал",
	DM: "Личные сообщения",
	GuildVoice: "Голосовой канал",
	GroupDM: "Группа",
	GuildCategory: "Категория",
	GuildNews: "Новостной канал",
	GuildNewsThread: "Ветка в новостном канале",
	GuildPublicThread: "Публичная ветка",
	GuildPrivateThread: "Приватная ветка",
	GuildStageVoice: "Трибуна",
	GuildDirectory: "Guild Hub",
	GuildForum: "Форум",
};
const channelEmojis = {
	GuildText: emojis.channel_text,
	DM: emojis.channel_text,
	GuildVoice: emojis.channel_voice,
	GroupDM: emojis.channel_text,
	GuildCategory: emojis.channel_category,
	GuildNews: emojis.channel_news,
	GuildNewsThread: emojis.channel_news_thread,
	GuildPublicThread: emojis.channel_public_thread,
	GuildPrivateThread: emojis.channel_private_thread,
	GuildStageVoice: emojis.channel_stage,
	GuildDirectory: emojis.channel_news,
	GuildForum: emojis.channel_forum,
};

for (const channelType in ChannelType) {
	if (!(channelType in channelTypes)) {
		channelTypes[channelType] = channelTypes[ChannelType[channelType]];
	}
	if (!(channelType in channelEmojis)) {
		channelEmojis[channelType] = channelEmojis[ChannelType[channelType]];
	}
}

module.exports = {
	...channelTypes,
	emojis: channelEmojis,
	Flags: ChannelType,
};
