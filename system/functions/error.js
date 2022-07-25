const Embed = require("../system/structures/Embed");
const emojis = require("../data/emojis.json");
const permissions = require("../data/permissions");

module.exports = (message, text, command, embedOptions = {}) => {
	if (command) bot.timestamps.delete(`${command.help.name}_${message.author.id}`);

	if (!message.channel.permissionsFor(bot.user.id).has(permissions.Flags.EmbedLinks)) {
		return message.reply({
			content: `${emojis.mark_error} **Ошибка!**\n>>> ${text}`,
		});
	}

	return message.reply({
		embeds: [new Embed(embedOptions).setTitle(`${emojis.mark_error} Ошибка`).setDescription(text)],
	});
};
