const Embed = require("../../system/structures/Embed");
const { botServerInvite } = require("../../config.json");
const APIs = require("../../data/APIs.json");
const apis = [
	[`${APIs.nekobot.url}/api/image?type=hentai`, "message"],
	[`${APIs.hmtai.url}/v2/hentai`, "url"],
	[`${APIs.hmtai.url}/v2/classic`, "url"],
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
			`Произошла ошибка на стороне сервиса картинок! Пожалуйста, используйте команду позже или обратитесь на [сервер поддержки](${botServerInvite}).`,
		);
	}

	return message.reply({ embeds: [new Embed().setImage(image)] });
};

module.exports.help = {
	name: "hentai",
	description: "Hentai 18+ картинка",
	category: "nsfw",
	aliases: ["hent"],
	examples: [["", "Hentai 18+ картинка"]],
	botPerms: ["EmbedLinks"],
	cooldown: 5000,
};
