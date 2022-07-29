const { Collection } = require("discord.js");
const { readdirSync } = require("node:fs");
const { PrismaClient } = require("@prisma/client");
const { version } = require("./package.json");
const Logger = require("./system/structures/Logger");
const defaultModels = require("./data/defaultModels");

module.exports = () => {
	bot.commands = new Collection();
	bot.timestamps = new Map();
	bot.functions = {};
	bot.database = new PrismaClient({
		datasources: {
			db: {
				url: process.env[`${version.endsWith("-dev") ? "DEV_" : ""}DATABASE_URL`],
			},
		},
	});

	for (const category of readdirSync("./commands")) {
		for (const file of readdirSync(`./commands/${category}`)) {
			try {
				const command = require(`./commands/${category}/${file}`);

				bot.commands.set(command.help.name, command);
				Logger.log(
					`COMMANDS / ${category.toUpperCase()}`,
					`Загружена команда ${Logger.color([36, 39])(command.help.name)}`,
				);
			} catch (error) {
				Logger.error(`COMMANDS / ${category.toUpperCase()} / ${file.slice(0, -3)}`, error);
			}
		}
	}
	for (const file of readdirSync("./events/")) {
		try {
			bot.on(file.slice(0, -3), require(`./events/${file}`));

			Logger.log("EVENTS", `Загружен ивент ${Logger.color([36, 39])(file.slice(0, -3))}`);
		} catch (error) {
			Logger.error(`EVENTS / ${file.slice(0, -3)}`, error);
		}
	}
	for (const file of readdirSync("./system/functions/")) {
		bot.functions[file.slice(0, -3)] = require(`./system/functions/${file}`);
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
