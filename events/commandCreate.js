const { WebhookClient, Embed } = require("discord.js");
const permissions = require("../data/permissions");
const emojis = require("../data/emojis.json");

const commandLog = new WebhookClient({ url: process.env.BOT_SERVER_WEBHOOK_COMMANDS });

module.exports = async (message, args, command) => {
	commandLog.send({
		embeds: [
			new Embed()
				.setAuthor({ name: message.author.tag, iconURL: message.author.displayAvatarURL() })
				.setTitle(message.guild.name)
				.setThumbnail(message.guild.iconURL())
				.setDescription(`\`\`\`${message.content}\`\`\``)
				.addFields([
					{
						name: "Канал",
						value: `**\`${message.channel.name}\`** / \`${message.channel.id}\``,
					},
				]),
		],
	});

	if (message.author.id !== process.env.BOT_OWNER) {
		if (command.help.category === "owner") return;

		// ------ Кулдаун ------
		const timestamp = bot.timestamps.get(`${command.help.name}_${message.author.id}`) || 0;
		const cooldown = command.help.cooldown || 3000;
		if (Date.now() - timestamp < cooldown) {
			if (!message.channel.permissionsFor(bot.user.id).has(permissions.Flags.EmbedLinks)) {
				return message.reply({
					content: `${emojis.mark_error} Данная команда имеет задержку!
					Используйте её повторно через **\` ${bot.functions.plural(
						Math.floor((cooldown - (Date.now() - timestamp)) / 1000),
						["секунду", "секунды", "секунд"],
					)} \`**`,
				});
			}

			return bot.functions.error(
				message,
				`Данная команда имеет задержку!
Используйте её повторно через **\` ${bot.functions.plural(
					Math.floor((cooldown - (Date.now() - timestamp)) / 1000),
					["секунду", "секунды", "секунд"],
				)} \`**`,
			);
		}

		bot.timestamps.set(`${command.help.name}_${message.author.id}`, Date.now());

		// ------ Проверка прав Пользователя ------
		if (command.help.userPerms) {
			const neededPerms = command.help.userPerms.filter((perm) => {
				return (
					!message.channel.permissionsFor(message.author.id).has(permissions.Flags[perm]) &&
					!message.channel.permissionsFor(message.author.id).has(permissions.Flags.Administrator)
				);
			});

			if (neededPerms.length) {
				if (!message.channel.permissionsFor(bot.user.id).has(permissions.Flags.EmbedLinks)) {
					return message.reply({
						content: `${
							emojis.mark_error
						} Чтобы использовать данную команду, вы должны иметь права ${neededPerms
							.map((perm) => `**\` ${permissions[perm]} \`**`)
							.join(" / ")}`,
					});
				}

				return bot.functions.error(
					message,
					`Чтобы использовать данную команду, вы должны иметь права ${neededPerms
						.map((perm) => `**\` ${permissions[perm]} \`**`)
						.join(" / ")}`,
				);
			}
		}
	}

	// ------ Проверка прав Бота ------
	if (command.help.botPerms) {
		const neededPerms = command.help.botPerms.filter((perm) => {
			return (
				!message.channel.permissionsFor(bot.user.id).has(permissions.Flags[perm]) &&
				!message.channel.permissionsFor(bot.user.id).has(permissions.Flags.Administrator)
			);
		});

		if (neededPerms.length) {
			if (!message.channel.permissionsFor(bot.user.id).has(permissions.Flags.EmbedLinks)) {
				return message.reply({
					content: `${
						emojis.mark_error
					} Чтобы использовать данную команду, мне нужно иметь права ${neededPerms
						.map((perm) => `**\` ${permissions[perm]} \`**`)
						.join(" / ")}`,
				});
			}

			return bot.functions.error(
				message,
				`Чтобы использовать данную команду, мне нужно иметь права ${neededPerms
					.map((perm) => `**\` ${permissions[perm]} \`**`)
					.join(" / ")}`,
			);
		}
	}

	try {
		await command.run(message, args, bot);
	} catch (error) {
		bot.functions.sendErrorLog(error, command, message);
		bot.functions.error(
			message,
			"Произошла внутренняя ошибка, которая уже была отправлена разработчику.",
		);
	}
};
