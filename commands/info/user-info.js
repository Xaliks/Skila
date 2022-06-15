const { Embed, escapeMarkdown } = require("discord.js");
const badges = require("../../data/badges");
const emojis = require("../../data/emojis.json");
const activityTypes = require("../../data/activityTypes");

module.exports.run = async (message, args) => {
	const [member, user] = await bot.functions.findUser(message, args.join(" "), true);

	const embed = new Embed()
		.setAuthor({ name: user.tag, iconURL: user.displayAvatarURL({ dynamic: true, size: 2048 }) })
		.setThumbnail(member?.avatar ? member.avatarURL({ dynamic: true }) : user.displayAvatarURL({ dynamic: true }))
		.setDescription(`**[Аватар](${user.displayAvatarURL({ dynamic: true })})**`)
		.setFooter({ text: `ID: ${user.id}` });

	if (user.banner) embed.data.description += ` | **[Баннер](${user.bannerURL({ dynamic: true, size: 2048 })})**`;
	if (member?.avatar)
		embed.data.description += ` | **[Серверный аватар](${member.avatarURL({ dynamic: true, size: 2048 })})**`;

	if (!user.bot && user.flags?.bitfield) {
		embed.data.description += `\n${user.flags
			.toArray()
			.map((flag) => badges[flag])
			.join(" ")}`;
	}

	if (member) {
		embed.data.description += "\n";
		if (Object.keys(member.presence?.clientStatus || {}).length) {
			for (const clientStatus in member.presence.clientStatus) {
				embed.data.description +=
					emojis[member.presence.clientStatus[clientStatus]] +
					{ desktop: "Компьютер", web: "Веб-сайт", mobile: "Мобильное приложение" }[clientStatus];
			}

			let activities = [];
			for (const activity of member.presence.activities) {
				if (activity.id === "custom") {
					embed.addField(
						"Пользовательский статус",
						(activity.emoji?.toString() || "") + escapeMarkdown(activity.state?.trim() || ""),
					);
				} else activities.push(`${activityTypes[activity.type]} **${escapeMarkdown(activity.name.trim())}**`);
			}

			if (activities.length) embed.addField("Активность", activities.join("\n"));
		} else embed.data.description += `${emojis.offline}Оффлайн`;

		if (member.roles.cache.size > 1) {
			const roles = member.roles.cache
				.sort((a, b) => b.rawPosition - a.rawPosition)
				.toJSON()
				.slice(0, -1);

			embed.addField(`Роли [\`${roles.length}\`]`, roles.join(" "), false);
		}

		let num = 1;
		if (message.guild.ownerId != user.id) {
			await message.guild.members.fetch();

			num =
				message.guild.members.cache
					.map((member) => member.joinedTimestamp)
					.sort((a, b) => a - b)
					.indexOf(member.joinedTimestamp) + 1;
		}

		embed.setColor(member.displayColor);
		embed.addField(
			`Присоединился к серверу\n[\`${num}\` / \`${message.guild.memberCount}\`]`,
			`<t:${parseInt(member.joinedTimestamp / 1000)}:R>`,
			true,
		);
	}
	embed.addField("Аккаунт создан", `<t:${parseInt(user.createdTimestamp / 1000)}:R>`, true);

	message.reply({ embeds: [embed] });
};

module.exports.help = {
	name: "user-info",
	description: "Информация о пользователе/участнике",
	category: "info",
	aliases: ["userinfo", "user", "ui"],
	usage: ["[@Пользователь|ID]"],
	examples: [
		["", "Информация о вас"],
		["700242512660398134", "Информация о `Xaliks#4622`"],
		[`@${bot.user.username}`, "Информация о боте"],
	],
	cooldown: 10000,
};
