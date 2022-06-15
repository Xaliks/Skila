const { Embed, WebhookClient, Colors } = require("discord.js");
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
		embed.setAuthor({ name: message.author.tag, iconURL: message.author.displayAvatarURL({ dynamic: true }) });
		embed.addFields([
			{
				name: "Сообщение",
				value: "**`" + message.content.slice(0, 1024) + "`**",
				inline: false,
			},
		]);
	}

	// https://github.com/discordjs/discord.js/pull/8038 errorLog.send({ embeds: [embed] });
};
