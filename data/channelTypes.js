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
	GuildText: emojis.text_channel,
	DM: emojis.text_channel,
	GuildVoice: emojis.voice_channel,
	GroupDM: emojis.text_channel,
	GuildCategory: emojis.category_channel,
	GuildNews: emojis.news_channel,
	GuildNewsThread: emojis.news_thread_channel,
	GuildPublicThread: emojis.public_thread_channel,
	GuildPrivateThread: emojis.private_thread_channel,
	GuildStageVoice: emojis.stage_channel,
	GuildDirectory: emojis.news_channel,
	GuildForum: emojis.forum_channel,
};

for (const channelType in ChannelType) {
	if (!(channelType in channelTypes)) channelTypes[channelType] = channelTypes[ChannelType[channelType]];
	if (!(channelType in channelEmojis)) channelEmojis[channelType] = channelEmojis[ChannelType[channelType]];
}

module.exports = {
	...channelTypes,
	emojis: channelEmojis,
	Flags: ChannelType,
};
