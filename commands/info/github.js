const { escapeMarkdown } = require("discord.js");
const { fetch } = require("undici");
const Embed = require("../../system/structures/Embed");
const APIs = require("../../data/APIs.json");
const emojis = require("../../data/emojis.json");

module.exports.run = async (message, args) => {
	const name = args.shift();
	if (!name) return bot.functions.error(message, "Пожалуйста, укажите пользователя!", this);

	const user = await fetch(`${APIs.github.url}/users/${encodeURIComponent(name.toLowerCase())}`, {
		headers: {
			Authorization: `Basic ${Buffer.from(
				`${process.env.GITHUB_CLIENT_ID}:${process.env.GITHUB_ACCESS_TOKEN}`,
			).toString("base64")}`,
		},
	}).then((data) => data.json());

	if (!("id" in user)) {
		return bot.functions.error(
			message,
			`Не найдено пользователей по запросу **${escapeMarkdown(name)}**`,
			this,
		);
	}

	const embed = new Embed()
		.setAuthor({
			name: user.login,
			url: user.html_url,
			iconURL: user.avatar_url,
		})
		.setThumbnail(user.avatar_url)
		.setDescription(`${user.bio || ""}\n`)
		.addField({
			name: "Статистика",
			value: `> ${emojis.github_repo} Публичных репозиториев: \`${Intl.NumberFormat("ru-RU").format(
				user.public_repos,
			)}\`
> ${emojis.github_gist} Публичных Gist-ов: \`${Intl.NumberFormat("ru-RU").format(
				user.public_gists,
			)}\`
> ${emojis.github_people} Подписчиков: \`${Intl.NumberFormat("ru-RU").format(user.followers)}\`
> ${emojis.github_people} Подписок: \`${Intl.NumberFormat("ru-RU").format(user.following)}\``,
			inline: false,
		})
		.addField({
			name: "Аккаунт создан",
			value: `<t:${parseInt(new Date(user.created_at).getTime() / 1000)}:R>`,
			inline: true,
		})
		.addField({
			name: "Последнее изменение было",
			value: `<t:${parseInt(new Date(user.updated_at).getTime() / 1000)}:R>`,
			inline: true,
		})
		.setFooter({ text: `ID: ${user.id}` });

	if (user.company) {
		embed.data.description += `\n> ${
			emojis.github_company
		} Организация: **[\`${user.company.trim()}\`](https://github.com/${user.company.slice(1)})**`;
	}
	if (user.location) {
		embed.data.description += `\n> ${emojis.github_location} Расположение: **\`${user.location}\`**`;
	}
	if (user.blog) {
		embed.data.description += `\n> ${emojis.github_blog} Блог: **[\`${user.blog}\`](${user.blog})**`;
	}
	if (user.email) {
		embed.data.description += `\n> ${emojis.github_mail} Почта: **\`${user.email}\`**`;
	}
	if (user.twitter_username) {
		embed.data.description += `\n> ${emojis.org_twitter} Twitter: **[\`${user.twitter_username}\`](https://twitter.com/${user.blog})**`;
	}

	message.channel.send({
		embeds: [embed],
	});
};

module.exports.help = {
	name: "github",
	description: "Информация о пользователе с сайта [GitHub](https://github.com)",
	category: "info",
	aliases: ["gh"],
	usage: "<Никнейм/Название>",
	examples: [
		["Xaliks", "Информация о пользователе с ником `Xaliks`"],
		["ZeppelinBot", "Информация об организации с названием `ZeppelinBot`"],
	],
	botPerms: ["EmbedLinks"],
	cooldown: 10000,
};
