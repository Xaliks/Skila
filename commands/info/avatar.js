const { ButtonBuilder, ButtonStyle } = require("discord.js");
const Embed = require("../../system/structures/Embed");

module.exports.run = async (message, args) => {
	const { member, user } = await bot.functions.findUser(message, args.join(" "));
	if (!user) return bot.functions.error(message, "Пользователь не найден!", this);

	const extensions = ["png", "jpg", "webp", "gif"];
	const components = [{ type: 1, components: [] }];

	const embed = new Embed()
		.setAuthor({
			name: user.tag,
			iconURL: user.displayAvatarURL(),
		})
		.setDescription(" ");

	embed.data.description += extensions
		.filter((extension) => !(!user.avatar.startsWith("a_") && extension === "gif"))
		.map((extension) => {
			components[0].components.push(
				new ButtonBuilder()
					.setStyle(ButtonStyle.Link)
					.setLabel(extension.toUpperCase())
					.setURL(user.displayAvatarURL({ forceStatic: true, extension, size: 4096 })),
			);

			return `**[${extension.toUpperCase()}](${user.displayAvatarURL({
				forceStatic: true,
				extension,
				size: 4096,
			})})**`;
		})
		.join(" | ");

	if (member?.avatar) {
		components.push({ type: 1, components: [] });
		embed.data.description += `\nСерверный аватар: ${extensions
			.filter((extension) => !(!member.avatar.startsWith("a_") && extension === "gif"))
			.map((extension) => {
				components[1].components.push(
					new ButtonBuilder()
						.setStyle(ButtonStyle.Link)
						.setLabel(extension.toUpperCase())
						.setURL(member.avatarURL({ forceStatic: true, extension, size: 4096 })),
				);

				return `**[${extension.toUpperCase()}](${member.avatarURL({
					forceStatic: true,
					extension,
					size: 4096,
				})})**`;
			})
			.join(" | ")}`;

		embed.setImage(member.avatarURL({ size: 4096 }));
	} else embed.setImage(user.displayAvatarURL({ size: 4096 }));

	if (member?.nickname) embed.data.author.name += ` (${member.nickname})`;

	message.reply({
		embeds: [embed],
		components,
	});
};

module.exports.help = {
	name: "avatar",
	description: "Аватар пользователя",
	category: "info",
	aliases: ["ava", "av"],
	usage: "[Пользователь|ID]",
	examples: [
		["", "Ваш аватар"],
		["@Xaliks", "Аватар пользователя `Xaliks`"],
	],
	botPerms: ["EmbedLinks"],
};
