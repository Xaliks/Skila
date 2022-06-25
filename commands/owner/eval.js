const Discord = require("discord.js");

module.exports.run = async (message, args) => {
	try {
		const evaled = await eval(args.join(" ").split("--noreply")[0]);

		if (!message.content.endsWith("--noreply")) {
			message.channel.send({
				embeds: [
					new Discord.Embed().setDescription(
						`\`\`\`js\n${replaceSecret(
							require("node:util").inspect(evaled, {
								depth: 0,
								maxArrayLength: null,
							}),
						)}\`\`\``,
					),
				],
			});
		}
	} catch (err) {
		message.channel.send({
			embeds: [new Discord.Embed().setDescription(`\`\`\`bash\n${replaceSecret(err.stack)}\`\`\``)],
		});
	}

	function replaceSecret(text) {
		["BOT_TOKEN", "DATABASE_URL"].forEach((secret) => {
			text = text.replace(new RegExp(process.env[secret], "g"), secret);
		});

		return text;
	}
};

module.exports.help = {
	name: "eval",
	category: "owner",
	aliases: ["e"],
};
