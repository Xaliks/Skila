module.exports.run = async (message) => {
	const ping = Date.now() - (message.editedTimestamp || message.createdTimestamp);

	message.reply({
		content: `**__Пинг__**
> Ответ от Discord: **\`${pingToEmoji(bot.ws.ping)} ${bot.ws.ping} мс.\`**
> Ответ на команды: **\`${pingToEmoji(ping)} ${ping} мс.\`**`,
	});
};

function pingToEmoji(ping) {
	if (ping > 1000) return "🔴";
	if (ping > 700) return "🟠";
	return "🟢";
}

module.exports.help = {
	name: "ping",
	description: "Время ответа бота",
	category: "info",
	aliases: ["pong"],
	examples: [["", "Пинг бота"]],
};
