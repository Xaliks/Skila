const Embed = require("../../system/structures/Embed");
const emojis = require("../../data/emojis.json");
const permissions = require("../../data/permissions");
const enabledCommands = require("../../data/enabledCommands.json");

const nameOfCategory = {
	images: `${emojis.image} Изображения`,
	info: `${emojis.info} Информация`,
	moderation: `${emojis.banHammer} Модерация`,
	nsfw: `${emojis.warning} NSFW`,
	rolePlay: `${emojis.role} Ролевые игры`,
	settings: `${emojis.settings} Настройки`,
	utility: `${emojis.tools} Утилиты`,
};
const validateNameOfCategory = {
	изображения: "images",
	информация: "info",
	модерация: "moderation",
	рп: "rolePlay",
	"ролевые игры": "rolePlay",
	настройки: "settings",
	утилиты: "utility",

	images: "images",
	info: "info",
	mod: "moderation",
	moderation: "moderation",
	nsfw: "nsfw",
	rp: "rolePlay",
	rolePlay: "rolePlay",
	settings: "settings",
	utility: "utility",
	utils: "utility",
};

module.exports.run = (message, args) => {
	const commands = bot.commands.filter((command) => command.help.category !== "owner");
	const categories = [];
	commands.each((command) => {
		if (!categories.includes(command.help.category)) categories.push(command.help.category);
	});

	if (!args.length) {
		const randomCommand = commands
			.filter((command) => !message.guild.cache.disabledCommands.includes(command.help.name))
			.random();

		return message.reply({
			embeds: [
				new Embed()
					.setThumbnail(bot.user.displayAvatarURL())
					.setTitle("Список команд")
					.setDescription(
						`Чтобы получить детальную информацию о команде или категории, нужно написать **\`${
							message.guild.cache.prefix
						}help ${this.help.usage}\`**
Например: **\`${message.guild.cache.prefix}help ${randomCommand.help.name}\`** или **\`${
							message.guild.cache.prefix
						}help ${commands.random().help.category}\`**`,
					)
					.addFields(
						categories.map((category) => {
							const name = nameOfCategory[category];
							const cmds = bot.commands.filter((command) => command.help.category === category);

							if (message.guild.cache.disabledCategories.includes(category)) {
								return {
									name: `~~${name}~~`,
									value: cmds
										.map((command) => {
											return enabledCommands.includes(command.help.name)
												? `__**\`${message.guild.cache.prefix}${command.help.name}\`**__`
												: `~~**\`${message.guild.cache.prefix}${command.help.name}\`**~~`;
										})
										.join(" "),
								};
							}

							return {
								name,
								value: cmds
									.map((command) => {
										return message.guild.cache.disabledCommands.includes(command.help.name)
											? `~~**\`${message.guild.cache.prefix}${command.help.name}\`**~~`
											: `**\`${message.guild.cache.prefix}${command.help.name}\`**`;
									})
									.join(" "),
							};
						}),
					)
					.setFooter({ text: `Всего команд: ${commands.size}` }),
			],
		});
	}

	const name = args.join(" ").toLowerCase();
	const command = commands.find(
		(command) => command.help.name === name || command.help.aliases?.includes(name),
	)?.help;

	if (!command) {
		const category = validateNameOfCategory[name];
		if (!category) {
			return bot.functions.error(
				message,
				`Команда или категория с названием **\` ${name} \`** не найдена!`,
				this,
			);
		}

		return message.reply({
			embeds: [
				// prettier-ignore
				new Embed()
					.setThumbnail(bot.user.displayAvatarURL())
					.setTitle(nameOfCategory[category])
					.setDescription(`Чтобы получить детальную информацию о команде, нужно написать **\`${message.guild.cache.prefix}help <Команда/Категория>\`**
Например: **\`${message.guild.cache.prefix}help ${commands.filter((command) => command.help.category === category).random().help.name}\`**

${commands.filter((command) => command.help.category === category).map((command) => `**\`${message.guild.cache.prefix}${command.help.name}${command.help.usage ? ` ${command.help.usage}` : ""}\`** — ${command.help.description}`).join("\n")}`)
					.setFooter({ text: "[] — Необязательный аргумент\n<> — Обязательный аргумент" }),
			],
		});
	}

	// prettier-ignore
	const embed = new Embed()
		.setThumbnail(bot.user.displayAvatarURL())
		.setTitle(`${nameOfCategory[command.category]}\n\n${command.name}`)
		.setDescription(`**__${command.description}__**\n\nИспользование: **\`${message.guild.cache.prefix}${command.name}`)
		.addFields([
			{
				name: "Примеры использования",
				value: command.examples
					.map((example) => {
						return `**\`${message.guild.cache.prefix}${command.name}${example[0] ? ` ${example[0]}` : ""}\`** — ${example[1]}`;
					})
					.join("\n"),
				inline: false,
			},
		])
		.setFooter({ text: `Задержка: ${bot.functions.time(command.cooldown || 3000)}` });

	if (command.aliases?.length) embed.data.title += ` / ${command.aliases.join(" / ")}`;
	if (command.usage) embed.data.description += ` ${command.usage}`;
	embed.data.description += "`**";

	if (command.botPerms?.length) {
		embed.data.description += `
${emojis.bot} Требуемые права бота: \`${command.botPerms
			.map((perm) => permissions[perm])
			.join(" / ")}\``;
	}
	if (command.userPerms?.length) {
		embed.data.description += `
${emojis.member} Требуемые права участника: \`${command.userPerms
			.map((perm) => permissions[perm])
			.join(" / ")}\``;
	}

	return message.reply({
		embeds: [embed],
	});
};

module.exports.help = {
	name: "help",
	description: "Все команды бота",
	category: "info",
	aliases: ["h"],
	usage: "[Команда/Категория]",
	examples: [
		["", "Список со всеми командами бота"],
		["ping", "Информация о команде `ping`"],
		["info", "Список команд в категории `info`"],
		["информация", "Список команд в категории `информация`"],
	],
	botPerms: ["EmbedLinks"],
};
