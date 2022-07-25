module.exports = async (message, query, returnAuthor = false) => {
	if (!query) {
		if (returnAuthor) return [message.member, message.author];
		return;
	}

	let member = message.mentions.members.first();
	if (!member) {
		query = query.replace(/@/g, "");

		if (/\d{17,19}/.test(query)) {
			member = await message.guild.members
				.fetch({ user: query.match(/\d{17,19}/)[0], force: true, withPresences: true })
				.then((collection) => (collection.get ? undefined : collection));
		} else if (/\S+#\d{4}$/.test(query)) {
			member = await message.guild.members
				.fetch({ force: true, withPresences: true })
				.then((collection) =>
					collection.find((member) => member.user.tag.toLowerCase() === query.toLowerCase()),
				);
		} else {
			member = await message.guild.members
				.fetch({ query, limit: 1, force: true, withPresences: true })
				.then((collection) => collection.first());
		}
	}

	const user =
		member?.user ||
		message.mentions.users.first() ||
		(await bot.users.fetch(query, { force: true }).catch(() => undefined));

	if (!user && !member && returnAuthor) return [message.member, message.author];
	return [member, user];
};
