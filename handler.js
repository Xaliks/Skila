const Discord = require("discord.js");
const { readdirSync } = require("fs");
const { connect, connection } = require("mongoose");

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
		return super.addFields([{ name, value, inline }]);
	}
}
class Logger {
	color(code) {
		return function (text) {
			return `\u001b[${code[0]}m${text}\u001b[${code[1]}m`;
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
	bot.functions = new Object();
	bot.database = new Object();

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

			global.Logger.log("EVENTS", `Загружен ивент ${global.Logger.color([36, 39])(file.slice(0, -3))}`);
		} catch (error) {
			global.Logger.error(`EVENTS / ${file.slice(0, -3)}`, error);
		}
	}
	for (const file of readdirSync("./functions/")) {
		bot.functions[file.slice(0, -3)] = require(`./functions/${file}`);
	}
	for (const file of readdirSync("./models/")) {
		const model = require(`./models/${file}`);

		model.schema.findOneOrCreate = async function (find, create) {
			return (await model.schema.findOne(find)) || (await model.schema.create(create));
		};

		model.schema.updateOneOrCreate = async function (find, update) {
			let updated = await model.schema.updateOne(find, update);

			if (!updated.matchedCount) {
				await model.schema.create(find);
				updated = await model.schema.updateOne(find, update);
			}

			return updated;
		};

		bot.database[file.slice(0, -3)] = new Proxy(model.schema, {
			get(target, prop) {
				return new Proxy(target[prop], {
					async apply(_, __, args) {
						const result = await target[prop](...args);
						if (!result) {
							if (prop === "findOne") return model.default;
						}

						return result;
					},
				});
			},
		});
	}
};

// -----

connect(process.env.MONGOOSE_TOKEN, {
	useNewUrlParser: true,
	useUnifiedTopology: true,
});

global.Logger.log("MONGOOSE", "Подключение");
connection
	.on("connected", () => {
		global.Logger.log("MONGOOSE", "Подключение установлено");
	})
	.on("disconnecting", () => {
		global.Logger.log("MONGOOSE", "Отключение");
	})
	.on("disconnected", () => {
		global.Logger.log("MONGOOSE", "Подключение разорвано");
	})
	.on("reconnected", () => {
		global.Logger.log("MONGOOSE", "Переподключение");
	});
