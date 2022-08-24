const Embed = require("../../system/structures/Embed");
const { botServerInvite } = require("../../config.json");
const APIs = require("../../data/APIs.json");
const apis = [[`${APIs.missapi.url}/api/v2/kill`, "image"]];

module.exports.run = async (message, args) => {
	if (!args.length) return bot.functions.error(message, "Пожалуйста, укажите участника!", this);

	const { member } = await bot.functions.findUser(message, args.join(" "));
	if (!member) return bot.functions.error(message, "Указанный участник не найден!", this);

	if (member.id === message.author.id) {
		return bot.functions.error(message, "Нельзя убить себя! (У меня нет на это картинки :d)");
	}

	const image = await bot.functions.fetchDataOfValidURLS(apis);
	if (!image) {
		return bot.functions.error(
			message,
			`Произошла ошибка на стороне сервиса картинок! Пожалуйста, используйте команду позже или обратитесь на [сервер поддержки](${botServerInvite}).`,
		);
	}

	return message.channel.send({
		embeds: [new Embed().setDescription(`${message.author} убивает ${member}`).setImage(image)],
	});
};

module.exports.help = {
	name: "kill",
	description: "Убить",
	category: "rolePlay",
	usage: "<@Участник/ID>",
	examples: [["@Xaliks", "Убить Xaliks"]],
	botPerms: ["EmbedLinks"],
	cooldown: 5000,
};
