const { Embed } = require("discord.js");
const emojis = require("../data/emojis.json");

module.exports = (message, text, command, embedOptions = {}) => {
	if (command) bot.timestamps.delete(`${command.help.name}_${message.author.id}`);

	return message.reply({
		embeds: [new Embed(embedOptions).setTitle(`${emojis.mark_error} Ошибка`).setDescription(text)],
	});
};
