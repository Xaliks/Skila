require("dotenv").config();

const { Client, Intents } = require("discord.js");

global.bot = new Client({
	intents: [
		Intents.FLAGS.GUILDS,
		Intents.FLAGS.GUILD_MESSAGES,
		Intents.FLAGS.GUILD_MEMBERS,
		Intents.FLAGS.GUILD_PRESENCES,
		Intents.FLAGS.GUILD_VOICE_STATES,
	],
	ws: {
		properties: {
			$browser: "Discord Android",
			$device: "Discord Android",
		},
	},
	failIfNotExists: false,
});

global.bot.login(process.env.BOT_TOKEN).then(require("./handler"));
