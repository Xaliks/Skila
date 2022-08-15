const { Collection } = require("discord.js");
const { readdirSync } = require("node:fs");
const { PrismaClient } = require("@prisma/client");
const { MusicManager } = require("./system/structures/Lavalink");
const Logger = require("./system/structures/Logger");
const defaultModels = require("./data/defaultModels");

Array.prototype.shuffle = () => {
	for (let i = this.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[this[i], this[j]] = [this[j], this[i]];
	}

	return this;
};
Array.prototype.random = function () {
	return this[Math.floor(Math.random() * this.length)];
};

module.exports = async () => {
	bot.commands = new Collection();
	bot.timestamps = new Map();
	bot.functions = {};
	bot.database = new PrismaClient({
		datasources: {
			db: {
				url:
					process.env.DEV_MODE === "true" ? process.env.DEV_DATABASE_URL : process.env.DATABASE_URL,
			},
		},
	});
	bot.musicManager = new MusicManager({
		nodes: JSON.parse(process.env.BOT_LAVA_NODES),
		clientId: bot.user.id,
		clientName: bot.user.username,
		shardCount: 1,
		send(packet) {
			bot.guilds.cache.get(packet.d.guild_id).shard.send(packet);
		},
	});

	await bot.musicManager.connect();
	bot.on("raw", bot.musicManager.updateVoiceState);
	if (process.env.DEBUG_MODE === "true") {
		bot.on("debug", (data) => Logger.log("EVENTS | DEBUG", data));
	}

	for (const category of readdirSync("./commands")) {
		for (const file of readdirSync(`./commands/${category}`)) {
			try {
				const command = require(`./commands/${category}/${file}`);

				bot.commands.set(command.help.name, command);
				Logger.log(
					`COMMANDS | ${category.toUpperCase()}`,
					`Загружена команда ${Logger.color([36, 39])(command.help.name)}`,
				);
			} catch (error) {
				Logger.error(`COMMANDS | ${category.toUpperCase()} / ${file.slice(0, -3)}`, error);
			}
		}
	}
	console.log("\n");
	for (const category of readdirSync("./events")) {
		for (const file of readdirSync(`./events/${category}`)) {
			const eventName = file.slice(0, -3);

			try {
				if (category === "music") {
					bot.musicManager.on(eventName, require(`./events/${category}/${file}`));
				} else bot.on(eventName, require(`./events/${category}/${file}`));

				Logger.log(
					`EVENTS | ${category.toUpperCase()}`,
					`Загружен ивент ${Logger.color([36, 39])(eventName)}`,
				);
			} catch (error) {
				Logger.error(`EVENTS | ${category.toUpperCase()} / ${eventName}`, error);
			}
		}
	}
	console.log("\n");
	for (const file of readdirSync("./system/functions/")) {
		bot.functions[file.slice(0, -3)] = require(`./system/functions/${file}`);
	}

	bot.database.$use(async (params, next) => {
		if (process.env.DEBUG_MODE === "true") {
			Logger.log(`DATABASE | ${params.action}`, params);
		}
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
