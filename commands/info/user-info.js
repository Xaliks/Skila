const { escapeMarkdown } = require("discord.js");
const Embed = require("../../system/structures/Embed");
const badges = require("../../data/badges");
const emojis = require("../../data/emojis.json");
const activityTypes = require("../../data/activityTypes");

module.exports.run = async (message, args) => {
	const { member, user } = await bot.functions.findUser(message, args.join(" "), {
		returnAuthorIfNoQuery: true,
	});
	if (!user) return bot.functions.error(message, "Указанный пользователь не найден!", this);

	const embed = new Embed()
		.setAuthor({ name: user.tag, iconURL: user.displayAvatarURL({ size: 4096 }) })
		.setThumbnail(member?.avatar ? member.avatarURL() : user.displayAvatarURL())
		.setDescription(
			`${emojis.image} **[Аватар](${user.displayAvatarURL({ extension: "png", size: 4096 })})**`,
		)
		.setFooter({ text: `ID: ${user.id}` });

	if (user.banner) embed.data.description += ` | **[Баннер](${user.bannerURL({ size: 4096 })})**`;
	if (member?.avatar) {
		embed.data.description += ` | **[Серверный аватар](${member.avatarURL({ size: 4096 })})**`;
	}
	if (user.flags?.bitfield) {
		embed.data.description += `\n${user.flags
			.toArray()
			.map((badge) => badges[badge])
			.filter((badge) => badge)
			.join(" | ")}`;
	}

	if (member) {
		embed.data.description += "\n";

		const clientStatuses = Object.keys(member.presence?.clientStatus || {});
		if (clientStatuses.length) {
			embed.data.description += clientStatuses
				.map((status) => {
					return (
						emojis[`status_${member.presence.clientStatus[status]}`] +
						{ desktop: "Компьютер", web: "Браузер", mobile: "Мобильное приложение" }[status]
					);
				})
				.join(" | ");

			const activities = [];
			for (const activity of member.presence.activities) {
				if (activity.type === 4) {
					embed.addField(
						"Пользовательский статус",
						(activity.emoji?.toString() || "") + escapeMarkdown(activity.state?.trim() || ""),
					);
				} else {
					activities.push(
						`${activityTypes[activity.type]} **${escapeMarkdown(activity.name.trim())}**`,
					);
				}
			}

			if (activities.length) embed.addField("Активность", activities.join("\n"));
		} else embed.data.description += `${emojis.status_offline}Оффлайн`;

		if (member.roles.cache.size > 1) {
			const roles = member.roles.cache
				.sort((a, b) => b.rawPosition - a.rawPosition)
				.toJSON()
				.slice(0, -1);

			embed.addField(`Роли [\`${roles.length}\`]`, roles.join(" "), false);
		} else embed.addField("\u2063", "\u2063", false);

		let num = 1;
		if (message.guild.ownerId !== user.id) {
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

	if (!member?.displayColor) embed.setColor(user.hexAccentColor);
	embed.addField("Аккаунт создан", `<t:${parseInt(user.createdTimestamp / 1000)}:R>`, true);

	message.reply({ embeds: [embed] });
};

module.exports.help = {
	name: "user-info",
	description: "Информация о пользователе/участнике",
	category: "info",
	aliases: ["userinfo", "user", "ui"],
	usage: "[Пользователь|ID]",
	examples: [
		["", "Информация о вас"],
		["700242512660398134", "Информация о `Xaliks#4622`"],
		[`@${bot.user.username}`, "Информация о боте"],
	],
	botPerms: ["EmbedLinks"],
	cooldown: 10000,
};
