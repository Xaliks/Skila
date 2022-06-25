const { Embed, WebhookClient, Colors, Constants } = require("discord.js");
const emojis = require("../data/emojis.json");
const log = new WebhookClient({ url: process.env.BOT_SERVER_WEBHOOK_GUILDS });

module.exports = async (guild) => {
	Logger.log("BOT / GUILDS", `Зашёл на сервер ${guild.name}`);

	if (!guild.cache) {
		guild.cache = await bot.database.guild.findUnique({ where: { guildId: guild.id } });
	}

	const owner = await bot.users.fetch(guild.ownerId).catch(() => null);
	log.send({
		embeds: [
			new Embed()
				.setColor(Colors.Green)
				.setAuthor({ name: guild.name, iconURL: guild.iconURL() })
				.setThumbnail(guild.iconURL())
				.setDescription(
					`${emojis.id} ID: **\`${guild.id}\`**
${emojis.serverOwner} Владелец: **\`${owner ? owner.tag : "Не найден"}\`**`,
				)
				.addFields([
					{
						name: "Статистика",
						value: `> ${emojis.members} Участников всего **\`${Intl.NumberFormat("ru-RU").format(
							guild.memberCount,
						)}\`**
> ${emojis.bot} Ботов **\`${Intl.NumberFormat("ru-RU").format(
							guild.members.cache.filter((m) => m.user.bot).size,
						)}\`**

> ${emojis.channel_text} Текстовых каналов **\`${
							guild.channels.cache.filter((c) => Constants.TextBasedChannelTypes.includes(c.type))
								.size
						}\`**
> ${emojis.channel_voice} Голосовых каналов **\`${
							guild.channels.cache.filter((c) => Constants.VoiceBasedChannelTypes.includes(c.type))
								.size
						}\`**

> Создан **<t:${parseInt(guild.createdTimestamp / 1000)}:R>**`,
					},
				])
				.setFooter({ text: `Сейчас серверов: ${bot.guilds.cache.size}` }),
		],
	});
};
