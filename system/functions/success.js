const Embed = require("../system/structures/Embed");
const emojis = require("../data/emojis.json");
const permissions = require("../data/permissions");

module.exports = (message, text, embedOptions = {}) => {
	if (!message.channel.permissionsFor(bot.user.id).has(permissions.Flags.EmbedLinks)) {
		return message.reply({
			content: `${emojis.mark_success} **Успешно!**\n>>> ${text}`,
		});
	}

	return message.reply({
		embeds: [
			new Embed(embedOptions).setTitle(`${emojis.mark_success} Успешно!`).setDescription(text),
		],
	});
};
