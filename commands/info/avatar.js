const { Embed, ButtonBuilder, ButtonStyle } = require("discord.js");

module.exports.run = async (message, args) => {
	const [member, user] = await bot.functions.findUser(message, args.join(" "), true);
	const extensions = ["png", "jpg", "webp", "gif"];
	const components = [{ type: 1, components: [] }];

	const embed = new Embed()
		.setAuthor({
			name: user.tag,
			iconURL: user.displayAvatarURL({ dynamic: true }),
		})
		.setDescription(" ");

	extensions.forEach((extension, i) => {
		if (!(!user.avatar.startsWith("a_") && extension === "gif")) {
			embed.data.description += ` [**\`${extension.toUpperCase()}\`**](${user.displayAvatarURL({
				extension,
				size: 4096,
			})})`;
			components[0].components.push(
				new ButtonBuilder()
					.setStyle(ButtonStyle.Link)
					.setLabel(extension.toUpperCase())
					.setURL(user.displayAvatarURL({ extension, size: 4096 })),
			);
		}
	});

	if (member.avatar) {
		extensions.forEach((extension, i) => {
			if (i === 0) {
				components.push({ type: 1, components: [] });
				embed.data.description += "\nСерверный аватар:";
			}

			if (!(!member.avatar.startsWith("a_") && extension === "gif")) {
				embed.data.description += ` [**\`${extension.toUpperCase()}\`**](${member.avatarURL({ extension, size: 4096 })})`;
				components[1].components.push(
					new ButtonBuilder()
						.setStyle(ButtonStyle.Link)
						.setLabel(extension.toUpperCase())
						.setURL(member.avatarURL({ extension, size: 4096 })),
				);
			}
		});

		embed.setImage(member.avatarURL({ size: 4096 }));
	} else embed.setImage(user.displayAvatarURL({ size: 4096 }));

	if (member.nickname) embed.data.author.name += ` (${member.nickname})`;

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
	usage: ["[Пользователь/ID]"],
	examples: [
		["", "Ваш аватар"],
		["@Xaliks#4622", "Аватар пользователя `Xaliks#4622`"],
		[bot.user.id, "Аватар бота"],
	],
};
