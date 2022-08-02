// dotenv. Thx ShadowPlay#6072
// eslint-disable-next-line prettier/prettier
require("node:fs").readFileSync("./.env").toString().split("\n").map(str => str.replace(/((?<!\\)#.*)|(?<!\\)\\/g, "")).filter(x => x[0] && x[1]).map(arr => [arr.split("=")[0], arr.split("=").slice(1).join("=")].map(val => val.endsWith("\r") ? val.slice(0, -1) : val).map(val => val.trim()).map(val => (val.startsWith("\"") && val.endsWith("\"")) || (val.startsWith("'") && val.endsWith("'")) ? val.slice(1, -1) : val)).map(([key, value]) => process.env[key] = value);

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
