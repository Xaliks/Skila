const Embed = require("../../system/structures/Embed");

module.exports.run = async (message, args) => {
	if (!args.length) return bot.functions.error(message, "Пожалуйста, укажите роль!", this);

	const role = await bot.functions.findRole(message, args.join(" "));
	if (!role) return bot.functions.error(message, "Данной роли не существует!", this);

	const embed = new Embed()
		.setAuthor({ name: (role.unicodeEmoji || "") + role.name, iconURL: role.iconURL() })
		.setTitle("Информация о роли")
		.setDescription(
			`> Цвет: **\`${role.hexColor}\`**
> Участников с этой ролью: **\`${Intl.NumberFormat("ru-RU").format(role.members.size)}\`**
> Позиция: **\`${message.guild.roles.cache.size - role.position}\`**

> ${role.managed ? "`✅` Роль бота? **Да**" : "`❌` Роль бота? **Нет**"}
> ${role.mentionable ? "`✅` Роль упоминается? **Да**" : "`❌` Роль упоминается? **Нет**"}
> ${role.hoist ? "`✅` Роль отображается? **Да**" : "`❌` Роль отображается? **Нет**"}`,
		)
		.addField("Роль создана", `<t:${parseInt(role.createdTimestamp / 1000)}:R>`, false)
		.setColor(role.color)
		.setFooter({ text: `ID: ${role.id}` });

	message.reply({
		embeds: [embed],
	});
};

module.exports.help = {
	name: "role-info",
	description: "Информация о роли",
	category: "info",
	aliases: ["roleinfo", "role", "ri"],
	usage: "<Роль|ID>",
	examples: [
		["981636078329012254", "Информация о роли с ID `981636078329012254`"],
		["@Участник", "Информация о роли `Участник`"],
	],
	botPerms: ["EmbedLinks"],
	cooldown: 10000,
};
