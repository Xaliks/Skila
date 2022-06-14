const { Embed } = require("discord.js");
const emojis = require("../data/emojis.json");

module.exports = (message, text, embedOptions = {}) => {
	return message.reply({
		embeds: [new Embed(embedOptions).setTitle(`${emojis.success} Успешно!`).setDescription(text)],
	});
};
