const { Embed, WebhookClient, Colors } = require("discord.js");
const emojis = require("../data/emojis.json");
const log = new WebhookClient({ url: process.env.BOT_SERVER_WEBHOOK_GUILDS });

module.exports = async (guild) => {
	Logger.log("BOT / GUILDS", `Вышел с сервера ${guild.name}`);

	const owner = await bot.users.fetch(guild.ownerId).catch(() => null);
	/* https://github.com/discordjs/discord.js/pull/8038 log.send({
		embeds: [
			new Embed()
				.setColor(Colors.Red)
				.setAuthor({ name: guild.name, iconURL: guild.iconURL({ dynamic: true }) })
				.setThumbnail(guild.iconURL({ dynamic: true }))
				.setDescription(
					`${emojis.id} ID: **\`${guild.id}\`**
${emojis.serverOwner} Владелец: **\`${owner ? owner.tag : "Не найден"}\`**`,
				)
				.addFields([{
					name: "Статистика",
					value: `> ${emojis.members} Участников всего **\`${Intl.NumberFormat("ru-RU").format(guild.memberCount)}\`**
> ${emojis.bot} Ботов **\`${Intl.NumberFormat("ru-RU").format(guild.members.cache.filter((m) => m.user.bot).size)}\`**

> ${emojis.text_channel} Текстовых каналов **\`${guild.channels.cache.filter((c) => c.type === "GUILD_TEXT").size}\`**
> ${emojis.voice_channel} Голосовых каналов **\`${guild.channels.cache.filter((c) => c.type === "GUILD_VOICE").size}\`**

> Создан **<t:${parseInt(guild.createdTimestamp / 1000)}:R>**`
}]
				)
				.setFooter({ text: `Сейчас серверов: ${bot.guilds.cache.size}` }),
		],
	}); */
};
