const { ActivityType, WebhookClient } = require("discord.js");
const { fetch } = require("undici");
const { version } = require("../../package.json");
const { botPrefix } = require("../../config.json");
const Logger = require("../../system/structures/Logger");
const Embed = require("../../system/structures/Embed");
const { botServerInvite } = require("../../config.json");
const APIs = require("../../data/APIs.json");

const statusWebhook = new WebhookClient({ url: process.env.BOT_SERVER_STATUS_WEBHOOK });

module.exports = (client) => {
	process.on("unhandledRejection", (error) => bot.functions.sendErrorLog(error));
	Logger.log("BOT", `Зашёл как ${client.user.tag}!`);

	client.user.setStatus("online");
	setInterval(async () => {
		const activities = [
			{
				name: `${bot.functions.plural(client.guilds.cache.size, [
					"сервер",
					"сервера",
					"серверов",
				])}!`,
				type: ActivityType.Watching,
			},
			{
				name: `Префикс — ${botPrefix}`,
				type: ActivityType.Watching,
			},
			{
				name: `Версия — ${version}`,
				type: ActivityType.Watching,
			},
		];
		client.user.setActivity(activities[Math.floor(Math.random() * activities.length)]);

		const statusEmbed = new Embed()
			.setTitle("Статусы API")
			.setThumbnail(client.user.displayAvatarURL())
			.setFooter({ text: "Обновление было:" })
			.setTimestamp(Date.now());

		let apis = "";
		for (const API in APIs) {
			const options = { headers: {} };
			if (API === "github") {
				options.headers.Authorization = `Basic ${Buffer.from(
					`${process.env.GITHUB_CLIENT_ID}:${process.env.GITHUB_ACCESS_TOKEN}`,
				).toString("base64")}`;
			}

			let status = "🟢";
			await fetch(APIs[API].url, options)
				.then((data) => {
					if (!data.ok) status = "🔴";
				})
				.catch(() => (status = "🔴"));

			apis += `\n> \`${status}\` [**${API}**](${APIs[API].url}) ||${APIs[API].commands
				.map((cmd) => `\`${cmd}\``)
				.join(" ")}||`;
		}

		statusEmbed.setDescription(apis);

		statusWebhook
			.fetchMessage(process.env.BOT_SERVER_STATUS_MESSAGE)
			.then(() => {
				statusWebhook.editMessage(process.env.BOT_SERVER_STATUS_MESSAGE, { embeds: [statusEmbed] });
			})
			.catch(() => {
				Logger.warning(
					"СТАТУСЫ",
					"Не найдено сообщение со статусом `ENV.BOT_SERVER_STATUS_MESSAGE`. Создаю...",
				);

				statusWebhook.send({ embeds: [statusEmbed] }).then((msg) => {
					Logger.success(
						"СТАТУСЫ",
						`Измените значение в \`ENV.BOT_SERVER_STATUS_MESSAGE\` на ${msg.id}`,
					);

					process.exit();
				});
			});
	}, 20000);
};
