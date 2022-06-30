const { Embed } = require("discord.js");
const APIs = require("../../data/APIs.json");
const apis = [
	[`${APIs.nsfw.nekobot}/api/image?type=ass`, "message"],
	[`${APIs.nsfw.obutts}/butts/0/1/random`, "0.preview"],
];

module.exports.run = async (message) => {
	if (!message.channel.nsfw) {
		return bot.functions.error(
			message,
			"У этого канала не установлено возрастное ограничение!",
			undefined,
			{
				image: { url: "https://i.imgur.com/5Kd3ojd.gif" },
			},
		);
	}

	const image = await bot.functions.fetchDataOfValidURLS(apis);
	if (!image) {
		return bot.functions.error(
			message,
			"Произошла ошибка на стороне сервиса картинок! Пожалуйста, используйте команду позже.",
		);
	}

	return message.reply({
		embeds: [
			new Embed().setImage(
				image.startsWith("butts_preview") ? `${APIs.nsfw.media_obutts}/${image}` : image,
			),
		],
	});
};

module.exports.help = {
	name: "ass",
	description: "18+ картинка",
	category: "nsfw",
	examples: [["", "18+ картинка"]],
	botPerms: ["EmbedLinks"],
	cooldown: 5000,
};
