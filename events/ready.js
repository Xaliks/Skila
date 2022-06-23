const { ActivityType } = require("discord.js");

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
	];

	client.user.setStatus("online");
	setInterval(() => {
		client.user.setActivity(activities[Math.floor(Math.random() * activities.length)]);
	}, 15000);
};
