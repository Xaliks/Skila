const { Embed, Util } = require("discord.js");
const channelTypes = require("../../data/channelTypes");
const regions = require("../../data/regions.json");

module.exports.run = async (message, args) => {
	const channel = (await bot.functions.findChannel(message, args.join(" "))) || message.channel;

	const embed = new Embed()
		.setAuthor({ name: "Информация о канале" })
		.addFields([
			{
				name: "Название",
				value: Util.escapeMarkdown(channel.name),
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

	if (channel.type.toLowerCase().includes("voice")) {
		embed.addField("Битрейт", `${channel.bitrate / 1000}kbps`, true);
		embed.addField("Регион", regions[channel.rtcRegion] || "Автоматический", true);

		if (channel.userLimit) embed.addField("Лимит участников", channel.userLimit.toString(), true);
		if (channel.members.size) embed.addField("Участников в канале", channel.members.size.toString(), true);
	}

	if (channel.type.toLowerCase().includes("thread")) {
		const owner = await bot.users.fetch(channel.ownerId).catch(() => null);

		embed.addField("Архивирован", channel.archived ? "`✅` Да" : "`❌` Нет", true);
		embed.addField("Участников в ветке", channel.memberCount.toString(), true);
		embed.addField("Создатель", Util.escapeMarkdown(owner?.tag || "Неизвестно"), true);
	}

	if (channel.parentId) {
		const parent = message.guild.channels.cache.get(channel.parentId);

		embed.addField("Категория", `${channelTypes.emojis[parent.type]} ${Util.escapeMarkdown(parent.name)}`, false);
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
	usage: ["[#Канал|ID]"],
	examples: [
		["", "Информация о текущем канале"],
		["984772324056240148", "Информация о канале с ID `984772324056240148`"],
		["#general", "Информация о канале `general`"],
	],
	cooldown: 10000,
};
