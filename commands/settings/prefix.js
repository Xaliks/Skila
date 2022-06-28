const { Embed } = require("discord.js");

module.exports.run = async (message, args) => {
	const prefix = args.shift();

	if (!prefix) {
		return message.reply({
			embeds: [
				new Embed()
					.setThumbnail(bot.user.displayAvatarURL())
					.setTitle("Префикс")
					.setDescription(
						`Текущий префикс: **\`${message.guild.cache.prefix}\`**
Пример использования: **\`${message.guild.cache.prefix}${
							bot.commands.filter((command) => command.help.category !== "owner").random().help.name
						}\`**`,
					)
					.setFooter({ text: "Вместо префикса вы так же можете использовать упоминание бота" }),
			],
		});
	}

	if (prefix.length > 10) {
		return bot.functions.error(message, "Префикс не может быть больше **`10`** символов!", this);
	}
	if (prefix === message.guild.cache.prefix) {
		return bot.functions.error(message, "Такой префикс уже стоит!", this);
	}

	bot.functions.success(
		message,
		`Вы успешно сменили префикс с **\`${message.guild.cache.prefix}\`** на **\`${prefix}\`**
Пример использования: **\`${prefix}${
			bot.commands.filter((command) => command.help.category !== "owner").random().help.name
		}\`**`,
		new Embed().setThumbnail(bot.user.displayAvatarURL()),
	);

	await bot.database.guild.upsert({
		where: { guildId: message.guild.id },
		update: { prefix },
		create: { guildId: message.guild.id, prefix },
	});
	message.guild.cache.prefix = prefix;
};

module.exports.help = {
	name: "prefix",
	description: "Поменять префикс бота",
	category: "settings",
	aliases: ["pref"],
	usage: "[Новый префикс]",
	examples: [["!", "Изменить префикс на `!`"]],
	userPerms: ["ManageGuild"],
	botPerms: ["EmbedLinks"],
	cooldown: 15000,
};
