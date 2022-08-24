const Embed = require("../../system/structures/Embed");
const { botServerInvite } = require("../../config.json");
const APIs = require("../../data/APIs.json");
const apis = [[`${APIs.nekos.url}/api/v2/img/feed`, "url"]];

module.exports.run = async (message, args) => {
	if (!args.length) return bot.functions.error(message, "Пожалуйста, укажите участника!", this);

	const { member } = await bot.functions.findUser(message, args.join(" "));
	if (!member) return bot.functions.error(message, "Указанный участник не найден!", this);

	if (member.id === message.author.id) {
		return bot.functions.error(
			message,
			"Нельзя покормить себя! (Странно, да? У меня просто нет на это картинки :d)",
		);
	}

	const image = await bot.functions.fetchDataOfValidURLS(apis);
	if (!image) {
		return bot.functions.error(
			message,
			`Произошла ошибка на стороне сервиса картинок! Пожалуйста, используйте команду позже или обратитесь на [сервер поддержки](${botServerInvite}).`,
		);
	}

	return message.channel.send({
		embeds: [new Embed().setDescription(`${message.author} кормит ${member}`).setImage(image)],
	});
};

module.exports.help = {
	name: "feed",
	description: "Покормить",
	category: "rolePlay",
	usage: "<@Участник/ID>",
	examples: [["@Xaliks", "Покормить Xaliks"]],
	botPerms: ["EmbedLinks"],
	cooldown: 5000,
};
