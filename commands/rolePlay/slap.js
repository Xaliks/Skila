const { readdirSync, readFileSync } = require("node:fs");
const Embed = require("../../system/structures/Embed");
const { botServerInvite } = require("../../config.json");

module.exports.run = async (message, args) => {
	if (!args.length) return bot.functions.error(message, "Пожалуйста, укажите участника!", this);

	const { member } = await bot.functions.findUser(message, args.join(" "));
	if (!member) return bot.functions.error(message, "Указанный участник ненайден!", this);

	if (member.id === message.author.id) {
		return bot.functions.error(
			message,
			"Нельзя дать пощёчину себе! (У меня нет на это картинки :d)",
		);
	}

	return message.reply({
		content: `${message.author} даёт пощёчину ${member}`,
		embeds: [
			new Embed().setImage(`attachment://${this.help.name}.gif`).setFooter({
				text: `Для добавления своей gif-картинки, Вы можете обратиться на сервер поддержки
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
	name: "slap",
	description: "Дать пощёчину",
	category: "rolePlay",
	usage: "<@Участник/ID>",
	examples: [["@Xaliks", "Дать пощёчину Xaliks"]],
	botPerms: ["EmbedLinks"],
	cooldown: 5000,
};
