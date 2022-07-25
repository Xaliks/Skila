const Embed = require("../../system/structures/Embed");

module.exports.run = async (message) => {
	const ping = Date.now() - message.createdTimestamp;

	message.reply({
		embeds: [
			new Embed()
				.setThumbnail(bot.user.displayAvatarURL())
				.setTitle("Пинг")
				.setDescription(
					`Ответ от Discord: **\`${pingToEmoji(bot.ws.ping)} ${bot.ws.ping} мс.\`**
Ответ на команды: **\`${pingToEmoji(ping)} ${ping} мс.\`**`,
				),
		],
	});
};

function pingToEmoji(ping) {
	if (ping > 700) return "🟠";
	if (ping > 1000) return "🔴";
	return "🟢";
}

module.exports.help = {
	name: "ping",
	description: "Время ответа бота",
	category: "info",
	aliases: ["pong"],
	examples: [["", "Пинг бота"]],
	botPerms: ["EmbedLinks"],
};
