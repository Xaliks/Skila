const { PermissionFlagsBits } = require("discord.js");

module.exports = async (oldMessage, message) => {
	if (!message.guild || message.author.bot) return;
	if (
		!message.channel.permissionsFor(bot.user.id).has(PermissionFlagsBits.SendMessages) &&
		!message.channel.permissionsFor(bot.user.id).has(PermissionFlagsBits.Administrator)
	) {
		return;
	}

	if (!message.guild.cache) {
		message.guild.cache = await bot.database.guild.findFirst({
			where: { guildId: message.guild.id },
		});
	}
	if (!message.member.cache) {
		message.member.cache = await bot.database.member.findFirst({
			where: { guildId: message.guild.id, memberId: message.member.id },
		});
	}

	let prefix = message.content.match(new RegExp(`^<@!?${bot.user.id}>`))?.[0];
	if (!prefix && message.content.startsWith(message.guild.cache.prefix)) {
		prefix = message.guild.cache.prefix;
	}

	if (prefix) {
		const args = message.content.slice(prefix.length).trim().split(/ +/g);
		const commandName = args.shift().toLowerCase();
		const command = bot.commands.find(
			(command) => command.help.name === commandName || command.help.aliases?.includes(commandName),
		);

		if (command) bot.emit("commandCreate", message, args, command);
	}
};
