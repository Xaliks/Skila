const { version } = require("../../package.json");
const Embed = require("../../system/structures/Embed");

module.exports.run = async (message) => {
	message.reply({
		embeds: [
			new Embed()
				.setURL(
					bot.generateInvite({
						scopes: ["bot"],
						permissions: 274878262272n,
					}),
				)
				.setTitle(bot.user.username)
				.setDescription(
					"Многофункциональный и гибко-настраиваемый бот, которому всегда найдется место на вашем сервере :3",
				)
				.addFields([
					{
						name: "\u2063",
						value: `Серверов: **\`${Intl.NumberFormat("ru-RU").format(bot.guilds.cache.size)}\`**
Пользователей: **\`${Intl.NumberFormat("ru-RU").format(bot.users.cache.size)}\`**
Команд: **\`${bot.commands.filter((command) => command.help.category !== "owner").size}\`**`,
						inline: true,
					},
					{
						name: "\u2063",
						value: `Время ответа на команды: **\`${
							Date.now() - (message.editedTimestamp || message.createdTimestamp)
						} мс.\`**
Время работы: **<t:${parseInt((Date.now() - bot.uptime) / 1000)}:R>**
Версия: **\`${version}\`**`,
						inline: true,
					},
				]),
		],
	});
};

module.exports.help = {
	name: "stats",
	description: "Информация о боте",
	category: "info",
	aliases: ["statistics", "bot", "botinfo", "bot-info"],
	examples: [["", "Информация о боте"]],
	botPerms: ["EmbedLinks"],
	cooldown: 5000,
};
