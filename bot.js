require("dotenv").config();

const { Client, GatewayIntentBits, Options } = require("discord.js");
const { version } = require("./package.json");

global.bot = new Client({
	intents: [
		GatewayIntentBits.Guilds,
		GatewayIntentBits.GuildMessages,
		GatewayIntentBits.GuildMembers,
		GatewayIntentBits.GuildPresences,
		GatewayIntentBits.GuildVoiceStates,
		GatewayIntentBits.MessageContent,
	],
	makeCache: Options.cacheWithLimits({
		...Options.defaultMakeCacheSettings,
		MessageManager: 100,
	}),
	ws: {
		properties: {
			browser: "Discord Android",
			device: "Discord Android",
		},
	},
	failIfNotExists: false,
});

global.bot
	.login(process.env[`${version.endsWith("-dev") ? "DEV_" : ""}BOT_TOKEN`])
	.then(require("./handler"));
