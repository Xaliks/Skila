const { ChannelType, Constants } = require("discord.js");
const Embed = require("../../system/structures/Embed");
const emojis = require("../../data/emojis.json");
const verificationLevels = {
	0: "Отсутствует (0)",
	1: "Низкий (1)",
	2: "Средний (2)",
	3: "Высокий (╯°□°）╯︵  ┻━┻ (3)",
	4: "Очень высокий ┻━┻ミヽ(ಠ益ಠ)ノ彡┻━┻ (4)",
};

module.exports.run = async (message) => {
	await message.guild.bans.fetch().catch(() => null);
	await message.guild.invites.fetch().catch(() => null);

	const owner = await bot.users.fetch(message.guild.ownerId).catch(() => null);
	const botCount = message.guild.members.cache.filter((member) => member.user.bot).size;

	const channels = message.guild.channels.cache.filter(
		(channel) => !Constants.ThreadChannelTypes.includes(channel.type),
	);

	const onlineCount = message.guild.presences.cache.filter((pres) => pres.status === "online").size;
	const dndCount = message.guild.presences.cache.filter((pres) => pres.status === "dnd").size;
	const idleCount = message.guild.presences.cache.filter((pres) => pres.status === "idle").size;

	const embed = new Embed()
		.setAuthor({ name: message.guild.name, iconUrl: message.guild.iconURL() })
		.setThumbnail(message.guild.iconURL())
		.setTitle("Информация о сервере")
		.setDescription(
			`${emojis.serverOwner} Владелец: **\`${owner ? owner.tag : "Не найден"}\`**
${emojis.moderationLevel} Уровень верификации: **\`${
				verificationLevels[message.guild.verificationLevel]
			}\`**`,
		)
		.addField(
			`Участники [\`${Intl.NumberFormat("ru-RU").format(message.guild.memberCount)}\`]`,
			`> ${emojis.members} Пользователей **\`${Intl.NumberFormat("ru-RU").format(
				message.guild.memberCount - botCount,
			)}\`**
> ${emojis.bot} Ботов **\`${Intl.NumberFormat("ru-RU").format(botCount)}\`**

> ${emojis.status_online}Онлайн **\`${Intl.NumberFormat("ru-RU").format(onlineCount)}\`**
> ${emojis.status_dnd}Не беспокоить **\`${Intl.NumberFormat("ru-RU").format(dndCount)}\`**
> ${emojis.status_idle}Нет на месте **\`${Intl.NumberFormat("ru-RU").format(idleCount)}\`**
> ${emojis.status_offline}Оффлайн **\`${Intl.NumberFormat("ru-RU").format(
				message.guild.memberCount - onlineCount - dndCount - idleCount,
			)}\`**`,
			true,
		)
		.addField(
			"Статистика",
			`> ${emojis.banHammer} Банов **\`${Intl.NumberFormat("ru-RU").format(
				message.guild.bans.cache.size,
			)}\`**
> ${emojis.emoji} Эмодзи **\`${message.guild.emojis.cache.size}\`**
> ${emojis.sticker} Стикеров **\`${message.guild.stickers.cache.size}\`**
> ${emojis.role} Ролей **\`${message.guild.roles.cache.size}\`**
> ${emojis.channel_voice} Голосовой онлайн **\`${Intl.NumberFormat("ru-RU").format(
				message.guild.voiceStates.cache.filter((state) => state.channelId).size,
			)}\`**
> ${emojis.invite} Приглашений: **\`${message.guild.invites.cache.size}\`**`,
			true,
		)
		.addField(
			`Каналы [\`${channels.filter((c) => c.type !== ChannelType.GuildCategory).size}\`]`,
			`> ${emojis.channel_category} Категорий **\`${
				channels.filter((c) => c.type === ChannelType.GuildCategory).size
			}\`**
> ${emojis.channel_text} Текстовых каналов **\`${
				channels.filter((c) => c.type === ChannelType.GuildText).size
			}\`**
> ${emojis.channel_voice} Голосовых каналов **\`${
				channels.filter((c) => c.type === ChannelType.GuildVoice).size
			}\`**
> ${emojis.channel_news} Новостных каналов **\`${
				channels.filter((c) => c.type === ChannelType.GuildNews).size
			}\`**
> ${emojis.channel_stage} Трибун **\`${
				channels.filter((c) => c.type === ChannelType.GuildStageVoice).size
			}\`**`,
			false,
		)
		.setFooter({ text: `ID: ${message.guild.id}` });

	if (message.guild.systemChannelId) {
		embed.data.description += `\n${emojis.channel_text} Системный канал: <#${message.guild.systemChannelId}>`;
	}
	if (message.guild.afkChannelId) {
		embed.data.description += `\n${emojis.channel_voice} AFK-канал: <#${message.guild.afkChannelId}>`;
	}

	embed.data.description += "\n**";
	if (message.guild.icon) {
		embed.data.description += `\n> ${emojis.image} [Иконка](${message.guild.iconURL({
			extension: "png",
			size: 4096,
		})})`;
	}
	if (message.guild.banner) {
		embed.data.description += `\n> ${emojis.image} [Баннер](${message.guild.bannerURL({
			extension: "png",
			size: 4096,
		})})`;
	}
	if (message.guild.splash) {
		embed.data.description += `\n> ${emojis.image} [Иконка](${message.guild.splashURL({
			extension: "png",
			size: 4096,
		})})`;
	}
	embed.data.description += "\n**";

	if (message.guild.premiumSubscriptionCount > 0) {
		embed.addField(
			"Буст",
			`${emojis.boost_12} Уровень буста: **\`${message.guild.premiumTier}\`**
${emojis.boost} Кол-во бустов: **\`${message.guild.premiumSubscriptionCount}\`**`,
			false,
		);
	}

	embed.addFields([
		{
			name: "Дата создания",
			value: `<t:${parseInt(message.guild.createdTimestamp / 1000)}:R>`,
			inline: true,
		},
		{
			name: "Вы присоединились",
			value: `<t:${parseInt(message.member.joinedTimestamp / 1000)}:R>`,
			inline: true,
		},
	]);

	message.reply({
		embeds: [embed],
	});
};

module.exports.help = {
	name: "server-info",
	description: "Информация о сервере",
	category: "info",
	aliases: ["server", "serverinfo", "si"],
	examples: [["", "Информация о сервере"]],
	botPerms: ["EmbedLinks"],
};
