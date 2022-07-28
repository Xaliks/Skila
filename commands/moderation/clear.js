const { Collection } = require("discord.js");
const emojis = require("../../data/emojis.json");

module.exports.run = async (message, args) => {
	const count = parseInt(bot.functions.parseNumber(args.shift()));
	if (isNaN(count)) {
		return bot.functions.error(message, "Укажите кол-во сообщений для очистки!", this);
	}
	if (count < 1) {
		return bot.functions.error(
			message,
			"Минимальное количество сообщений для очистки — `1`!",
			this,
		);
	}
	if (count > 1500) {
		return bot.functions.error(
			message,
			"Максимальное количество сообщений для очистки — `1500`!",
			this,
		);
	}

	let user;
	if (args.length) {
		user = await bot.functions.findUser(message, args.join(" ")).then((result) => result.user);

		if (!user) {
			const isSuccess = await bot.functions.waitForConfirm(
				message.channel,
				{
					content: `Пользователь не найден! Удалить \`${bot.functions.plural(count, [
						"сообщение",
						"сообщения",
						"сообщений",
					])}\` в чате?`,
				},
				{ restrictToId: message.author.id },
			);
			if (!isSuccess) return;

			return this.run(message, [count]);
		}
	}

	const repliedMessage = await message.reply({
		content: `${emojis.loading} Поиск сообщений... Пожалуйста, подождите.
> Сообщения, отправленные более **2-х недель** назад будут пропущены.`,
	});
	const messages = new Collection();

	// eslint-disable-next-line space-in-parens
	for (; messages.size < count; ) {
		const msgs = await message.channel.messages
			.fetch({
				before: messages.size ? messages.lastKey() : message.id,
				limit: 100,
				force: true,
				cache: false,
			})
			.then((msgs) => msgs.filter((msg) => Date.now() - msg.createdTimestamp < 1_209_600_000));

		if (!msgs.size) break;

		msgs.each((msg) => {
			if (messages.size < count && !msg.pinned) {
				if (!user || msg.author.id === user.id) messages.set(msg.id, msg);
			}
		});
	}

	await repliedMessage
		.edit({
			content: `${emojis.loading} Удаление сообщений... Пожалуйста, подождите.
> Сообщения, отправленные более **2-х недель** назад будут пропущены.`,
		})
		.catch(() => null);

	const repeats = bot.functions.chunk(messages.toJSON(), 100);
	for (let i = 0; i < repeats.length; ++i) {
		await message.channel.bulkDelete(repeats[i]);
	}
	await message.delete().catch(() => null);

	repliedMessage
		.edit({
			content: `${bot.functions.plural(messages.size, [
				"сообщение было успешно удалено",
				"сообщения были успешно удалены",
				"сообщений были успешно удалены",
			])}!
> Сообщения, отправленные более **2-х недель** назад были пропущены.`,
		})
		.then((msg) => setTimeout(() => msg.delete().catch(() => null), 5_000))
		.catch(() => null);
};

module.exports.help = {
	name: "clear",
	description: "Очистить сообщения",
	category: "moderation",
	aliases: ["prune", "purge"],
	usage: "<Кол-во сообщений> [Пользователь|ID]",
	examples: [
		["10", "Очистить `10` сообщений"],
		["107 @Xaliks", "Очистить `107` сообщений от пользователя `Xaliks`"],
	],
	userPerms: ["ManageMessages"],
	botPerms: ["ManageMessages"],
	cooldown: 10000,
};
