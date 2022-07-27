const Embed = require("../../system/structures/Embed");
const emojis = require("../../data/emojis.json");

module.exports.run = async (message, args) => {
	await message.guild.emojis.fetch();

	const emoji = message.guild.emojis.cache.find((emoji) => {
		return (
			emoji.id === args.join("").match(/\d{17,19}/)?.[0] ||
			emoji.name.toLowerCase().startsWith(args.join("_").toLowerCase())
		);
	});
	if (!emoji) return bot.functions.error(message, "Данный эмодзи не найден!", this);

	const embed = new Embed()
		.setAuthor({ name: "Информация об эмодзи" })
		.setThumbnail(emoji.url)
		.setDescription(
			`> ${emojis.emoji} Название: **\`${emoji.name}\`** (**\`${emoji.toString()}\`**)
> ${emojis.member} Создатель: **\`${emoji.author?.tag || "Неизвестно"}\`**

> \`${emoji.animated ? "✅" : "❌"}\` Анимирован? **${emoji.animated ? "Да" : "Нет"}**`,
		)
		.addField("Эмодзи создан", `<t:${parseInt(emoji.createdTimestamp / 1000)}:R>`, false)
		.addField("Ссылка", emoji.url, false)
		.setFooter({ text: `ID: ${emoji.id}` });

	message.reply({
		embeds: [embed],
	});
};

module.exports.help = {
	name: "emoji-info",
	description: "Информация об эмодзи",
	category: "info",
	aliases: ["emojiinfo", "emoji", "ei"],
	usage: "<Эмодзи|ID>",
	examples: [
		["loading", "Информация об эмодзи с названием `loading`"],
		["988094988640485386", "Информация об эмодзи с ID `988094988640485386`"],
	],
	botPerms: ["EmbedLinks"],
	cooldown: 7000,
};
