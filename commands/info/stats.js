const { escapeMarkdown } = require("discord.js");
const { version } = require("../../package.json");
const Embed = require("../../system/structures/Embed");

module.exports.run = async (message) => {
	message.reply({
		embeds: [
			new Embed()
				.setThumbnail(bot.user.displayAvatarURL())
				.setAuthor({
					name: bot.user.username,
					url: bot.generateInvite({
						scopes: ["bot"],
						permissions: 274878262272n,
					}),
					iconURL: bot.user.displayAvatarURL(),
				})
				.setDescription(
					`**Версия: \`${version}\`**
**Разработчик: \`${escapeMarkdown(
						await bot.users.fetch(process.env.BOT_OWNER).then((dev) => dev.tag),
					)}\`**
**[Пригласить меня](${bot.generateInvite({ scopes: ["bot"], permissions: 274878262272n })})**`,
				)
				.addField(
					"Статистика",
					`**Кол-во команд: \`${
						bot.commands.filter((command) => command.help.category !== "owner").size
					}\`**
**Пользователей: \`${Intl.NumberFormat("ru-RU").format(bot.users.cache.size)}\`**
**Серверов: \`${Intl.NumberFormat("ru-RU").format(bot.guilds.cache.size)}\`**
**Каналов: \`${Intl.NumberFormat("ru-RU").format(bot.channels.cache.size)}\`**`,
					true,
				)
				.setFooter({
					text: `Время работы: ${bot.functions.time(bot.uptime)}\nПоследняя перезагрузка была:`,
				})
				.setTimestamp(Date.now() - bot.uptime),
		],
	});
};

module.exports.help = {
	name: "stats",
	description: "Информация о боте",
	category: "info",
	aliases: ["statistics"],
	examples: [["", "Информация о боте"]],
	botPerms: ["EmbedLinks"],
	cooldown: 5000,
};
