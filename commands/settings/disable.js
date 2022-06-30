const enabledCommands = require("../../data/enabledCommands.json");

module.exports.run = async (message, args) => {
	const name = args.shift()?.toLowerCase();
	if (!name) {
		return bot.functions.error(
			message,
			"Пожалуйста, укажите категорию или команду для отключения",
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
		if (enabledCommands.includes(command.name)) {
			return bot.functions.error(message, "Данная команда не может быть отключена!", this);
		}
		if (message.guild.cache.disabledCommands.includes(command.name)) {
			return bot.functions.error(message, `Команда **\` ${command.name} \`** уже отключена!`, this);
		}

		bot.functions.success(message, `Команда **\` ${command.name} \`** была успешно отключена!`);

		return bot.database.guild.upsert({
			where: { guildId: message.guild.id },
			update: { disabledCommands: { push: command.name } },
			create: { guildId: message.guild.id, disabledCommands: [command.name] },
		});
	}

	const category = categories.find((category) => category === name);
	if (category) {
		if (category === this.help.category) {
			return bot.functions.error(message, "Данная категория не может быть отключена!", this);
		}
		if (message.guild.cache.disabledCategories.includes(category)) {
			return bot.functions.error(message, `Категория **\` ${category} \`** уже отключена!`, this);
		}
		bot.functions.success(message, `Категория **\` ${category} \`** была успешно отключена!`);

		return bot.database.guild.upsert({
			where: { guildId: message.guild.id },
			update: { disabledCategories: { push: category } },
			create: { guildId: message.guild.id, disabledCategories: [category] },
		});
	}

	bot.functions.error(message, "Команда или категория не найдена!", this);
};

module.exports.help = {
	name: "disable",
	description: "Отключить команду/категорию на сервере",
	category: "settings",
	usage: "<Команда/Категория>",
	examples: [
		["server-info", "Отключить команду `server-info`"],
		["info", "Отключить категорию `Информация`"],
	],
	userPerms: ["ManageGuild"],
	cooldown: 15000,
};
