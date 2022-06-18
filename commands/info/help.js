const { Embed } = require("discord.js");
const emojis = require("../../data/emojis.json");

const nameOfCategory = {
	info: "📄 Информация",
	settings: "⚙️ Настройки",
	utils: "🛠️ Утилиты",
	images: `${emojis.image} Изображения`,
	rolePlay: `${emojis.role} Ролевые игры`,
	nsfw: "🔞 NSFW",
};
const validateNameOfCategory = {
	информация: "info",
	настройки: "settings",
	утилиты: "utils",
	изображения: "images",
	"ролевые игры": "rolePlay",

	info: "info",
	settings: "settings",
	utils: "utils",
	images: "images",
	rolePlay: "rolePlay",
	nsfw: "nsfw",
};

module.exports.run = (message, args) => {
	const commands = bot.commands.filter((command) => command.help.category != "owner");
	const categories = [];
	commands.each((command) => {
		if (!categories.includes(command.help.category)) categories.push(command.help.category);
	});

	if (!args.length) {
		return message.reply({
			embeds: [
				// prettier-ignore
				new Embed()
					.setThumbnail(bot.user.displayAvatarURL())
					.setTitle("Список команд")
					.setDescription(`Чтобы получить детальную информацию о команде или категории, нужно написать **\`${message.guild.cache.prefix}help ${this.help.usage[0]}\`**
Например: **\`${message.guild.cache.prefix}help ${commands.random().help.name}\`** или **\`${message.guild.cache.prefix}help ${commands.random().help.category}\`**`)
					.addFields(categories.map((category) => {
						return {
							name: nameOfCategory[category],
							value: commands.filter((command) => command.help.category === category).map((command) => `**\`${message.guild.cache.prefix}${command.help.name}\`**`).join(" "),
						}
					}))
					.setFooter({ text: `Всего команд: ${commands.size}` }),
			],
		});
	}

	const name = args.join(" ").toLowerCase();
	const command = commands.find((command) => command.help.name === name || command.help.aliases?.includes(name))?.help;

	if (!command) {
		const category = validateNameOfCategory[name];
		if (!category) {
			return bot.functions.error(message, `Команда или категория с названием **\` ${name} \`** не найдена!`, this);
		}

		return message.reply({
			embeds: [
				// prettier-ignore
				new Embed()
					.setThumbnail(bot.user.displayAvatarURL())
					.setTitle(nameOfCategory[category])
					.setDescription(`Чтобы получить детальную информацию о команде, нужно написать **\`${message.guild.cache.prefix}help <Команда/Категория>\`**
Например: **\`${message.guild.cache.prefix}help ${commands.filter((command) => command.help.category === category).random().help.name}\`**

${commands.filter((command) => command.help.category === category).map((command) => `**\`${message.guild.cache.prefix}${command.help.name}${command.help.usage ? " " + command.help.usage.join(" ") : ""}\`** — ${command.help.description}`).join("\n")}`)
					.setFooter({ text: "[] — Необязательный аргумент\n<> — Обязательный аргумент" }),
			],
		});
	}

	return message.reply({
		embeds: [
			// prettier-ignore
			new Embed()
				.setThumbnail(bot.user.displayAvatarURL())
				.setAuthor({ name: nameOfCategory[command.category] })
				.setTitle(`${command.name} ${command.aliases?.length ? "/ " + command.aliases.join(" / ") : ""}`)
				.setDescription(`**__${command.description}__**\n\nИспользование: **\`${message.guild.cache.prefix}${command.name}${command.usage ? " " + command.usage.join(" ") : ""}\`**`)
				.addFields([
					{
						name: "Примеры использования",
						value: command.examples
							.map((example) => {
								return `**\`${message.guild.cache.prefix}${command.name}${example[0] ? " " + example[0] : ""}\`** — ${example[1]}`;
							})
							.join("\n"),
						inline: false,
					},
				])
				.setFooter({ text: `Задержка: ${bot.functions.time(command.cooldown || 3000)}` }),
		],
	});
};

module.exports.help = {
	name: "help",
	description: "Все команды бота",
	category: "info",
	aliases: ["h"],
	usage: ["[Команда/Категория]"],
	examples: [
		["", "Список со всеми командами бота"],
		["ping", "Информация о команде `ping`"],
		["info", "Список команд в категории `info`"],
		["информация", "Список команд в категории `информация`"],
	],
};
