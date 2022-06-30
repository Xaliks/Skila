module.exports.run = async (message, args) => {
	const name = args.shift()?.toLowerCase();
	if (!name) {
		return bot.functions.error(
			message,
			"Пожалуйста, укажите категорию или команду для включения",
			this,
		);
	}

	const commands = bot.commands.filter((command) => command.help.category !== "owner");
	const categories = [];
	commands.each((command) => {
		if (!categories.includes(command.help.category)) categories.push(command.help.category);
	});

	const command = commands.find(
		(command) => command.help.name === name || command.help.aliases?.includes(name),
	)?.help;
	if (command) {
		if (!message.guild.cache.disabledCommands.includes(command.name)) {
			return bot.functions.error(message, `Команда **\` ${command.name} \`** уже включена!`, this);
		}
		bot.functions.success(message, `Команда **\` ${command.name} \`** была успешно включена!`);

		return bot.database.guild.upsert({
			where: { guildId: message.guild.id },
			update: {
				disabledCommands: message.guild.cache.disabledCommands.filter((cmd) => {
					cmd !== command.help.name;
				}),
			},
			create: {
				guildId: message.guild.id,
				disabledCommands: message.guild.cache.disabledCommands.filter((cmd) => {
					cmd !== command.help.name;
				}),
			},
		});
	}

	const category = categories.find((category) => category === name);
	if (category) {
		if (!message.guild.cache.disabledCategories.includes(category)) {
			return bot.functions.error(message, `Категория **\` ${category} \`** уже включена!`, this);
		}
		bot.functions.success(message, `Категория **\` ${category} \`** была успешно включена!`);

		return bot.database.guild.upsert({
			where: { guildId: message.guild.id },
			update: {
				disabledCategories: message.guild.cache.disabledCategories.filter((с) => {
					с !== category;
				}),
			},
			create: {
				guildId: message.guild.id,
				disabledCategories: message.guild.cache.disabledCategories.filter((с) => {
					с !== category;
				}),
			},
		});
	}

	bot.functions.error(message, "Команда или категория не найдена!", this);
};

module.exports.help = {
	name: "enable",
	description: "Включить команду/категорию на сервере",
	category: "settings",
	usage: "<Команда/Категория>",
	examples: [
		["server-info", "Включить команду `server-info`"],
		["info", "Включить категорию `Информация`"],
	],
	userPerms: ["ManageGuild"],
	cooldown: 15000,
};
