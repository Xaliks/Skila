const { Embed, ButtonBuilder, ButtonStyle } = require("discord.js");

module.exports.run = async (message, args) => {
	const [member, user] = await bot.functions.findUser(message, args.join(" "), true);
	const extensions = ["png", "jpg", "webp"].concat(user.avatar.startsWith("a_") ? ["gif"] : []);

	message.reply({
		embeds: [
			new Embed()
				.setAuthor({
					name: user.tag + (member?.nickname ? ` (${member.nickname})` : ""),
					iconURL: user.displayAvatarURL({ dynamic: true }),
				})
				.setDescription(
					extensions
						.map((extension) => `[${extension.toUpperCase()}](${user.displayAvatarURL({ extension, size: 2048 })})`)
						.join(" / "),
				)
				.setImage(user.displayAvatarURL({ dynamic: true, size: 2048 })),
		],
		components: [
			{
				type: 1,
				components: extensions.map((extension) =>
					new ButtonBuilder()
						.setStyle(ButtonStyle.Link)
						.setLabel(extension.toUpperCase())
						.setURL(user.displayAvatarURL({ extension, size: 2048 })),
				),
			},
		],
	});
};

module.exports.help = {
	name: "avatar",
	description: "Аватар пользователя",
	category: "info",
	aliases: ["ava", "av"],
	usage: ["[Пользователь/ID]"],
	examples: [
		["", "Ваш аватар"],
		["@Xaliks#4622", "Аватар пользователя `Xaliks#4622`"],
		[bot.user.id, "Аватар бота"],
	],
};
