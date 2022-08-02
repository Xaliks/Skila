const { escapeMarkdown, Constants } = require("discord.js");
const Embed = require("../../system/structures/Embed");
const channelTypes = require("../../data/channelTypes");
const regions = require("../../data/regions.json");

module.exports.run = async (message, args) => {
	let channel = message.channel;
	if (args.length) channel = await bot.functions.findChannel(message, args.join(" "));

	if (!channel) return bot.functions.error(message, "Указанный канал не найден!", this);

	const embed = new Embed()
		.setAuthor({ name: "Информация о канале" })
		.addFields([
			{
				name: "Название",
				value: escapeMarkdown(channel.name),
				inline: true,
			},
			{
				name: "Тип",
				value: `${channelTypes.emojis[channel.type]} ${channelTypes[channel.type]}`,
				inline: true,
			},
		])
		.setFooter({ text: `ID: ${channel.id}` });

	if (channel.topic) embed.setDescription(channel.topic);
	if ("nsfw" in channel) embed.addField("NSFW", channel.nsfw ? "`✅` Да" : "`❌` Нет", true);
	if (channel.rateLimitPerUser) {
		embed.addField("Медленный режим", bot.functions.time(channel.rateLimitPerUser * 1000), true);
	}

	if (Constants.VoiceBasedChannelTypes.includes(channel.type)) {
		embed.addFields([
			{
				name: "Битрейт",
				value: `${channel.bitrate / 1000}kbps`,
				inline: true,
			},
			{
				name: "Регион",
				value: regions[channel.rtcRegion] || "Автоматический",
				inline: true,
			},
		]);

		if (channel.userLimit) embed.addField("Лимит участников", channel.userLimit.toString(), true);
		if (channel.members.size) {
			embed.addField("Участников в канале", channel.members.size.toString(), true);
		}
	}

	const parentChannel = message.guild.channels.cache.get(channel.parentId);
	if (Constants.ThreadChannelTypes.includes(channel.type)) {
		const owner = await bot.users.fetch(channel.ownerId).catch(() => null);

		embed.addFields([
			{
				name: "Архивирован",
				value: channel.archived ? "`✅` Да" : "`❌` Нет",
				inline: true,
			},
			{
				name: "Участников в ветке",
				value: Intl.NumberFormat("ru-RU").format(channel.memberCount),
				inline: true,
			},
			{
				name: "Создатель",
				value: escapeMarkdown(owner?.tag || "Неизвестно"),
				inline: true,
			},
			{
				name: "Основной канал",
				value: `${channelTypes.emojis[parentChannel.type]} ${escapeMarkdown(parentChannel.name)}`,
				inline: false,
			},
		]);
	} else if (parentChannel) {
		embed.addField(
			"Категория",
			`${channelTypes.emojis[parentChannel.type]} ${escapeMarkdown(parentChannel.name)}`,
			false,
		);
	}

	if (channel.createdTimestamp) {
		embed.addField("Канал создан", `<t:${parseInt(channel.createdTimestamp / 1000)}:R>`, false);
	} else embed.addField("Канал создан", "[Неизвестно](https://i.imgur.com/mEfvjJi.png)", false);

	message.reply({ embeds: [embed] });
};

module.exports.help = {
	name: "channel-info",
	description: "Информация о канале",
	category: "info",
	aliases: ["channelinfo", "channel", "ci"],
	usage: "[#Канал|ID]",
	examples: [
		["", "Информация о текущем канале"],
		["984772324056240148", "Информация о канале с ID `984772324056240148`"],
		["#general", "Информация о канале `general`"],
	],
	botPerms: ["EmbedLinks"],
	cooldown: 10000,
};
