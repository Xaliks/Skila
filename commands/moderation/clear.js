const emojis = require("../../data/emojis.json");

module.exports.run = async (message, args) => {
	const count = parseInt(bot.functions.parseNumber(args.shift()));
	if (!count) return bot.functions.error(message, "Укажите кол-во сообщений для очистки!", this);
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

	if (count <= 100) {
		const messages = await message.channel.messages.fetch({
			before: message.id,
			limit: count,
			force: true,
			cache: false,
		});

		await message.channel.bulkDelete(messages, true).then((msgs) => {
			message.delete();
			message.channel
				.send({
					content: `${bot.functions.plural(msgs.size, [
						"сообщение было успешно удалено",
						"сообщения были успешно удалены",
						"сообщений были успешно удалены",
					])}!
*Сообщения, которые были написаны более **2-х недель** назад были пропущены.*`,
				})
				.then((msg) => setTimeout(() => msg.delete().catch(() => null), 10_000));
		});
	} else {
		const msg = await message.reply({
			content: `${emojis.loading} Началась очистка сообщений. Пожалуйста, подождите.
${emojis.loading} Сообщения, которые были написаны более **2-х недель** назад будут пропущены.`,
		});

		let lastMessageId = msg.id;
		let messageCount = 0;
		const repeats = Math.ceil(count / 100);

		for (let i = 1; i <= repeats; ++i) {
			const limit = i === repeats ? count - (i - 1) * 100 : 100;
			const messages = await message.channel.messages.fetch({
				before: lastMessageId,
				limit,
				force: true,
				cache: false,
			});

			await message.channel.bulkDelete(messages, true).then((msgs) => {
				if (msgs.size === messages.size) {
					lastMessageId = msgs.lastKey();
					messageCount += msgs.size;
				} else i = "a";
			});
		}

		message.delete().catch(() => null);
		msg.delete().catch(() => null);

		bot.functions.success(
			message,
			`${bot.functions.plural(messageCount, [
				"сообщение было успешно удалено",
				"сообщения были успешно удалены",
				"сообщений были успешно удалены",
			])}!
*Сообщения, которые были написаны более **2-х недель** назад были пропущены.*`,
		);
	}
};

module.exports.help = {
	name: "clear",
	description: "Очистить сообщения",
	category: "moderation",
	aliases: ["prune", "purge"],
	usage: "<Кол-во сообщений>",
	examples: [["10", "Очистить `10` сообщений"]],
	userPerms: ["ManageMessages"],
	botPerms: ["ManageMessages", "EmbedLinks"],
	cooldown: 10000,
};
