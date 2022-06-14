const { Embed, Constants } = require("discord.js");
const emojis = require("../../data/emojis.json");
const verificationLevels = {
	NONE: "Отсутствует (0)",
	LOW: "Низкий (1)",
	MEDIUM: "Средний (2)",
	HIGH: "Высокий (╯°□°）╯︵  ┻━┻ (3)",
	VERY_HIGH: "Очень высокий ┻━┻ミヽ(ಠ益ಠ)ノ彡┻━┻ (4)",
};

module.exports.run = async (message, args) => {
	await message.guild.bans.fetch().catch(() => null);
	await message.guild.invites.fetch().catch(() => null);

	const owner = await bot.users.fetch(message.guild.ownerId).catch(() => null);
	const botCount = message.guild.members.cache.filter((member) => member.user.bot).size;

	const channels = message.guild.channels.cache.filter(
		(channel) => !["GUILD_NEWS_THREAD", "GUILD_PUBLIC_THREAD", "GUILD_PRIVATE_THREAD"].includes(channel.type),
	);

	const onlineCount = message.guild.presences.cache.filter((pres) => pres.status === "online").size;
	const dndCount = message.guild.presences.cache.filter((pres) => pres.status === "dnd").size;
	const idleCount = message.guild.presences.cache.filter((pres) => pres.status === "idle").size;

	const embed = new Embed()
		.setAuthor({ name: message.guild.name, iconUrl: message.guild.iconURL({ dynamic: true }) })
		.setThumbnail(message.guild.iconURL({ dynamic: true }))
		.setTitle("Информация о сервере")
		.setDescription(
			`${emojis.serverOwner} Владелец: **\`${owner ? owner.tag : "Не найден"}\`**
${emojis.moderationLevel} Уровень верификации: **\`${verificationLevels[message.guild.verificationLevel]}\`**`,
		)
		.addField(
			`Участники [\`${Intl.NumberFormat("ru-RU").format(message.guild.memberCount)}\`]`,
			`> ${emojis.members} Пользователей **\`${Intl.NumberFormat("ru-RU").format(message.guild.memberCount - botCount)}\`**
> ${emojis.bot} Ботов **\`${Intl.NumberFormat("ru-RU").format(botCount)}\`**

> ${emojis.online}Онлайн **\`${Intl.NumberFormat("ru-RU").format(onlineCount)}\`**
> ${emojis.dnd}Не беспокоить **\`${Intl.NumberFormat("ru-RU").format(dndCount)}\`**
> ${emojis.idle}Нет на месте **\`${Intl.NumberFormat("ru-RU").format(idleCount)}\`**
> ${emojis.offline}Оффлайн **\`${Intl.NumberFormat("ru-RU").format(
				message.guild.memberCount - onlineCount - dndCount - idleCount,
			)}\`**`,
			true,
		)
		.addField(
			"Статистика",
			`> ${emojis.banHammer} Банов **\`${Intl.NumberFormat("ru-RU").format(message.guild.bans.cache.size)}\`**
> ${emojis.emoji} Эмодзи **\`${message.guild.emojis.cache.size}\`**
> ${emojis.sticker} Стикеров **\`${message.guild.stickers.cache.size}\`**
> ${emojis.role} Ролей **\`${message.guild.roles.cache.size}\`**
> ${emojis.voice_channel} Голосовой онлайн **\`${Intl.NumberFormat("ru-RU").format(
				message.guild.voiceStates.cache.size,
			)}\`**
> ${emojis.invite} Приглашений: **\`${message.guild.invites.cache.size}\`**`,
			true,
		)
		.addField(
			`Каналы [\`${channels.filter((c) => c.type != "GUILD_CATEGORY").size}\`]`,
			`> ${emojis.category_channel} Категорий **\`${channels.filter((c) => c.type === "GUILD_CATEGORY").size}\`**
> ${emojis.text_channel} Текстовых каналов **\`${channels.filter((c) => c.type === "GUILD_TEXT").size}\`**
> ${emojis.voice_channel} Голосовых каналов **\`${channels.filter((c) => c.type === "GUILD_VOICE").size}\`**
> ${emojis.news_channel} Новостных каналов **\`${channels.filter((c) => c.type === "GUILD_NEWS").size}\`**
> ${emojis.stage_channel} Трибун **\`${channels.filter((c) => c.type === "GUILD_STAGE_VOICE").size}\`**`,
			false,
		)
		.setFooter({ text: `ID: ${message.guild.id}` });

	if (message.guild.systemChannelId)
		embed.description += `\n${emojis.text_channel} Системный канал: <#${message.guild.systemChannelId}>`;
	if (message.guild.afkChannelId)
		embed.description += `\n${emojis.voice_channel} AFK-канал: <#${message.guild.afkChannelId}>`;

	if (message.guild.premiumSubscriptionCount > 0)
		embed.addField(
			"Буст",
			`${emojis.boost_12} Уровень буста: **\`${Constants.PremiumTiers[message.guild.premiumTier]}\`**
${emojis.boost} Кол-во бустов: **\`${message.guild.premiumSubscriptionCount}\`**`,
			false,
		);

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
};
