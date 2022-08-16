const { readdirSync, readFileSync } = require("node:fs");
const Embed = require("../../system/structures/Embed");
const { botServerInvite } = require("../../config.json");

module.exports.run = async (message) => {
	return message.channel.send({
		content: `${message.author} плачет 😢`,
		embeds: [
			new Embed().setImage(`attachment://${this.help.name}.gif`).setFooter({
				text: `Хотите добавить свою гифку? Обратитесь на сервер поддержки
${botServerInvite}`,
			}),
		],
		files: [
			{
				name: `${this.help.name}.gif`,
				attachment: readFileSync(
					`./data/images/${this.help.name}/${readdirSync(
						`./data/images/${this.help.name}`,
					).random()}`,
				),
				description: this.help.description,
			},
		],
	});
};

module.exports.help = {
	name: "cry",
	description: "Заплакать",
	category: "rolePlay",
	examples: [["", "Заплакать"]],
	botPerms: ["EmbedLinks"],
	cooldown: 5000,
};
