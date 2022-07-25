const { WebhookClient, Colors } = require("discord.js");
const Embed = require("../system/structures/Embed");
const Logger = require("../system/structures/Logger");

const errorLog = new WebhookClient({ url: process.env.BOT_SERVER_WEBHOOK_ERRORS });

module.exports = (error, command, message) => {
	const embed = new Embed()
		.setColor(Colors.Red)
		.setDescription(`**${error.name}**\n\`\`\`${error.stack || error.message}\`\`\``);

	if (command) {
		embed.addFields([{ name: "Команда", value: command.help.name }]);
		Logger.error(`COMMANDS / ${command.help.category.toUpperCase()} / ${command.help.name}`, error);
	} else Logger.error("GLOBAL", error);
	if (message) {
		embed.setAuthor({ name: message.author.tag, iconURL: message.author.displayAvatarURL() });
		embed.addFields([
			{
				name: "Сообщение",
				value: `**\`${message.content.slice(0, 1024)}\`**`,
				inline: false,
			},
		]);
	}

	errorLog.send({ embeds: [embed] });
};
