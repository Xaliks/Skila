const { readdirSync } = require("node:fs");
const Logger = require("../../system/structures/Logger");

module.exports.run = (message) => {
	for (const category of readdirSync("./commands")) {
		for (const file of readdirSync(`./commands/${category}`)) {
			try {
				delete require.cache[require.resolve(`../${category}/${file}`)];

				const command = require(`../${category}/${file}`);
				bot.commands.set(command.help.name, command);

				message.react("✅");
			} catch (error) {
				message.react("❌");
				Logger.error(`COMMANDS / ${category.toUpperCase()} / ${file.slice(0, -3)}`, error);
			}
		}
	}
};

module.exports.help = {
	name: "reload",
	category: "owner",
};
