const Discord = require("discord.js");
const { readdirSync } = require("node:fs");
const { PrismaClient } = require("@prisma/client");
const defaultModels = require("./data/defaultModels");

class Embed extends Discord.EmbedBuilder {
	constructor(data = {}) {
		super(data);

		this.data.color = Discord.resolveColor("color" in data ? data.color : "2f3136");
		this.data.timestamp = new Date("timestamp" in data ? data.timestamp : Date.now()).toISOString();
	}

	setColor(color) {
		return super.setColor(Discord.resolveColor(color || "2f3136"));
	}

	addField(name, value, inline = true) {
		if (typeof name === "object") return super.addFields([name]);

		return super.addFields([{ name, value, inline }]);
	}
}
class Logger {
	color(code) {
		return function (text) {
			return `\u001B[${code[0]}m${text}\u001B[${code[1]}m`;
		};
	}

	log(category, ...message) {
		console.log(`[${this.color([36, 39])(category)}]`, ...message);
	}

	error(category, ...message) {
		console.log(`[${this.color([31, 39])(category)}]`, ...message);
	}

	success(category, ...message) {
		console.log(`[${this.color([32, 39])(category)}]`, ...message);
	}

	warning(category, ...message) {
		console.log(`[${this.color([33, 39])(category)}]`, ...message);
	}
}

Discord.Embed = Embed;
global.Logger = new Logger();

// ----

module.exports = () => {
	bot.commands = new Discord.Collection();
	bot.timestamps = new Map();
	bot.functions = {};
	bot.database = new PrismaClient();

	for (const category of readdirSync("./commands")) {
		for (const file of readdirSync(`./commands/${category}`)) {
			try {
				const command = require(`./commands/${category}/${file}`);

				bot.commands.set(command.help.name, command);
				global.Logger.log(
					`COMMANDS / ${category.toUpperCase()}`,
					`Загружена команда ${global.Logger.color([36, 39])(command.help.name)}`,
				);
			} catch (error) {
				global.Logger.error(`COMMANDS / ${category.toUpperCase()} / ${file.slice(0, -3)}`, error);
			}
		}
	}
	for (const file of readdirSync("./events/")) {
		try {
			bot.on(file.slice(0, -3), require(`./events/${file}`));

			global.Logger.log(
				"EVENTS",
				`Загружен ивент ${global.Logger.color([36, 39])(file.slice(0, -3))}`,
			);
		} catch (error) {
			global.Logger.error(`EVENTS / ${file.slice(0, -3)}`, error);
		}
	}
	for (const file of readdirSync("./functions/")) {
		bot.functions[file.slice(0, -3)] = require(`./functions/${file}`);
	}

	bot.database.$use(async (params, next) => {
		let result = await next(params);

		if (["update", "upsert", "findFirst"].includes(params.action)) {
			if (Object.keys(result || {}).length) {
				switch (params.model) {
					case "Guild": {
						const guild = await bot.guilds.fetch(result.guildId);
						if (!guild) break;

						guild.cache = result;
						bot.guilds.cache.set(guild.id, guild);
						break;
					}

					case "Member": {
						const guild = await bot.guilds.fetch(result.guildId);
						if (!guild) break;
						const member = await guild.members.fetch(result.memberId);
						if (!member) break;

						member.cache = result;
						bot.guilds.cache.get(result.guildId).members.cache.set(member.id, member);
						break;
					}

					default: {
						break;
					}
				}
			} else if (params.action === "findFirst") result = defaultModels[params.model];
		}

		return result;
	});
};
