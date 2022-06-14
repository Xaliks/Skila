const { Embed } = require("discord.js");
const { WebhookClient } = require("discord.js");
const errorLog = new WebhookClient({ url: process.env.BOT_SERVER_WEBHOOK_ERRORS });

module.exports = (error, command, message) => {
	const embed = new Embed()
		.setColor("RED")
		.setDescription(`**${error.name}**\n\`\`\`${error.stack || error.message}\`\`\``);

	if (command) {
		embed.addField("Команда", command.help.name);
		Logger.error(`COMMANDS / ${command.help.category.toUpperCase()} / ${command.help.name}`, error);
	} else Logger.error("GLOBAL", error);
	if (message) {
		embed.setAuthor({ name: message.author.tag, iconURL: message.author.displayAvatarURL({ dynamic: true }) });
		embed.addField("Сообщение", "**`" + message.content.slice(0, 1024) + "`**", false);
	}

	errorLog.send({ embeds: [embed] });
};
