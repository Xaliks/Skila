const { ActivityType, Embed } = require("discord.js");
const { fetch } = require("undici");
const { version } = require("../package.json");
const APIs = require("../data/APIs.json");

module.exports = (client) => {
	process.on("unhandledRejection", (error) => bot.functions.sendErrorLog(error));
	Logger.log("BOT", `Зашёл как ${client.user.tag}!`);

	const activities = [
		{
			name: `${Intl.NumberFormat("ru-RU").format(client.guilds.cache.size)} ${bot.functions.plural(
				client.guilds.cache.size,
				["сервер", "сервера", "серверов"],
				false,
			)}!`,
			type: ActivityType.Watching,
		},
		{
			name: `Префикс — ${process.env.BOT_PREFIX}`,
			type: ActivityType.Watching,
		},
		{
			name: `Версия — ${version}`,
			type: ActivityType.Watching,
		},
	];

	client.user.setStatus("online");
	setInterval(() => {
		client.user.setActivity(activities[Math.floor(Math.random() * activities.length)]);

		client.guilds.cache
			.get(process.env.BOT_SERVER)
			?.channels.cache.get(process.env.BOT_SERVER_STATUS_CHANNEL)
			?.messages.fetch(process.env.BOT_SERVER_STATUS_MESSAGE)
			.then(async (msg) => {
				if (msg.author.id !== bot.user.id) return;
				let apis = "";

				for (const category in APIs) {
					apis += `\n**${bot.functions.toCapitalize(category)}**:`;
					for (const API in APIs[category]) {
						let status = "🟢";
						await fetch(APIs[category][API]).catch(() => (status = "🔴"));

						apis += `\n> \`${status}\` **[${API}](${APIs[category][API]})**`;
					}
				}

				msg.edit({
					content: null,
					embeds: [
						new Embed()
							.setTitle("Статусы API")
							.setThumbnail(client.user.displayAvatarURL())
							.setDescription(apis)
							.setFooter({ text: "Обновление было:" })
							.setTimestamp(Date.now()),
					],
				});
			})
			.catch(() => null);
	}, 20000);
};
