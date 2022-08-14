const Embed = require("../../system/structures/Embed");
const { botServerInvite } = require("../../config.json");
const APIs = require("../../data/APIs.json");
const apis = [
	[`${APIs.nekolove.url}/api/v1/cry`, "url"],
	[`${APIs.missapi.url}/api/v2/cry`, "image"],
];

module.exports.run = async (message) => {
	const image = await bot.functions.fetchDataOfValidURLS(apis);
	if (!image) {
		return bot.functions.error(
			message,
			`Произошла ошибка на стороне сервиса картинок! Пожалуйста, используйте команду позже или обратитесь на [сервер поддержки](${botServerInvite}).`,
		);
	}

	return message.reply({
		embeds: [new Embed().setDescription(`${message.author} плачет`).setImage(image)],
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
