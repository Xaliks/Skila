const Embed = require("../../system/structures/Embed");
const { botServerInvite } = require("../../config.json");
const APIs = require("../../data/APIs.json");
const apis = [
	[`${APIs.nekos.url}/api/v2/img/smug`, "url"],
	[`${APIs.nekolove.url}/api/v1/smug`, "url"],
];

module.exports.run = async (message) => {
	const image = await bot.functions.fetchDataOfValidURLS(apis);
	if (!image) {
		return bot.functions.error(
			message,
			`Произошла ошибка на стороне сервиса картинок! Пожалуйста, используйте команду позже или обратитесь на [сервер поддержки](${botServerInvite}).`,
		);
	}

	return message.channel.send({
		embeds: [
			new Embed().setDescription(`${message.author} самодовольно ухмыляется`).setImage(image),
		],
	});
};

module.exports.help = {
	name: "smug",
	description: "Самодовольно ухмыльнуться",
	category: "rolePlay",
	examples: [["", "Самодовольно ухмыльнуться"]],
	botPerms: ["EmbedLinks"],
	cooldown: 5000,
};
