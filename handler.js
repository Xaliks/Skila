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

	warn(category, ...message) {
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

	const prisma = new PrismaClient();
	bot.database = new Proxy(
		{},
		{
			get(_, modelName) {
				if (typeof prisma[modelName] === "object") {
					return new Proxy(prisma[modelName], {
						get(target, prop) {
							if (typeof target[prop] === "function") {
								return new Proxy(target[prop], {
									async apply(_, __, args) {
										const result = await target[prop](...args);
										if (!result) {
											if (prop === "findUnique") return defaultModels[modelName];
										}

										return result;
									},
								});
							}

							return target[prop];
						},
					});
				}

				return prisma[modelName];
			},
		},
	);
};
